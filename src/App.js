import React, { useState } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import ResultsScreen from './components/ResultsScreen';
import LoadingSpinner from './components/LoadingSpinner';
import DeepSeekService from './services/deepseekApi';
import './styles/App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('start');
  const [questions, setQuestions] = useState([]);
  const [gameResults, setGameResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStartGame = async (gameConfig) => {
    setIsLoading(true);
    setError('');

    try {
      const triviaData = await DeepSeekService.generateTriviaQuestions(
        gameConfig.category,
        gameConfig.difficulty,
        gameConfig.questionCount
      );
      
      setQuestions(triviaData.questions);
      setCurrentScreen('game');
    } catch (error) {
      setError('Failed to generate questions. Please try again.');
      console.error('Error starting game:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGameComplete = (userAnswers, score, totalTime) => {
    const safeUserAnswers = userAnswers || [];
    
    setGameResults({
      userAnswers: safeUserAnswers,
      score: score || 0,
      totalTime: totalTime || 0
    });
    setCurrentScreen('results');
  };

  const handlePlayAgain = () => {
    setCurrentScreen('game');
    setGameResults(null);
  };

  const handleNewGame = () => {
    setCurrentScreen('start');
    setQuestions([]);
    setGameResults(null);
  };

  const handleExitGame = () => {
    setCurrentScreen('start');
    setQuestions([]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'start':
        return (
          <StartScreen 
            onStartGame={handleStartGame} 
            isLoading={isLoading}
          />
        );
      
      case 'game':
        return (
          <GameScreen
            questions={questions}
            onGameComplete={handleGameComplete}
            onExitGame={handleExitGame}
          />
        );
      
      case 'results':
        return (
          <ResultsScreen
            questions={questions}
            userAnswers={gameResults.userAnswers}
            score={gameResults.score}
            totalTime={gameResults.totalTime}
            onPlayAgain={handlePlayAgain}
            onNewGame={handleNewGame}
          />
        );
      
      default:
        return <StartScreen onStartGame={handleStartGame} />;
    }
  };

  return (
    <div className="App">
      {/* ✅ NUEVO HEADER CON NOMBRE Y AUTOR */}
      <header className="app-header">
        <div className="header-content">
          <div className="app-title-section">
            <h1 className="app-title">🧠 AI Trivia Challenge</h1>
            <p className="app-subtitle">Desarrollado por Matias</p>
          </div>
          <div className="header-decoration">
            <div className="decoration-circle"></div>
            <div className="decoration-circle"></div>
            <div className="decoration-circle"></div>
          </div>
        </div>
      </header>

      {error && (
        <div className="error-banner">
          {error}
          <button onClick={() => setError('')}>×</button>
        </div>
      )}
      
      <main className="app-main">
        {isLoading && currentScreen === 'start' ? (
          <LoadingSpinner message="Generando preguntas con IA..." />
        ) : (
          <div className="app-container">
            {renderScreen()}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;