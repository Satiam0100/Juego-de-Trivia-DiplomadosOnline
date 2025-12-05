import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import LoadingSpinner from './LoadingSpinner';
import '../styles/components.css';

const GameScreen = ({ questions, onGameComplete, onExitGame }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [gameStarted, setGameStarted] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    if (gameStarted && timeRemaining > 0) {
    const timer = setTimeout(() => {
    setTimeRemaining(prev => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
    } else if (gameStarted && timeRemaining === 0) {
    handleTimeUp();
    }
  }, [gameStarted, timeRemaining]);

  useEffect(() => {
    if (questions.length > 0) {
    setGameStarted(true);
    setStartTime(Date.now());
    }
  }, [questions]);

const handleAnswerSelect = (selectedAnswerIndex) => {
  const isCorrect = selectedAnswerIndex === currentQuestion.correctAnswer;
  const timeSpent = 30 - timeRemaining;
  
  // ✅ OBTENER DIFICULTAD DE LA PREGUNTA ACTUAL
  const questionDifficulty = currentQuestion.difficulty || 'medium';
  const points = calculateScore(isCorrect, timeSpent, questionDifficulty);

    const answer = {
    questionIndex: currentQuestionIndex,
    selectedAnswer: currentQuestion.options[selectedAnswerIndex],
    selectedAnswerIndex,
    isCorrect,
    timeSpent,
    points: points // ✅ GUARDAR PUNTOS POR RESPUESTA
    };

    const newUserAnswers = [...userAnswers, answer];
    setUserAnswers(newUserAnswers);

    // ✅ CALCULAR PUNTUACIÓN TOTAL ACTUAL
    const currentTotalScore = newUserAnswers.reduce((total, answer) => total + answer.points, 0);
    setScore(currentTotalScore);

    // Siguiente pregunta o finalizar juego
    if (currentQuestionIndex < questions.length - 1) {
    setCurrentQuestionIndex(prev => prev + 1);
    setTimeRemaining(30);
    } else {
    const endTime = Date.now();
    const finalTotalTime = Math.floor((endTime - startTime) / 1000);
    setTotalTime(finalTotalTime);
    
    // ✅ PASAR LA PUNTUACIÓN CORRECTA
    setTimeout(() => {
    onGameComplete(newUserAnswers, currentTotalScore, finalTotalTime);
    }, 1000);
    }
  };

  const handleTimeUp = () => {
    handleAnswerSelect(-1);
  };

const calculateScore = (isCorrect, timeSpent, difficulty = 'medium') => {
  if (!isCorrect) return 0;
  
  const basePoints = {
    'easy': 50,
    'medium': 100,
    'hard': 150
  };
  
  // ✅ USAR LA DIFICULTAD PROPORCIONADA O POR DEFECTO 'medium'
  const selectedDifficulty = difficulty || 'medium';
  const timeBonus = Math.max(0, 30 - timeSpent) * 2;
  
  return basePoints[selectedDifficulty] + timeBonus;
};


  const getProgressPercentage = () => {
    return ((currentQuestionIndex + 1) / questions.length) * 100;
  };

  if (!currentQuestion) {
    return <LoadingSpinner message="Loading questions..." />;
  }

  return (
    <div className="game-screen">
    <div className="game-header">
    <div className="score-display">Score: <span>{score}</span></div>
    <div className="timer-display">Time: <span>{timeRemaining}s</span></div>
    <div className="progress-display">
    Question {currentQuestionIndex + 1} of {questions.length}
    </div>
    </div>

    <div className="progress-bar">
    <div 
    className="progress" 
    style={{ width: `${getProgressPercentage()}%` }}
    ></div>
    </div>

    <QuestionCard
    question={currentQuestion}
    questionNumber={currentQuestionIndex + 1}
    totalQuestions={questions.length}
    onAnswerSelect={handleAnswerSelect}
    timeRemaining={timeRemaining}
    />

    <div className="game-controls">
    <button className="btn btn-secondary" onClick={onExitGame}>
    Exit Game
    </button>
    </div>
    </div>
);
};

export default GameScreen;