import { Plus, Play, Trash2 } from 'lucide-react';
import { SavedGame } from '../types/game';

interface MainMenuProps {
  savedGames: SavedGame[];
  onNewGame: () => void;
  onContinueGame: (gameId: string) => void;
  onDeleteGame: (gameId: string) => void;
}

export function MainMenu({ savedGames, onNewGame, onContinueGame, onDeleteGame }: MainMenuProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-center mb-12">100 к 1</h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* New Game Card */}
          <button
            onClick={onNewGame}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-dashed border-indigo-300 flex flex-col items-center justify-center gap-4 min-h-[200px]"
          >
            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
              <Plus className="w-8 h-8 text-indigo-600" />
            </div>
            <span className="text-indigo-600">Новая игра</span>
          </button>

          {/* Saved Games */}
          {savedGames.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all group relative"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <Play className="w-6 h-6 text-green-600" />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteGame(game.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
                
                <div className="flex-1 mb-4">
                  <h3 className="mb-2 line-clamp-2">{game.questionTitle}</h3>
                  <p className="text-gray-500 text-sm">
                    {new Date(game.lastPlayed).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{game.teams[0].name}</span>
                    <span className="text-blue-600">{game.teams[0].score}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{game.teams[1].name}</span>
                    <span className="text-red-600">{game.teams[1].score}</span>
                  </div>
                </div>

                <button
                  onClick={() => onContinueGame(game.id)}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  Продолжить
                </button>
              </div>
            </div>
          ))}
        </div>

        {savedGames.length === 0 && (
          <div className="text-center mt-8 text-gray-500">
            <p>Нет сохраненных игр. Создайте новую игру!</p>
          </div>
        )}
      </div>
    </div>
  );
}
