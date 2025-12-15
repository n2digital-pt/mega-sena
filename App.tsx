
import React, { useState, useCallback } from 'react';
import { useMegaSenaGenerator } from './hooks/useMegaSenaGenerator.ts';
import NumberBall from './components/NumberBall.tsx';
import LoadingSpinner from './components/LoadingSpinner.tsx';
import { StarIcon, SparklesIcon } from './components/Icons.tsx';

export default function App() {
  const [theme, setTheme] = useState<string>('');
  const { numbers, isLoading, error, generateNumbers } = useMegaSenaGenerator();

  const handleGenerate = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (theme.trim()) {
      generateNumbers(theme);
    }
  }, [theme, generateNumbers]);

  const handleSurpriseClick = useCallback(() => {
    const surpriseThemes = [
      "um dia de sorte na praia",
      "uma viagem para a lua",
      "o aniversário do meu cachorro",
      "ganhar na loteria",
      "uma floresta encantada",
      "o universo e suas estrelas"
    ];
    const randomTheme = surpriseThemes[Math.floor(Math.random() * surpriseThemes.length)];
    setTheme(randomTheme);
    generateNumbers(randomTheme);
  }, [generateNumbers]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 transition-all duration-500">
      <main className="w-full max-w-2xl mx-auto bg-white/5 backdrop-blur-sm rounded-2xl shadow-2xl shadow-green-500/10 border border-white/10">
        <div className="p-6 sm:p-10 text-center">
          <div className="flex justify-center items-center gap-3 mb-2">
            <StarIcon className="w-8 h-8 text-green-400" />
            <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-500">
              Gerador Mega-Sena IA
            </h1>
          </div>
          <p className="text-gray-400 mt-2 mb-8 max-w-md mx-auto">
            Insira um tema ou uma frase e deixe a IA gerar seus números da sorte para a Mega-Sena.
          </p>

          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-3 mb-8">
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="Ex: meu aniversário, um sonho bom..."
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition duration-300 placeholder-gray-500"
              aria-label="Tema para gerar números"
              disabled={isLoading}
            />
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isLoading || !theme.trim()}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-5 py-3 font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition duration-300 shadow-lg shadow-green-600/20"
              >
                <SparklesIcon className="w-5 h-5" />
                Gerar
              </button>
               <button
                type="button"
                onClick={handleSurpriseClick}
                disabled={isLoading}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-5 py-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition duration-300 shadow-lg shadow-indigo-600/20"
                aria-label="Gerar números com um tema surpresa"
              >
                Surpresa!
              </button>
            </div>
          </form>

          <div className="h-40 flex items-center justify-center bg-gray-900/50 rounded-xl border border-dashed border-gray-700 p-4">
            {isLoading ? (
              <LoadingSpinner />
            ) : error ? (
              <p className="text-red-400 text-center">{error}</p>
            ) : numbers ? (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {numbers.map((num, index) => (
                  <NumberBall key={index} number={num} index={index} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Seus números da sorte aparecerão aqui.</p>
            )}
          </div>
        </div>
      </main>
      <footer className="text-center mt-8 text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Gerador Mega-Sena IA. Boa sorte!</p>
      </footer>
    </div>
  );
}
