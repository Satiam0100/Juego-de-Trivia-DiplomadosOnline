import React, { useState, useEffect } from 'react';
import DeepSeekService from '../services/deepseekApi';
import LoadingSpinner from './LoadingSpinner';
import '../styles/components.css';

const ResultsScreen = ({ questions, userAnswers, score, totalTime, onPlayAgain, onNewGame }) => {
    const [analysis, setAnalysis] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(true);

    // ✅ VALIDACIÓN CRÍTICA - Verificar que userAnswers existe y tiene la longitud correcta
    const safeUserAnswers = userAnswers || [];
    const validQuestions = questions || [];
    
    // Asegurar que userAnswers tenga la misma longitud que questions
    const paddedUserAnswers = [...safeUserAnswers];
    while (paddedUserAnswers.length < validQuestions.length) {
    paddedUserAnswers.push({
    selectedAnswer: 'No respondida',
    isCorrect: false,
    timeSpent: 0,
    points: 0
    });
    }

    const correctAnswers = paddedUserAnswers.filter(answer => answer.isCorrect).length;
    const accuracy = validQuestions.length > 0 ? (correctAnswers / validQuestions.length) * 100 : 0;
    const averageTime = validQuestions.length > 0 
    ? paddedUserAnswers.reduce((sum, answer) => sum + answer.timeSpent, 0) / validQuestions.length 
    : 0;

    useEffect(() => {
    const performAnalysis = async () => {
    try {
    // ✅ Pasar los datos validados a la API
    const aiAnalysis = await DeepSeekService.analyzePerformance(
    validQuestions, 
    paddedUserAnswers, 
    totalTime
    );
    setAnalysis(aiAnalysis);
    } catch (error) {
    console.error('Error in AI analysis:', error);
    // ✅ Análisis de respaldo si falla la IA
    setAnalysis(`
## 📊 Análisis de Desempeño

**Resultados:**
- ✅ Respuestas correctas: ${correctAnswers}/${validQuestions.length}
- 📈 Precisión: ${accuracy.toFixed(1)}%
- ⏱️ Tiempo total: ${Math.floor(totalTime / 60)}m ${totalTime % 60}s
- 🎯 Puntuación total: ${score}

**Resumen:**
${accuracy >= 80 ? '🌟 ¡Excelente trabajo! Tu conocimiento es sólido.' :
    accuracy >= 60 ? '👍 Buen resultado, sigue practicando.' :
    '💪 Sigue practicando para mejorar tus habilidades.'}

**Recomendaciones:**
- Juega otra ronda para mejorar tu puntuación
- Prueba diferentes categorías
- Tómate tu tiempo para leer cada pregunta cuidadosamente
    `);
    } finally {
    setIsAnalyzing(false);
    }
    };

    performAnalysis();
    }, [validQuestions, paddedUserAnswers, totalTime, correctAnswers, accuracy, score]);

    // ✅ Función segura para formatear el análisis de IA
    const formatAnalysisText = (text) => {
    if (!text) return <p>No hay análisis disponible.</p>;
    
    return text.split('\n').map((line, index) => {
    if (line.startsWith('## ')) {
    return <h3 key={index}>{line.replace('## ', '')}</h3>;
    } else if (line.startsWith('**') && line.endsWith('**')) {
    return <strong key={index}>{line.replace(/\*\*/g, '')}</strong>;
    } else if (line.trim() === '') {
    return <br key={index} />;
    } else {
    return <p key={index}>{line}</p>;
    }
    });
    };

    // ✅ Si no hay preguntas, mostrar mensaje de error
    if (!validQuestions || validQuestions.length === 0) {
    return (
    <div className="results-screen">
    <h1>Error en los Resultados</h1>
    <p>No se encontraron datos del juego. Por favor, inicia un nuevo juego.</p>
    <button className="btn btn-primary" onClick={onNewGame}>
    Nuevo Juego
    </button>
    </div>
    );
    }

    return (
    <div className="results-screen">
    <h1>🎉 Resultados del Juego</h1>
    
    <div className="results-summary">
    <div className="result-card primary">
    <div className="result-value">{score}</div>
    <div className="result-label">Puntuación Total</div>
    </div>
    
    <div className="results-stats">
    <div className="stat">
    <div className="stat-value">{correctAnswers}/{validQuestions.length}</div>
    <div className="stat-label">Correctas</div>
    </div>
    <div className="stat">
    <div className="stat-value">{accuracy.toFixed(1)}%</div>
    <div className="stat-label">Precisión</div>
    </div>
    <div className="stat">
    <div className="stat-value">{Math.floor(totalTime / 60)}m {totalTime % 60}s</div>
    <div className="stat-label">Tiempo Total</div>
    </div>
    <div className="stat">
    <div className="stat-value">{averageTime.toFixed(1)}s</div>
    <div className="stat-label">Promedio por Pregunta</div>
    </div>
    </div>
    </div>

    <div className="ai-analysis">
    <h2>🤖 Análisis de IA</h2>
    {isAnalyzing ? (
    <LoadingSpinner message="DeepSeek AI está analizando tu desempeño..." />
    ) : (
    <div className="analysis-content">
    {formatAnalysisText(analysis)}
    </div>
    )}
    </div>

    <div className="results-breakdown">
    <h3>📋 Desglose de Preguntas</h3>
    <div className="questions-list">
    {validQuestions.map((question, index) => {
    const userAnswer = paddedUserAnswers[index];
    const isCorrect = userAnswer ? userAnswer.isCorrect : false;
    const selectedAnswer = userAnswer ? userAnswer.selectedAnswer : 'No respondida';
    const timeSpent = userAnswer ? userAnswer.timeSpent : 0;
    const points = userAnswer ? userAnswer.points : 0;

    return (
    <div key={index} className={`question-result ${isCorrect ? 'correct' : 'incorrect'}`}>
    <div className="question-result-header">
    <span><strong>Pregunta {index + 1}:</strong> {question.question}</span>
    <span className={`result-indicator ${isCorrect ? 'correct' : 'incorrect'}`}>
    {isCorrect ? '✓' : '✗'}
    </span>
    </div>
    <div className="question-result-details">
    <p><strong>Tu respuesta:</strong> {selectedAnswer}</p>
    <p><strong>Respuesta correcta:</strong> {question.options[question.correctAnswer]}</p>
    <p><strong>Tiempo:</strong> {timeSpent}s</p>
    {isCorrect && <p><strong>Puntos ganados:</strong> {points}</p>}
    <p><strong>Explicación:</strong> {question.explanation}</p>
    </div>
    </div>
    );
    })}
    </div>
    </div>

    <div className="action-buttons">
    <button className="btn btn-primary" onClick={onPlayAgain}>
    🔄 Jugar Otra Vez
    </button>
    <button className="btn btn-secondary" onClick={onNewGame}>
    🏠 Nuevo Juego
    </button>
    </div>
    </div>
    );
};

export default ResultsScreen;