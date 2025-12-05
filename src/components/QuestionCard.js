import React, { useState, useEffect } from 'react';
import '../styles/components.css';

const QuestionCard = ({ question, questionNumber, totalQuestions, onAnswerSelect, timeRemaining }) => {
const [selectedAnswer, setSelectedAnswer] = useState(null);
const [answered, setAnswered] = useState(false);

useEffect(() => {
setSelectedAnswer(null);
setAnswered(false);
}, [question]);

const handleAnswerClick = (answerIndex) => {
if (answered) return;

setSelectedAnswer(answerIndex);
setAnswered(true);

setTimeout(() => {
onAnswerSelect(answerIndex);
}, 1000);
};

const getOptionLetter = (index) => {
return String.fromCharCode(65 + index); // A, B, C, D
};

return (
<div className="question-card">
<div className="question-header">
<span className="question-number">Question {questionNumber}/{totalQuestions}</span>
<span className="time-remaining">{timeRemaining}s remaining</span>
</div>

<div className="question-text">
{question.question}
</div>

<div className="options-grid">
{question.options.map((option, index) => (
<div
key={index}
className={`option ${selectedAnswer === index ? 'selected' : ''} ${
answered && index === question.correctAnswer ? 'correct' : ''
} ${answered && selectedAnswer === index && selectedAnswer !== question.correctAnswer ? 'incorrect' : ''}`}
onClick={() => handleAnswerClick(index)}
>
<span className="option-letter">{getOptionLetter(index)}</span>
<span className="option-text">{option}</span>
</div>
))}
</div>

{answered && (
<div className="explanation">
<h4>Explanation:</h4>
<p>{question.explanation}</p>
</div>
)}
</div>
);
};

export default QuestionCard;