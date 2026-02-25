import { useState, useEffect } from 'react';
import './TestPage.css';
import { generateQuestions } from '../utils/questionGenerator';

function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    setQuestions(generateQuestions());
  }, []);

  const handleAnswer = (option) => {
    setAnswers({ ...answers, [currentQuestion]: option });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateStats = () => {
    let correct = 0;
    let incorrect = 0;
    let totalMarks = 0;
    let obtainedMarks = 0;

    questions.forEach((q, index) => {
      totalMarks += q.marks;
      if (answers[index] === q.correct) {
        correct++;
        obtainedMarks += q.marks;
      } else if (answers[index] !== undefined) {
        incorrect++;
      }
    });

    return { correct, incorrect, unanswered: questions.length - correct - incorrect, totalMarks, obtainedMarks };
  };

  const restart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setQuestions(generateQuestions());
  };

  if (questions.length === 0) {
    return <div className="test-container"><div className="test-card">Loading...</div></div>;
  }

  if (showResults) {
    const stats = calculateStats();
    return (
      <div className="test-container">
        <div className="test-card">
          <div className="result-section">
            <h2>Test Results</h2>
            <div className="stats">
              <div className="stat-card">
                <h3>{stats.obtainedMarks}/{stats.totalMarks}</h3>
                <p>Total Marks</p>
              </div>
              <div className="stat-card">
                <h3>{stats.correct}</h3>
                <p>Correct</p>
              </div>
              <div className="stat-card">
                <h3>{stats.incorrect}</h3>
                <p>Incorrect</p>
              </div>
              <div className="stat-card">
                <h3>{stats.unanswered}</h3>
                <p>Unanswered</p>
              </div>
            </div>
            <div className="review-list">
              {questions.map((q, index) => (
                <div key={index} className={`review-item ${answers[index] === q.correct ? 'correct' : 'incorrect'}`}>
                  <h4>Q{index + 1}. {q.question}</h4>
                  <p className="review-answer user">Your answer: {answers[index] !== undefined ? answers[index] : 'Not answered'}</p>
                  {answers[index] !== q.correct && (
                    <p className="review-answer correct-ans">Correct answer: {q.correct}</p>
                  )}
                </div>
              ))}
            </div>
            <button onClick={restart} className="btn">Restart Test</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="test-container">
      <div className="test-card">
        <div className="question-header">
          <span className="question-number">Question {currentQuestion + 1}</span>
          <span className="question-marks">Marks: {questions[currentQuestion].marks}</span>
        </div>
        <h2 className="question-text">{questions[currentQuestion].question}</h2>
        <div className="answer-section">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className={`answer-btn ${answers[currentQuestion] === option ? 'selected' : ''}`}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="nav-buttons">
          <button onClick={handlePrevious} disabled={currentQuestion === 0} className="btn btn-secondary">
            Previous
          </button>
          {currentQuestion === questions.length - 1 ? (
            <button onClick={handleSubmit} className="btn btn-submit">Submit Test</button>
          ) : (
            <button onClick={handleNext} className="btn">Next</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TestPage;
