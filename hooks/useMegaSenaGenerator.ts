
import { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { MegaSenaResponse } from '../types.ts';
import { pastResults } from '../data/pastResults.ts';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY, vertexai: true });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    numbers: {
      type: Type.ARRAY,
      description: 'Uma lista de 6 números únicos, cada um estritamente entre 1 e 60.',
      items: {
        type: Type.INTEGER,
        description: 'Um número único entre 1 e 60.',
      },
    },
  },
  required: ['numbers'],
};

const calculateMedians = (data: number[][]): number[] => {
  const medians: number[] = [];
  if (data.length === 0) return [8, 16, 26, 36, 45, 54]; // Default medians if data is empty

  for (let i = 0; i < 6; i++) {
    const column = data.map(row => row[i]).sort((a, b) => a - b);
    const mid = Math.floor(column.length / 2);
    const median = column.length % 2 !== 0 ? column[mid] : (column[mid - 1] + column[mid]) / 2;
    medians.push(Math.round(median));
  }
  return medians;
};

const medians = calculateMedians(pastResults);
const medianString = `Bola 1: ${medians[0]}, Bola 2: ${medians[1]}, Bola 3: ${medians[2]}, Bola 4: ${medians[3]}, Bola 5: ${medians[4]}, Bola 6: ${medians[5]}`;

export function useMegaSenaGenerator() {
  const [numbers, setNumbers] = useState<number[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateNumbers = useCallback(async (theme: string) => {
    setIsLoading(true);
    setError(null);
    setNumbers(null);

    if (!API_KEY) {
      setError("A chave da API não foi configurada. Verifique as variáveis de ambiente.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
          role: 'user',
          parts: [{ text: `Gere números da sorte com base no tema: "${theme}" e nas medianas históricas fornecidas para garantir uma maior aleatoriedade.` }],
        },
        config: {
          systemInstruction: `Você é um especialista em loterias que gera 6 números únicos para a Mega-Sena, entre 1 e 60. Sua tarefa é criar uma combinação de números que seja criativa e pareça aleatória, evitando sequências óbvias ou números muito próximos. Use o tema do usuário como inspiração, mas também considere as medianas históricas de cada bola para garantir uma distribuição mais equilibrada e estatisticamente interessante. As medianas para cada bola são: ${medianString}. Gere números que se desviem um pouco dessas medianas para criar uma combinação única e com aparência de sorte. Sua resposta deve ser apenas o objeto JSON solicitado, sem nenhuma formatação ou texto adicional.`,
          responseMimeType: 'application/json',
          responseSchema: responseSchema,
          temperature: 1,
          topP: 0.95,
        },
      });

      const responseText = response.text.trim();
      const parsed: MegaSenaResponse = JSON.parse(responseText);

      if (parsed.numbers && Array.isArray(parsed.numbers) && parsed.numbers.length === 6) {
        const sortedNumbers = parsed.numbers.sort((a, b) => a - b);
        // Final validation to ensure numbers are within range and unique
        const uniqueNumbers = [...new Set(sortedNumbers)];
        if (uniqueNumbers.length === 6 && uniqueNumbers.every(n => n >= 1 && n <= 60)) {
            setNumbers(uniqueNumbers);
        } else {
            throw new Error('A IA gerou números inválidos. Tente novamente.');
        }
      } else {
        throw new Error('A resposta da IA não continha 6 números. Tente novamente.');
      }
    } catch (e) {
      console.error(e);
      setError('Ocorreu um erro ao gerar os números. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { numbers, isLoading, error, generateNumbers };
}
