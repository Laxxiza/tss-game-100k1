import { useState, useEffect } from 'react';
import { MainMenu } from './components/MainMenu';
import { GameScreen } from './components/GameScreen';
import { GameState, SavedGame } from './types/game';
import questions from './data/questions.json';
import './styles/globals.css';

const STORAGE_KEY = 'game-100k1-saves';

function App() {
  const [currentScreen, setCurrentScreen] = useState<'menu' | 'game'>('menu');
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [savedGames, setSavedGames] = useState<SavedGame[]>([]);

  // Load saved games from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const games = JSON.parse(saved);
        setSavedGames(games);
      } catch (e) {
        console.error('Failed to load saved games', e);
      }
    }
  }, []);

  // Save game state to localStorage
  useEffect(() => {
    if (gameState && currentScreen === 'game') {
      const savedGame: SavedGame = {
        id: gameState.id,
        createdAt: gameState.createdAt,
        lastPlayed: new Date().toISOString(),
        questionTitle: questions[gameState.currentQuestionIndex]?.title || '',
        teams: gameState.teams
      };

      const existingIndex = savedGames.findIndex(g => g.id === gameState.id);
      const newSavedGames = [...savedGames];
      
      if (existingIndex >= 0) {
        newSavedGames[existingIndex] = savedGame;
      } else {
        newSavedGames.push(savedGame);
      }

      setSavedGames(newSavedGames);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSavedGames));
      localStorage.setItem(`game-state-${gameState.id}`, JSON.stringify(gameState));
    }
  }, [gameState, currentScreen]);

  const createNewGame = () => {
    const newGame: GameState = {
      id: `game-${Date.now()}`,
      createdAt: new Date().toISOString(),
      currentQuestionIndex: 0,
      teams: [
        { name: 'Команда Никиты', players: [], score: 0, id: 0 },
        { name: 'Команда Полины', players: [], score: 0, id: 1 }
      ],
      roundType: 'simple',
      currentRoundScore: 0
    };
    setGameState(newGame);
    setCurrentScreen('game');
  };

  const continueGame = (gameId: string) => {
    const savedState = localStorage.getItem(`game-state-${gameId}`);
    if (savedState) {
      try {
        const state = JSON.parse(savedState);
        setGameState(state);
        setCurrentScreen('game');
      } catch (e) {
        console.error('Failed to load game state', e);
      }
    }
  };

  const deleteGame = (gameId: string) => {
    const newSavedGames = savedGames.filter(g => g.id !== gameId);
    setSavedGames(newSavedGames);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSavedGames));
    localStorage.removeItem(`game-state-${gameId}`);
  };

  const exitGame = () => {
    setCurrentScreen('menu');
  };

  const updateGameState = (newState: GameState) => {
    setGameState(newState);
  };

  return (
    <>
      {currentScreen === 'menu' && (
        <MainMenu
          savedGames={savedGames}
          onNewGame={createNewGame}
          onContinueGame={continueGame}
          onDeleteGame={deleteGame}
        />
      )}
      {currentScreen === 'game' && gameState && (
        <GameScreen
          gameState={gameState}
          questions={questions as any}
          onUpdateGameState={updateGameState}
          onExitGame={exitGame}
        />
      )}
    </>
  );
}

export default App;