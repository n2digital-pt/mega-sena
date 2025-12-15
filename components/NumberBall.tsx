
import React from 'react';

interface NumberBallProps {
  number: number;
  index: number;
}

const NumberBall: React.FC<NumberBallProps> = ({ number, index }) => {
  return (
    <div
      className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg shadow-green-500/30 animate-pop-in"
      style={{ animationDelay: `${index * 100}ms` }}
      aria-label={`Número ${number}`}
    >
      <span className="text-2xl sm:text-3xl font-bold text-white" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
        {String(number).padStart(2, '0')}
      </span>
      <style>{`
        @keyframes pop-in {
          0% {
            opacity: 0;
            transform: scale(0.5);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-pop-in {
          animation: pop-in 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
        }
      `}</style>
    </div>
  );
};

export default NumberBall;
