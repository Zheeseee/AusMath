import React, { useState, useMemo } from 'react';
import { Layers, RotateCw, Shuffle, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { YEARS, FLASHCARDS } from '../data/curriculumData';

export default function Flashcards({ onMasterCard }) {
  const [yearFilter, setYearFilter] = useState('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState(() => new Set());

  const deck = useMemo(() => {
    let cards =
      yearFilter === 'all'
        ? [...FLASHCARDS]
        : yearFilter === 'atar'
        ? FLASHCARDS.filter((c) => c.year >= 11)
        : FLASHCARDS.filter((c) => c.year === Number(yearFilter));

    if (shuffleSeed > 0) {
      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
      }
    }
    return cards;
  }, [yearFilter, shuffleSeed]);

  const card = deck[index] || deck[0];

  const go = (delta) => {
    setFlipped(false);
    setIndex((prev) => (prev + delta + deck.length) % deck.length);
  };

  const toggleMastered = () => {
    if (!card) return;
    setMastered((prev) => {
      const next = new Set(prev);
      if (next.has(card.id)) {
        next.delete(card.id);
      } else {
        next.add(card.id);
        onMasterCard?.();
      }
      return next;
    });
  };

  const masteredCount = deck.filter((c) => mastered.has(c.id)).length;
  const pct = deck.length ? Math.round((masteredCount / deck.length) * 100) : 0;

  return (
    <div className="section-container fade-in">
      <div className="section-header">
        <div>
          <h2>
            <Layers size={22} className="inline-icon accent" /> Flashcards Mode
          </h2>
          <p className="muted">Click any card to flip it. Drill Years 7–10 and ATAR Years 11–12 formulas fast.</p>
        </div>
        <button
          className="btn-secondary"
          onClick={() => {
            setFlipped(false);
            setIndex(0);
            setShuffleSeed((s) => s + 1);
          }}
        >
          <Shuffle size={16} /> Shuffle Deck
        </button>
      </div>

      <div className="filter-bar">
        <select
          value={yearFilter}
          onChange={(e) => {
            setYearFilter(e.target.value);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <option value="all">All Cards (Years 7–12 ATAR)</option>
          <option value="atar">ATAR Only (Years 11–12)</option>
          {YEARS.map((y) => (
            <option key={y.id} value={y.id}>
              {y.label}
            </option>
          ))}
        </select>

        <div className="mastery-bar-wrap">
          <span>
            Mastered: <strong>{masteredCount}/{deck.length}</strong> ({pct}%)
          </span>
          <div className="mastery-track">
            <div className="mastery-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {card && (
        <div className="flashcard-stage">
          <div
            className={`flashcard-3d ${flipped ? 'is-flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
          >
            <div className="flashcard-face flashcard-front">
              <div className="quiz-meta">
                <span className="badge">{card.year >= 11 ? `Year ${card.year} ATAR` : `Year ${card.year}`}</span>
                <span className="badge subtle">{card.topic}</span>
                <span className="progress-text">
                  Card {index + 1} / {deck.length}
                </span>
              </div>
              <div className="flashcard-body">
                <h3>{card.front}</h3>
              </div>
              <div className="flashcard-hint">
                <RotateCw size={14} /> Click card to reveal answer
              </div>
            </div>

            <div className="flashcard-face flashcard-back">
              <div className="quiz-meta">
                <span className="badge">Answer</span>
                <span className="badge subtle">{card.topic}</span>
              </div>
              <div className="flashcard-body">
                <p className="flashcard-answer">{card.back}</p>
              </div>
              <div className="flashcard-hint">
                <RotateCw size={14} /> Click to flip back
              </div>
            </div>
          </div>

          <div className="flashcard-controls">
            <button className="btn-secondary" onClick={() => go(-1)}>
              <ChevronLeft size={18} /> Previous
            </button>
            <button
              className={mastered.has(card.id) ? 'btn-primary' : 'btn-ghost'}
              onClick={toggleMastered}
            >
              <CheckCircle2 size={16} />
              {mastered.has(card.id) ? 'Mastered!' : 'Mark as Mastered'}
            </button>
            <button className="btn-secondary" onClick={() => go(1)}>
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
