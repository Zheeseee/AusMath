import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  HelpCircle,
  Calculator,
  BookOpen,
  Sparkles,
  Layers,
  Flame,
  Award,
  ArrowRight,
  Clock,
  Quote,
  RefreshCw,
} from 'lucide-react';
import { YEARS, PHILOSOPHER_QUOTES } from './data/curriculumData';
import QuizCenter from './components/QuizCenter';
import Calculators from './components/Calculators';
import MathLibrary from './components/MathLibrary';
import AiTutor from './components/AiTutor';
import Flashcards from './components/Flashcards';

function PerthClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const timeStr = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Perth',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  const dateStr = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Perth',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now);

  return (
    <div className="perth-clock">
      <div className="clock-top">
        <span className="live-dot" />
        <Clock size={14} />
        <span className="clock-label">Perth, WA (AWST)</span>
      </div>
      <div className="clock-time">{timeStr}</div>
      <div className="clock-date">{dateStr}</div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [quizFilter, setQuizFilter] = useState(null);
  const [pendingAiPrompt, setPendingAiPrompt] = useState(null);
  const [quoteIdx, setQuoteIdx] = useState(() => Math.floor(Math.random() * PHILOSOPHER_QUOTES.length));
  const [stats, setStats] = useState(() => {
    try {
      const saved = localStorage.getItem('ausmath_stats');
      return saved ? JSON.parse(saved) : { answered: 0, correct: 0, streak: 0, xp: 0 };
    } catch {
      return { answered: 0, correct: 0, streak: 0, xp: 0 };
    }
  });

  useEffect(() => {
    localStorage.setItem('ausmath_stats', JSON.stringify(stats));
  }, [stats]);

  const handleRecordResult = (isCorrect) => {
    setStats((prev) => ({
      answered: prev.answered + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      streak: isCorrect ? prev.streak + 1 : 0,
      xp: prev.xp + (isCorrect ? 25 : 5),
    }));
  };

  const handleMasterCard = () => {
    setStats((prev) => ({ ...prev, xp: prev.xp + 15 }));
  };

  const openQuiz = (filter) => {
    setQuizFilter({ ...filter, _ts: Date.now() });
    setActiveTab('quiz');
  };

  const openAiWithPrompt = (prompt) => {
    setPendingAiPrompt(prompt);
    setActiveTab('ai');
  };

  const nextQuote = () => {
    setQuoteIdx((i) => (i + 1) % PHILOSOPHER_QUOTES.length);
  };

  const navItems = [
    { id: 'dashboard', label: 'Pathway & ATAR', icon: LayoutDashboard },
    { id: 'quiz', label: 'Quizzes', icon: HelpCircle },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'calculators', label: 'Calculators', icon: Calculator },
    { id: 'library', label: 'Math Library', icon: BookOpen },
    { id: 'ai', label: 'AI Tutor', icon: Sparkles },
  ];

  const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;
  const currentQuote = PHILOSOPHER_QUOTES[quoteIdx];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1>AusMath Hub</h1>
            <span>Years 7–10 & ATAR</span>
          </div>
        </div>

        <PerthClock />

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-stats">
          <div className="mini-stat">
            <Flame size={16} color="#f59e0b" />
            <span>Streak: <strong>{stats.streak}</strong></span>
          </div>
          <div className="mini-stat">
            <Award size={16} color="#10b981" />
            <span>XP: <strong>{stats.xp}</strong></span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <div className="section-container fade-in">
            <div className="hero-banner">
              <div>
                <span className="badge">Australian Curriculum v9.0 · Years 7–10 + WACE ATAR</span>
                <h2>Master High School & ATAR Mathematics</h2>
                <p className="muted">
                  Interactive procedural quizzes, 3D flashcards, built-in scientific & graphing calculators, a complete formula library, and an AI Math Tutor.
                </p>
                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => openQuiz({ year: 'all', strand: 'all' })}>
                    Start Quick Quiz <ArrowRight size={16} />
                  </button>
                  <button className="btn-secondary" onClick={() => setActiveTab('flashcards')}>
                    <Layers size={16} /> Flashcards
                  </button>
                  <button className="btn-secondary" onClick={() => setActiveTab('ai')}>
                    <Sparkles size={16} /> Ask AI Tutor
                  </button>
                </div>
              </div>
              <div className="hero-metrics">
                <div className="metric-card">
                  <span>Solved</span>
                  <strong>{stats.answered}</strong>
                </div>
                <div className="metric-card">
                  <span>Accuracy</span>
                  <strong>{accuracy}%</strong>
                </div>
                <div className="metric-card">
                  <span>Total XP</span>
                  <strong>{stats.xp}</strong>
                </div>
              </div>
            </div>

            <div className="quote-banner" key={quoteIdx}>
              <div className="quote-icon">
                <Quote size={22} />
              </div>
              <div className="quote-body">
                <p className="quote-text">“{currentQuote.quote}”</p>
                <span className="quote-author">
                  — <strong>{currentQuote.author}</strong> · {currentQuote.era}
                </span>
              </div>
              <button className="btn-ghost btn-sm" onClick={nextQuote} title="New philosopher quote">
                <RefreshCw size={14} /> New Quote
              </button>
            </div>

            <h3 className="sub-heading">Australian Pathway (Years 7–10) & Senior ATAR (Years 11–12)</h3>
            <div className="pathway-grid">
              {YEARS.map((y) => (
                <div key={y.id} className="card pathway-card hover-lift" style={{ borderTop: `3px solid ${y.color}` }}>
                  <div className="pathway-top">
                    <span className="year-pill" style={{ background: `${y.color}22`, color: y.color }}>
                      {y.label}
                    </span>
                    <span className="muted" style={{ fontSize: '0.82rem' }}>{y.subtitle}</span>
                  </div>
                  <p className="muted" style={{ fontSize: '0.9rem', margin: '10px 0 16px' }}>
                    {y.description}
                  </p>
                  <div className="card-footer-actions">
                    <button className="btn-primary btn-sm" onClick={() => openQuiz({ year: y.id, strand: 'all' })}>
                      Practice {y.label}
                    </button>
                    <button className="btn-ghost btn-sm" onClick={() => setActiveTab('library')}>
                      Notes
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="fade-in">
            <QuizCenter
              initialFilter={quizFilter}
              onRecordResult={handleRecordResult}
              onAskAi={openAiWithPrompt}
            />
          </div>
        )}

        {activeTab === 'flashcards' && <Flashcards onMasterCard={handleMasterCard} />}

        {activeTab === 'calculators' && (
          <div className="fade-in">
            <Calculators />
          </div>
        )}

        {activeTab === 'library' && (
          <div className="fade-in">
            <MathLibrary onPractice={openQuiz} onAskAi={openAiWithPrompt} />
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="fade-in">
            <AiTutor
              pendingPrompt={pendingAiPrompt}
              onClearPending={() => setPendingAiPrompt(null)}
            />
          </div>
        )}
      </main>
    </div>
  );
}
