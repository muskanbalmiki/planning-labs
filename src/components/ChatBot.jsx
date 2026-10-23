import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WELCOME, MENU, ANSWERS, KEYWORDS, FALLBACK } from '../data/chatbot';

const botMsg = (text, links = []) => ({ from: 'bot', text, links });

// Picks the answer whose keywords appear most in what the visitor typed.
function findAnswerId(input) {
  const tokens = input.toLowerCase().match(/[a-z]+/g) || [];
  let best = null;
  let bestScore = 0;
  for (const [id, words] of Object.entries(KEYWORDS)) {
    const score = words.filter((w) =>
      tokens.some((t) => t === w || (w.length > 3 && t.startsWith(w)))
    ).length;
    if (score > bestScore) {
      best = id;
      bestScore = score;
    }
  }
  return best;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([botMsg(WELCOME)]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const ask = (text, id) => {
    if (typing || !text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setTyping(true);
    setTimeout(() => {
      const answer = ANSWERS[id ?? findAnswerId(text)] || FALLBACK;
      setMessages((m) => [...m, botMsg(answer.text, answer.links)]);
      setTyping(false);
    }, 500);
  };

  const submit = (e) => {
    e.preventDefault();
    ask(input);
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="plbot-panel" role="dialog" aria-label="Planning Labs assistant">
          <div className="plbot-head">
            <div className="plbot-avatar"><i className="bi bi-stars" /></div>
            <div>
              <strong>Planning Labs</strong>
              <span>Assistant</span>
            </div>
            <button className="plbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <i className="bi bi-x-lg" />
            </button>
          </div>

          <div className="plbot-body">
            {messages.map((m, i) => (
              <div key={i} className={`plbot-msg plbot-${m.from}`}>
                <p>{m.text}</p>
                {m.links?.length > 0 && (
                  <div className="plbot-links">
                    {m.links.map((l) => (
                      <Link key={l.to} to={l.to} className="plbot-link" onClick={() => setOpen(false)}>
                        {l.label} <i className="bi bi-arrow-right" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="plbot-msg plbot-bot plbot-typing"><span /><span /><span /></div>
            )}

            {!typing && (
              <div className="plbot-chips">
                {MENU.map((c) => (
                  <button key={c.id} onClick={() => ask(c.label, c.id)}>{c.label}</button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="plbot-form" onSubmit={submit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your question"
            />
            <button type="submit" aria-label="Send"><i className="bi bi-send-fill" /></button>
          </form>
        </div>
      )}

      <button className="plbot-fab" onClick={() => setOpen((o) => !o)} aria-label="Open chat">
        <i className={`bi ${open ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} />
      </button>
    </>
  );
}