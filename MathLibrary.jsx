import React, { useState } from 'react';
import { Search, BookOpen, PlayCircle, Sparkles } from 'lucide-react';
import { YEARS, STRANDS, LIBRARY_TOPICS } from '../data/curriculumData';

export default function MathLibrary({ onPractice, onAskAi }) {
  const [query, setQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');
  const [strandFilter, setStrandFilter] = useState('all');

  const filtered = LIBRARY_TOPICS.filter((t) => {
    const matchYear = yearFilter === 'all' || t.year === Number(yearFilter);
    const matchStrand = strandFilter === 'all' || t.strand === strandFilter;
    const hay = `${t.title} ${t.summary} ${t.formulas.join(' ')} ${t.strand}`.toLowerCase();
    const matchQuery = !query.trim() || hay.includes(query.toLowerCase());
    return matchYear && matchStrand && matchQuery;
  });

  return (
    <div className="section-container">
      <div className="section-header">
        <div>
          <h2>Australian Curriculum Math Library</h2>
          <p className="muted">Clear study notes, formulas, and worked examples across the 4-year pathway (Years 7–10).</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, formulas (e.g. Pythagoras, GST, quadratic)..."
          />
        </div>

        <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
          <option value="all">All Years (7–10)</option>
          {YEARS.map((y) => (
            <option key={y.id} value={y.id}>
              {y.label}
            </option>
          ))}
        </select>

        <select value={strandFilter} onChange={(e) => setStrandFilter(e.target.value)}>
          <option value="all">All Strands</option>
          {STRANDS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="library-grid">
        {filtered.map((topic) => (
          <div key={topic.id} className="card library-card">
            <div className="quiz-meta">
              <span className="badge">Year {topic.year}</span>
              <span className="badge subtle">{topic.strand}</span>
            </div>
            <h3>
              <BookOpen size={18} className="inline-icon" /> {topic.title}
            </h3>
            <p className="muted">{topic.summary}</p>

            <div className="formula-box">
              <strong>Key Formulas & Rules</strong>
              <ul>
                {topic.formulas.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="example-box">
              <strong>Worked Example:</strong> {topic.example.problem}
              <ol>
                {topic.example.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <div className="example-answer">Answer: {topic.example.answer}</div>
            </div>

            <div className="card-footer-actions">
              <button
                className="btn-primary btn-sm"
                onClick={() => onPractice?.({ year: topic.year, strand: topic.strand })}
              >
                <PlayCircle size={15} /> Practice Quiz
              </button>
              <button
                className="btn-ghost btn-sm"
                onClick={() => onAskAi?.(`Explain ${topic.title} (Year ${topic.year}) with another example`)}
              >
                <Sparkles size={15} /> Ask AI Tutor
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
