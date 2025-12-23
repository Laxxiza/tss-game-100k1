export interface Answer {
  text: string;
  count: number;
  description: string;
  revealed?: boolean;
  type?: 'fun';
}

export interface RevealedAnswers {
  [questionIndex: number]: boolean[];
}

export interface RevealedQuestion {
  [questionIndex: number]: boolean;
}

export interface Question {
  state: string;
  stateName: string;
  name: string;
  title: string;
  description: string;
  answers: Answer[];
}

export interface Team {
  id: number;
  name: string;
  players: string[];
  score: number;
}

export interface QuestionScores {
  [questionIndex: number]: number;
}

export interface GameState {
  id: string;
  createdAt: string;
  currentQuestionIndex: number;
  teams: [Team, Team];
  roundType: 'simple' | 'double' | 'triple';
  questionScores?: QuestionScores;
  currentRoundScore: number;
  revealedAnswers?: RevealedAnswers;
  revealedQuestion?: RevealedQuestion;
}

export interface SavedGame {
  id: string;
  createdAt: string;
  lastPlayed: string;
  questionTitle: string;
  teams: [Team, Team];
}
