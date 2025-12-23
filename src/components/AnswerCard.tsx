import { Answer } from '../types/game';
import { Lock } from 'lucide-react';

interface AnswerCardProps {
  answer: Answer;
  index: number;
  revealed: boolean;
  onReveal: () => void;
  multiplier: number;
}

export function AnswerCard({ answer, index, revealed, onReveal, multiplier }: AnswerCardProps) {
  const isFun = answer.type === 'fun';
  
  return (
    <button
      onClick={onReveal}
      disabled={revealed}
      className={`
        w-full relative overflow-hidden rounded-xl transition-all duration-300 p-4
        ${revealed 
          ? isFun 
            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-100'
            : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg scale-100' 
          : isFun ? 'bg-gradient-to-r from-purple-200 to-teal-200 text-white shadow-lg scale-100'
          : 'bg-white hover:bg-gray-50 shadow-md hover:shadow-lg hover:scale-105'
        }
        ${revealed ? '' : 'cursor-pointer'}
      `}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center shrink-0
            ${revealed ? 'bg-white/20' : 'bg-gray-100'}
          `}>
            {revealed ? (
              <span className="text-white">{index + 1}</span>
            ) : (
              <Lock className="w-5 h-5 text-gray-400" />
            )}
          </div>
          
          <div className="text-left flex-1">
            {revealed ? (
              <>
                <p className="text-white">{answer.text}</p>
                {answer.description && (
                  <p className="text-white/80 text-sm mt-1">{answer.description}</p>
                )}
              </>
            ) : (
              <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            )}
          </div>
        </div>

        <div className={`
          text-right shrink-0
          ${revealed ? 'text-white' : 'text-gray-400'}
        `}>
          {revealed && !isFun ? (
            <div>
              <div className="text-2xl">
                {answer.count * multiplier}
              </div>
              {multiplier > 1 && (
                <div className="text-sm text-white/80">
                  ({answer.count} × {multiplier})
                </div>
              )}
            </div>
          ) : isFun ? (
            <div className={`text-2xl ${revealed || 'opacity-50'}`}>🎉</div>
          ) : (
            <div className="text-2xl">?</div>
          )}
        </div>
      </div>
    </button>
  );
}