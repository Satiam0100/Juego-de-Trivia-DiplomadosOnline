import React, { useState } from 'react';
import '../styles/components.css';

const StartScreen = ({ onStartGame, isLoading }) => {
  const [gameConfig, setGameConfig] = useState({
    category: 'science-technology',
    difficulty: 'medium',
    questionCount: 5
  });

  const categories = [
    { id: 'science-technology', name: 'Science & Technology', icon: '🔬' },
    { id: 'history-culture', name: 'History & Culture', icon: '🏛️' },
    { id: 'sports-recreation', name: 'Sports & Recreation', icon: '⚽' },
    { id: 'mixed-topics', name: 'Mixed Topics', icon: '🔄' }
  ];

  const difficulties = [
    { id: 'easy', name: 'Easy', description: 'Perfect for beginners' },
    { id: 'medium', name: 'Medium', description: 'Balanced challenge' },
    { id: 'hard', name: 'Hard', description: 'Expert level' }
  ];

  const handleCategorySelect = (categoryId) => {
    setGameConfig(prev => ({ ...prev, category: categoryId }));
  };

  const handleDifficultySelect = (difficultyId) => {
    setGameConfig(prev => ({ ...prev, difficulty: difficultyId }));
  };

  const handleQuestionCountChange = (event) => {
    const count = parseInt(event.target.value);
    setGameConfig(prev => ({ ...prev, questionCount: count }));
  };

  const getEstimatedTime = () => {
    return Math.ceil(gameConfig.questionCount * 0.7);
  };

  const getSelectedCategoryName = () => {
    return categories.find(cat => cat.id === gameConfig.category)?.name || 'Mixed Topics';
  };

  const getSelectedDifficultyName = () => {
    return difficulties.find(diff => diff.id === gameConfig.difficulty)?.name || 'Medium';
  };

  // ✅ Calcular el porcentaje para el fondo de la barra
  const getSliderBackground = () => {
    const min = 3;
    const max = 10;
    const percentage = ((gameConfig.questionCount - min) / (max - min)) * 100;
    return `linear-gradient(90deg, var(--primary) 0%, var(--primary-light) ${percentage}%, var(--gray) ${percentage}%, var(--gray) 100%)`;
  };

  return (
    <div className="start-screen">
    <header className="header">
    <h1>Start Your AI-Powered Trivia Game</h1>
    <p className="subtitle">Experience dynamically generated questions powered by artificial intelligence</p>
    </header>

    <div className="features">
    <div className="feature">
    <i className="icon">🤖</i>
    <h3>AI Generated</h3>
    <p>Unique questions every time</p>
    </div>
    <div className="feature">
    <i className="icon">📊</i>
    <h3>Adaptive Difficulty</h3>
    <p>Personalized challenge level</p>
    </div>
    <div className="feature">
    <i className="icon">⚡</i>
    <h3>Instant Results</h3>
    <p>Real-time scoring & analytics</p>
    </div>
    </div>

    <div className="divider"></div>

    <section className="configuration">
    <h2>Game Configuration</h2>
    <p className="section-description">Customize your trivia experience with AI-generated questions</p>

    <div className="config-section">
    <h3>Select Category</h3>
    <div className="category-grid">
    {categories.map(category => (
    <div
      key={category.id}
      className={`category-card ${gameConfig.category === category.id ? 'active' : ''}`}
      onClick={() => handleCategorySelect(category.id)}
    >
      <span className="category-icon">{category.icon}</span>
      <h4>{category.name}</h4>
      <p>{
      category.id === 'science-technology' ? 'Physics, Chemistry, Biology, and Tech' :
      category.id === 'history-culture' ? 'World History and Cultural Events' :
      category.id === 'sports-recreation' ? 'Sports, Games, and Athletics' :
      'Variety from all categories'
      }</p>
    </div>
    ))}
    </div>
    </div>

    <div className="config-section">
    <h3>Difficulty Level</h3>
    <div className="difficulty-options">
    {difficulties.map(difficulty => (
    <div key={difficulty.id} className="difficulty-option">
      <input
      type="radio"
      id={difficulty.id}
      name="difficulty"
      checked={gameConfig.difficulty === difficulty.id}
      onChange={() => handleDifficultySelect(difficulty.id)}
      />
      <label htmlFor={difficulty.id}>
      <span className="difficulty-title">{difficulty.name}</span>
      <span className="difficulty-desc">{difficulty.description}</span>
      </label>
    </div>
    ))}
    </div>
    </div>

    <div className="config-section">
    <h3>Number of Questions</h3>
    <div className="questions-slider">
    <div className="slider-container">
    <input
      type="range"
      min="3"
      max="10"
      value={gameConfig.questionCount}
      onChange={handleQuestionCountChange}
      className="slider"
      style={{ background: getSliderBackground() }} // ✅ Fondo dinámico
    />
    <div className="slider-value">{gameConfig.questionCount} Questions</div>
    </div>
    <p className="slider-description">Standard Game (~{getEstimatedTime()} min)</p>
    </div>
    </div>
    </section>

    <section className="game-summary">
    <h2>Game Summary</h2>
    <div className="summary-grid">
    <div className="summary-item">
    <span className="summary-label">Category:</span>
    <span className="summary-value">{getSelectedCategoryName()}</span>
    </div>
    <div className="summary-item">
    <span className="summary-label">Difficulty:</span>
    <span className="summary-value">{getSelectedDifficultyName()}</span>
    </div>
    <div className="summary-item">
    <span className="summary-label">Questions:</span>
    <span className="summary-value">{gameConfig.questionCount}</span>
    </div>
    <div className="summary-item">
    <span className="summary-label">Est. Time:</span>
    <span className="summary-value">~{getEstimatedTime()} min</span>
    </div>
    </div>
    </section>

    <div className="action-buttons">
    <button 
    className="btn btn-primary" 
    onClick={() => onStartGame(gameConfig)}
    disabled={isLoading}
    >
    {isLoading ? 'Generating Questions...' : 'Start Game'}
    </button>
    </div>
    </div>
);
};

export default StartScreen;