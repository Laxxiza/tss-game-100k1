import { useState, useEffect } from 'react';
import { Question, GameState, RevealedAnswers, RevealedQuestion } from '../types/game';
import { TeamPanel } from './TeamPanel';
import { AnswerCard } from './AnswerCard';
import { QuestionPanel } from './QuestionPanel';
import { Home, SkipForward, RotateCcw, SkipBack } from 'lucide-react';
import { playersData } from '../data/playersData';

interface GameScreenProps {
  gameState: GameState;
  questions: Question[];
  onUpdateGameState: (state: GameState) => void;
  onExitGame: () => void;
}

export function GameScreen({ gameState, questions, onUpdateGameState, onExitGame }: GameScreenProps) {
  const [revealedQuestion, setRevealedQuestion] = useState<RevealedQuestion>(gameState?.revealedQuestion || {});
  const [revealedAnswers, setRevealedAnswers] = useState<RevealedAnswers>(gameState?.revealedAnswers || {});
  const [currentRoundScore, setCurrentRoundScore] = useState(0);

  const currentQuestion = questions[gameState.currentQuestionIndex];
  const multiplier = gameState.roundType === 'simple' ? 1 : gameState.roundType === 'double' ? 2 : 3;

  useEffect(() => {
    if (currentQuestion) {
      setRevealedAnswers(revealedAnswers);
      const savedScore = gameState.questionScores?.[gameState.currentQuestionIndex] || 0;
      setCurrentRoundScore(savedScore);
    }
    console.log(currentQuestion.answers);
        console.log(gameState);
    // console.log(gameState);
  }, [gameState.currentQuestionIndex, currentQuestion]);

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="mb-4">Вопрос не найден</h2>
          <button
            onClick={onExitGame}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Вернуться в меню
          </button>
        </div>
      </div>
    );
  }

  const handleRevealQuestion = () => {
    setRevealedQuestion(prev => {
      const questionIndex = gameState.currentQuestionIndex;
      return {
        ...prev,
        [questionIndex]: true
      };
    });
  };

  const isAnswerRevealed = (questionIndex: number, index: number): boolean => {
    return revealedAnswers[questionIndex]?.[index] ?? false;
  };

  const handleRevealAnswer = (questionIndex: number, index: number) => {
    const newGameState = { ...gameState };
    setRevealedAnswers(prev => {
      const questionRevealed = prev[questionIndex] || [];
      const newQuestionRevealed = [...questionRevealed];
      newQuestionRevealed[index] = !newQuestionRevealed[index];
      newGameState.revealedAnswers = { [questionIndex]: newQuestionRevealed };
      return {
        ...prev,
        [questionIndex]: newQuestionRevealed
      };
    });
    
    const points = currentQuestion.answers[index].count * multiplier;
    setCurrentRoundScore(prev => prev + points);
    newGameState.questionScores = {
      ...gameState.questionScores,
      [gameState.currentQuestionIndex]: currentRoundScore + points
    };
    onUpdateGameState(newGameState);
  };

  const handleAwardPoints = (teamIndex: 0 | 1) => {
    const newGameState = { ...gameState };
    newGameState.teams[teamIndex].score += currentRoundScore;
    onUpdateGameState(newGameState);
  };

  const handleNextQuestion = () => {
    if (gameState.currentQuestionIndex < questions.length - 1) {
      const newGameState = {
        ...gameState,
        currentQuestionIndex: gameState.currentQuestionIndex + 1,
        questionScores: {
          ...gameState.questionScores,
          [gameState.currentQuestionIndex]: currentRoundScore
        },
        revealedQuestion: gameState?.revealedQuestion
        //revealedAnswers: revealedAnswers
      };
      onUpdateGameState(newGameState);
    }
  };

  const handlePrevQuestion = () => {
    if (gameState.currentQuestionIndex > 0) {
      const newGameState = {
        ...gameState,
        currentQuestionIndex: gameState.currentQuestionIndex - 1,
        questionScores: {
          ...gameState.questionScores,
          [gameState.currentQuestionIndex]: currentRoundScore
        },
        revealedQuestion: gameState?.revealedQuestion
        //revealedAnswers: revealedAnswers
      };
      onUpdateGameState(newGameState);
    }
  };

  const handleResetRound = () => {
    setRevealedAnswers(new Array(currentQuestion.answers.length).fill(false));
    setCurrentRoundScore(0);
  };

  const handleUpdateTeamPlayers = (teamIndex: 0 | 1, players: string[]) => {
    const newGameState = { ...gameState };
    newGameState.teams[teamIndex].players = players;
    onUpdateGameState(newGameState);
  };

  const handleRoundTypeChange = (type: 'simple' | 'double' | 'triple') => {
    const newGameState = { ...gameState, roundType: type };
    onUpdateGameState(newGameState);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-3">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-3">
        <div className="flex items-center justify-between">
          <button
            onClick={onExitGame}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-all"
          >
            <Home className="w-5 h-5" />
            <span>Главная</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="flex gap-2 bg-white rounded-lg p-1 shadow">
              <button
                onClick={() => handleRoundTypeChange('simple')}
                className={`px-4 py-2 rounded transition-colors ${
                  gameState.roundType === 'simple' 
                    ? 'bg-indigo-600 text-white' 
                    : 'hover:bg-gray-100'
                }`}
              >
                Простая
              </button>
              <button
                onClick={() => handleRoundTypeChange('double')}
                className={`px-4 py-2 rounded transition-colors ${
                  gameState.roundType === 'double' 
                    ? 'bg-indigo-600 text-white' 
                    : 'hover:bg-gray-100'
                }`}
              >
                Двойная
              </button>
              <button
                onClick={() => handleRoundTypeChange('triple')}
                className={`px-4 py-2 rounded transition-colors ${
                  gameState.roundType === 'triple' 
                    ? 'bg-indigo-600 text-white' 
                    : 'hover:bg-gray-100'
                }`}
              >
                Тройная
              </button>
            </div>

            <button
              onClick={handleResetRound}
              className="p-2 bg-white rounded-lg shadow hover:shadow-md transition-all"
              title="Сбросить раунд"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            {gameState.currentQuestionIndex > 0 && (
              <button
                onClick={handlePrevQuestion}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-all"
              >
                <SkipBack className="w-5 h-5" />
                <span>Предыдущий вопрос</span>
              </button>
            )}

            {gameState.currentQuestionIndex < questions.length - 1 && (
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-all"
              >
                <span>Следующий вопрос</span>
                <SkipForward className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-indigo-500 to-red-500 text-white rounded-2xl shadow-lg mb-4">
          <div className="text-center">
                  <div className="grid grid-cols-[300px_1fr_300px] gap-6 items-center">
                    <div className=''>
                    <button
                      onClick={() => handleAwardPoints(0)}
                      className="px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors shadow"
                    >
                      → {gameState.teams[0].name}
                    </button>
                    </div>
                    <div className=''>
                      <p className="text-white text-4xl">Очки на кону</p>
                      <p className="text-white text-4xl mb-2">{currentRoundScore}</p>
                    </div>
                    <div className=''>
                    <button
                      onClick={() => handleAwardPoints(1)}
                      className="px-6 py-3 bg-white text-red-600 rounded-xl hover:bg-red-50 transition-colors shadow"
                    >
                      {gameState.teams[1].name} ←
                    </button>
                    </div>
                  </div>
          </div>
        </div>
        <div className="grid grid-cols-[300px_1fr_300px] gap-6">
          {/* Left Team */}
          <TeamPanel
            team={gameState.teams[0]}
            players={playersData}
            position="left"
            onUpdatePlayers={(players) => handleUpdateTeamPlayers(0, players)}
          />

          {/* Center - Question and Answers */}
          <div className="space-y-6">
            {/* Question */}
            <div className="bg-white rounded-2xl shadow-lg p-3 text-center">
              <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-600 rounded-full text-sm mb-4">
                Вопрос {gameState.currentQuestionIndex + 1} из {questions.length}
              </div>
              <QuestionPanel title={currentQuestion.title} description={currentQuestion.description} revealed={revealedQuestion[gameState.currentQuestionIndex]} onReveal={handleRevealQuestion} />
            </div>

            {/* Current Round Score */}
            {/* {currentRoundScore > 0 && (
              
            )} */}

            {/* Answers */}
            <div className="space-y-3">
              {currentQuestion.answers.map((answer, index) => (
                <AnswerCard
                  key={index}
                  answer={answer}
                  index={index}
                  revealed={isAnswerRevealed(gameState.currentQuestionIndex, index)}
                  onReveal={() => handleRevealAnswer(gameState.currentQuestionIndex, index)}
                  multiplier={multiplier}
                />
              ))}
            </div>
          </div>

          {/* Right Team */}
          <TeamPanel
            team={gameState.teams[1]}
            players={playersData}
            position="right"
            onUpdatePlayers={(players) => handleUpdateTeamPlayers(1, players)}
          />
        </div>
      </div>
    </div>
  );
}