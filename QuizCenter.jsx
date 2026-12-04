import React, { useState, useEffect } from 'react';
import {
  Calculator,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Sparkles,
  RotateCcw,
  ArrowRight,
  Trophy,
} from 'lucide-react';
import { YEARS, STRANDS } from '../data/curriculumData';
import { generateQuizQuestions } from '../data/quizGenerator';
import { ScientificCalcWidget } from './Calculators';

export default function QuizCenter({ initialFilter, onRecordResult, onAskAi }) {
  const [year, setYear] = useState(initialFilter?.year || 'all');
  const [strand, setStrand] = useState(initialFilter?.strand || 'all');
  const [questions, setQuestions] = useState(() =>
    generateQuizQuestions({ year: initialFilter?.year || 'all', strand: initialFilter?.strand || 'all', count: 6 })
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showCalc, setShowCalc] = useState(false);

  useEffect(() => {
    if (initialFilter) {
      setYear(initialFilter.year || 'all');
      setStrand(initialFilter.strand || 'all');
      startNewQuiz(initialFilter.year || 'all', initialFilter.strand || 'all');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFilter]);

  const startNewQuiz = (y = year, s = strand) => {
    setQuestions(generateQuizQuestions({ year: y, strand: s, count: 6 }));
    setCurrentIdx(0);
    setSelected(null);
    setShowHint(false);
    setScore(0);
    setFinished(false);
  };

  const currentQ = questions[currentIdx];

  const handleSelect = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    const isCorrect = opt === currentQ.correctAnswer;
    if (isCorrect) setScore((s) => s + 1);
    onRecordResult?.(isCorrect, currentQ.year);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  return (
    <div className="section-container">
      <div className="section-header">
        <div>
          <h2>Interactive Math Quizzes</h2>
          <p className="muted">Procedural Australian Curriculum (Years 7–10) practice with worked solutions & built-in calculator.</p>
        </div>
        <button className="btn-secondary" onClick={() => setShowCalc((c) => !c)}>
          <Calculator size={16} />
          {showCalc ? 'Hide Calculator' : 'Open Calculator'}
        </button>
      </div>

      <div className="filter-bar">
        <select
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            startNewQuiz(e.target.value, strand);
          }}
        >
          <option value="all">All Years (7–10)</option>
          {YEARS.map((y) => (
            <option key={y.id} value={y.id}>
              {y.label} — {y.subtitle}
            </option>
          ))}
        </select>

        <select
          value={strand}
          onChange={(e) => {
            setStrand(e.target.value);
            startNewQuiz(year, e.target.value);
          }}
        >
          <option value="all">All Strands</option>
          {STRANDS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button className="btn-ghost" onClick={() => startNewQuiz()}>
          <RotateCcw size={15} /> New Set
        </button>
      </div>

      <div className={`quiz-layout ${showCalc ? 'with-calc' : ''}`}>
        <div className="quiz-main">
          {finished ? (
            <div className="card finished-card">
              <Trophy size={48} className="trophy-icon" />
              <h3>Quiz Complete!</h3>
              <p className="big-score">
                {score} / {questions.length}
              </p>
              <p className="muted">
                {score === questions.length
                  ? 'Outstanding work! Full marks across the set.'
                  : score >= questions.length * 0.7
                  ? 'Great job! You have a strong grasp of these Australian Curriculum concepts.'
                  : 'Good effort! Review the Math Library or ask the AI Tutor to master the tricky steps.'}
              </p>
              <button className="btn-primary" onClick={() => startNewQuiz()}>
                <RotateCcw size={16} /> Try Another Quiz
              </button>
            </div>
          ) : (
            currentQ && (
              <div className="card quiz-card">
                <div className="quiz-meta">
                  <span className="badge">Year {currentQ.year}</span>
                  <span className="badge subtle">{currentQ.strand}</span>
                  <span className="badge subtle">{currentQ.topic}</span>
                  <span className="progress-text">
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                </div>

                <h3 className="question-text">{currentQ.question}</h3>

                <div className="options-grid">
                  {currentQ.options.map((opt) => {
                    const isPicked = selected === opt;
                    const isCorrect = opt === currentQ.correctAnswer;
                    let cls = 'option-btn';
                    if (selected !== null) {
                      if (isCorrect) cls += ' correct';
                      else if (isPicked) cls += ' wrong';
                    }
                    return (
                      <button key={opt} className={cls} onClick={() => handleSelect(opt)}>
                        <span>{opt}</span>
                        {selected !== null && isCorrect && <CheckCircle2 size={18} />}
                        {selected !== null && isPicked && !isCorrect && <XCircle size={18} />}
                      </button>
                    );
                  })}
                </div>

                <div className="quiz-actions">
                  <button className="btn-ghost btn-sm" onClick={() => setShowHint((h) => !h)}>
                    <Lightbulb size={15} /> {showHint ? 'Hide Hint' : 'Show Hint'}
                  </button>
                  <button
                    className="btn-ghost btn-sm"
                    onClick={() => onAskAi?.(`Help me understand and solve this Year ${currentQ.year} math question: ${currentQ.question}`)}
                  >
                    <Sparkles size={15} /> Ask AI Tutor
                  </button>
                </div>

                {showHint && (
                  <div className="hint-box">
                    <strong>Hint:</strong> {currentQ.hint}
                  </div>
                )}

                {selected !== null && (
                  <div className="solution-box">
                    <h4>Step-by-Step Solution</h4>
                    <ol>
                      {currentQ.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                    <button className="btn-primary" onClick={handleNext}>
                      {currentIdx + 1 >= questions.length ? 'Finish Quiz' : 'Next Question'}{' '}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>

        {showCalc && (
          <div className="quiz-calc-drawer">
            <ScientificCalcWidget compact />
          </div>
        )}
      </div>
    </div>
  );
}
