import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, Settings, Bot, User } from 'lucide-react';
import { askMathAi } from '../utils/mathAiEngine';

const QUICK_PROMPTS = [
  'Solve 3x + 7 = 22',
  'Solve x^2 - 5x + 6 = 0',
  'Add 10% GST to $140',
  'Find hypotenuse of 6 and 8',
  'Find mean and median of 4, 8, 12, 15, 21',
  'Explain SOH CAH TOA',
];

function renderFormatted(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={j}>{part.slice(1, -1)}</code>;
      }
      return part;
    });
    return (
      <p key={i} style={{ margin: line.trim() === '' ? '6px 0' : '3px 0' }}>
        {parts}
      </p>
    );
  });
}

export default function AiTutor({ pendingPrompt, onClearPending }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "G'day! I'm your **AusMath AI Tutor** for Years 7–10 (Australian Curriculum). Ask me to solve an equation, calculate GST, check Pythagoras, or explain any math topic step by step!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('ausmath_api_key') || '');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || loading) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: clean }]);
    setLoading(true);
    const reply = await askMathAi(clean, { apiKey });
    setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    setLoading(false);
  };

  useEffect(() => {
    if (pendingPrompt) {
      sendMessage(pendingPrompt);
      onClearPending?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  const saveKey = (val) => {
    setApiKey(val);
    localStorage.setItem('ausmath_api_key', val);
  };

  return (
    <div className="section-container">
      <div className="section-header">
        <div>
          <h2>
            <Sparkles size={22} className="inline-icon accent" /> AI Math Tutor
          </h2>
          <p className="muted">
            Instant step-by-step math help — works offline with the built-in solver, or connect an optional API key.
          </p>
        </div>
        <button className="btn-ghost" onClick={() => setShowSettings((s) => !s)}>
          <Settings size={16} /> {apiKey ? 'Cloud AI Active' : 'AI Settings'}
        </button>
      </div>

      {showSettings && (
        <div className="card settings-box">
          <h4>Optional Cloud LLM Connection</h4>
          <p className="muted" style={{ fontSize: '0.88rem' }}>
            The built-in Australian Math AI Solver works immediately with zero setup. If you also want to connect an OpenAI-compatible API key, paste it below (stored only in your browser):
          </p>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => saveKey(e.target.value)}
            placeholder="sk-... (optional)"
          />
        </div>
      )}

      <div className="quick-chips">
        {QUICK_PROMPTS.map((q) => (
          <button key={q} className="chip" onClick={() => sendMessage(q)}>
            {q}
          </button>
        ))}
      </div>

      <div className="chat-window card">
        <div className="chat-messages">
          {messages.map((m, idx) => (
            <div key={idx} className={`chat-bubble ${m.role}`}>
              <div className="avatar">
                {m.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="bubble-content">{renderFormatted(m.text)}</div>
            </div>
          ))}
          {loading && (
            <div className="chat-bubble assistant">
              <div className="avatar"><Bot size={16} /></div>
              <div className="bubble-content muted">Working through the steps...</div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          className="chat-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask any Year 7–10 math question (e.g. solve 4x - 5 = 19)..."
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            <Send size={16} /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
