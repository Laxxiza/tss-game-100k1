import { Team } from '../types/game';
import { Users } from 'lucide-react';

interface TeamPanelProps {
  team: Team;
  players: string[];
  position: 'left' | 'right';
  onUpdatePlayers: (players: string[]) => void;
}

export function TeamPanel({ team, players, position, onUpdatePlayers }: TeamPanelProps) {
  console.log(team);
  const availablePlayers = players.filter(p => !team.players.includes(p));

  const addPlayer = (player: string) => {
    if (!team.players.includes(player)) {
      onUpdatePlayers([...team.players, player]);
    }
  };

  const removePlayer = (index: number) => {
    const newPlayers = team.players.filter((_, i) => i !== index);
    onUpdatePlayers(newPlayers);
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${position === 'left' ? 'border-l-4 border-blue-500' : 'border-r-4 border-red-500'}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-full ${position === 'left' ? 'bg-blue-100' : 'bg-red-100'} flex items-center justify-center`}>
          <Users className={`w-5 h-5 ${position === 'left' ? 'text-blue-600' : 'text-red-600'}`} />
        </div>
        <div className="flex-1">
          <h3>{team.name}</h3>
          <p className={`${position === 'left' ? 'text-blue-600' : 'text-red-600'}`}>
            Очки: {team.score}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {team.players.map((player, index) => (
          <div
            key={index}
            className={`flex items-center justify-between rounded-lg p-3 group ${team.id == 0 ? 'bg-sky-200' : 'bg-red-200'}`}
          >
            <span className="text-black">{player}</span>
            <button
              onClick={() => removePlayer(index)}
              className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded px-2 py-1 text-sm"
            >
              ✕
            </button>
          </div>
        ))}

        {team.players.length < 6 && (
          <select
            value=""
            onChange={(e) => {
              if (e.target.value) {
                addPlayer(e.target.value);
                e.target.value = '';
              }
            }}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
          >
            <option value="">+ Добавить игрока</option>
            {availablePlayers.map((player) => (
              <option key={player} value={player}>
                {player}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
