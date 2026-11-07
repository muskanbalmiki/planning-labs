// import { useEffect, useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { WELCOME, MENU, ANSWERS, KEYWORDS, FALLBACK } from '../data/chatbot';

// const botMsg = (text, links = []) => ({ from: 'bot', text, links });

// // Picks the answer whose keywords appear most in what the visitor typed.
// function findAnswerId(input) {
//   const tokens = input.toLowerCase().match(/[a-z]+/g) || [];
//   let best = null;
//   let bestScore = 0;
//   for (const [id, words] of Object.entries(KEYWORDS)) {
//     const score = words.filter((w) =>
//       tokens.some((t) => t === w || (w.length > 3 && t.startsWith(w)))
//     ).length;
//     if (score > bestScore) {
//       best = id;
//       bestScore = score;
//     }
//   }
//   return best;
// }

// export default function ChatBot() {
//   const [open, setOpen] = useState(false);
//   const [typing, setTyping] = useState(false);
//   const [input, setInput] = useState('');
//   const [messages, setMessages] = useState([botMsg(WELCOME)]);
//   const endRef = useRef(null);

//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages, typing, open]);

//   const ask = (text, id) => {
//     if (typing || !text.trim()) return;
//     setMessages((m) => [...m, { from: 'user', text }]);
//     setTyping(true);
//     setTimeout(() => {
//       const answer = ANSWERS[id ?? findAnswerId(text)] || FALLBACK;
//       setMessages((m) => [...m, botMsg(answer.text, answer.links)]);
//       setTyping(false);
//     }, 500);
//   };

//   const submit = (e) => {
//     e.preventDefault();
//     ask(input);
//     setInput('');
//   };

//   return (
//     <>
//       {open && (
//         <div className="plbot-panel" role="dialog" aria-label="Planning Labs assistant">
//           <div className="plbot-head">
//             <div className="plbot-avatar"><i className="bi bi-stars" /></div>
//             <div>
//               <strong>Planning Labs</strong>
//               <span>Assistant</span>
//             </div>
//             <button className="plbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
//               <i className="bi bi-x-lg" />
//             </button>
//           </div>

//           <div className="plbot-body">
//             {messages.map((m, i) => (
//               <div key={i} className={`plbot-msg plbot-${m.from}`}>
//                 <p>{m.text}</p>
//                 {m.links?.length > 0 && (
//                   <div className="plbot-links">
//                     {m.links.map((l) => (
//                       <Link key={l.to} to={l.to} className="plbot-link" onClick={() => setOpen(false)}>
//                         {l.label} <i className="bi bi-arrow-right" />
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             ))}

//             {typing && (
//               <div className="plbot-msg plbot-bot plbot-typing"><span /><span /><span /></div>
//             )}

//             {!typing && (
//               <div className="plbot-chips">
//                 {MENU.map((c) => (
//                   <button key={c.id} onClick={() => ask(c.label, c.id)}>{c.label}</button>
//                 ))}
//               </div>
//             )}
//             <div ref={endRef} />
//           </div>

//           <form className="plbot-form" onSubmit={submit}>
//             <input
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Type your question..."
//               aria-label="Type your question"
//             />
//             <button type="submit" aria-label="Send"><i className="bi bi-send-fill" /></button>
//           </form>
//         </div>
//       )}

//       <button className="plbot-fab" onClick={() => setOpen((o) => !o)} aria-label="Open chat">
//         <i className={`bi ${open ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} />
//       </button>
//     </>
//   );
// }

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  WELCOME, MENU, ANSWERS, KEYWORDS, FALLBACK, ENQUIRY, ENQUIRY_URL,
} from '../data/chatbot';

const botMsg = (text, links = [], cards = []) => ({ from: 'bot', text, links, cards });

// exact, plural, or longer-word prefix
const hit = (t, w) => t === w || t === w + 's' || (w.length > 3 && t.startsWith(w));

function findAnswerId(input) {
  const tokens = input.toLowerCase().match(/[a-z0-9]+/g) || [];
  let best = null;
  let bestScore = 0;
  for (const [id, words] of Object.entries(KEYWORDS)) {
    const score = words.filter((w) => tokens.some((t) => hit(t, w))).length;
    if (score > bestScore) {
      best = id;
      bestScore = score;
    }
  }
  return best;
}

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v) => v.replace(/\D/g, '').length >= 8;

function validate(key, value) {
  if (key === 'message' && value.length < 5) return 'Could you tell me a bit more about the project?';
  if ((key === 'name' || key === 'company') && value.length < 2) return 'Could you type that again?';
  if (key === 'contact' && !isEmail(value) && !isPhone(value)) {
    return "That doesn't look like a valid email or phone number. Could you check it?";
  }
  return null;
}

const confirmChips = [{ label: ENQUIRY.sendLabel }, { label: ENQUIRY.cancelLabel }];

const flowChips = (step) => [
  ...(step.options || []).map((o) => ({ label: o })),
  { label: ENQUIRY.cancelLabel },
];

const summary = (d) =>
  `Here's what I have:\n\nArea: ${d.service}\nProject: ${d.message}\nName: ${d.name}\nCompany: ${d.company}\nContact: ${d.contact}\n\nShall I send this to our team?`;

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([botMsg(WELCOME)]);
  const [chips, setChips] = useState(MENU);
  const [flow, setFlow] = useState(null); // { step, data, confirm }
  const endRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  // Bot reply with a short typing delay. Never navigates on its own.
  const reply = (msg, nextChips = MENU) => {
    setTyping(true);
    later(() => {
      setMessages((m) => [...m, msg]);
      setChips(nextChips);
      setTyping(false);
    }, 500);
  };

  // ---------- Enquiry flow ----------
  const startEnquiry = (service) => {
    // If the area is already known (from a service), skip that question.
    const startAt = service ? 1 : 0;
    const first = ENQUIRY.steps[startAt];
    setFlow({ step: startAt, data: service ? { service } : {}, confirm: false });
    reply(botMsg(`${ENQUIRY.intro}\n\n${first.ask}`), flowChips(first));
  };

  const cancelEnquiry = () => {
    setFlow(null);
    reply(botMsg(ENQUIRY.cancelled), MENU);
  };

  const sendEnquiry = async (data) => {
    const viaEmail = isEmail(data.contact);
    const payload = {
      name: data.name,
      company: data.company,
      email: viaEmail ? data.contact : '',
      phone: viaEmail ? '' : data.contact,
      service: data.service,
      message: data.message,
      source: 'chatbot',
    };
    setTyping(true);
    try {
      const res = await fetch(ENQUIRY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      // Only confirm after the server says it saved it.
      setFlow(null);
      setMessages((m) => [...m, botMsg(ENQUIRY.success)]);
      setChips(MENU);
    } catch {
      setMessages((m) => [...m, botMsg(ENQUIRY.error, [{ label: 'Contact page', to: '/contact' }])]);
      setChips(confirmChips); // lets them retry
    }
    setTyping(false);
  };

  const handleFlowInput = (text) => {
    const value = text.trim();

    if (/^(cancel|stop|exit|never ?mind)$/i.test(value)) return cancelEnquiry();

    if (flow.confirm) {
      if (/^(yes|y|send|ok|okay|sure|confirm)\b/i.test(value)) return sendEnquiry(flow.data);
      return reply(botMsg('Tap "Send enquiry" to submit, or "Cancel" to stop.'), confirmChips);
    }

    const step = ENQUIRY.steps[flow.step];
    const err = validate(step.key, value);
    if (err) return reply(botMsg(err), flowChips(step));

    const data = { ...flow.data, [step.key]: value };
    const next = flow.step + 1;

    if (next < ENQUIRY.steps.length) {
      setFlow({ step: next, data, confirm: false });
      reply(botMsg(ENQUIRY.steps[next].ask), flowChips(ENQUIRY.steps[next]));
    } else {
      setFlow({ step: next, data, confirm: true });
      reply(botMsg(summary(data)), confirmChips);
    }
  };

  // ---------- Normal Q&A ----------
  const handleAnswer = (id) => {
    const answer = ANSWERS[id] || FALLBACK;
    if (answer.start) return startEnquiry(answer.service);
    reply(botMsg(answer.text, answer.links, answer.cards), answer.chips || MENU);
  };

  const ask = (text, id) => {
    if (typing || !text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    if (flow) return handleFlowInput(text);
    handleAnswer(id ?? findAnswerId(text));
  };

  const submit = (e) => {
    e.preventDefault();
    if (typing || !input.trim()) return;
    ask(input);
    setInput('');
  };

  return (
    <>
      {open && (
        <div className="plbot-panel" role="dialog" aria-label="Planning Labs Assistant">
          <div className="plbot-head">
            <div className="plbot-avatar"><i className="bi bi-stars" /></div>
            <div>
              <strong>Planning Labs Assistant</strong>
              <span>Online</span>
            </div>
            <button className="plbot-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <i className="bi bi-x-lg" />
            </button>
          </div>

          <div className="plbot-body" role="log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`plbot-msg plbot-${m.from}`}>
                <p style={{ whiteSpace: 'pre-line' }}>{m.text}</p>

                {m.cards?.length > 0 && (
                  <div className="plbot-cards">
                    {m.cards.map((c) => (
                      <div key={c.title} className="plbot-card">
                        {c.tag && <span className="plbot-card-tag">{c.tag}</span>}
                        <strong>{c.title}</strong>
                        {c.text && <p>{c.text}</p>}
                        {c.to && (
                          <Link to={c.to} onClick={() => setOpen(false)}>
                            View project <i className="bi bi-arrow-right" />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {m.links?.length > 0 && (
                  <div className="plbot-links">
                    {m.links.map((l) =>
                      l.href ? (
                        <a key={l.href} href={l.href} className="plbot-link" target="_blank" rel="noreferrer">
                          {l.label} <i className="bi bi-arrow-up-right" />
                        </a>
                      ) : (
                        <Link key={l.to} to={l.to} className="plbot-link" onClick={() => setOpen(false)}>
                          {l.label} <i className="bi bi-arrow-right" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="plbot-msg plbot-bot plbot-typing"><span /><span /><span /></div>
            )}

            {!typing && (
              <div className="plbot-chips">
                {chips.map((c) => (
                  <button key={c.label} onClick={() => ask(c.label, c.id)}>{c.label}</button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="plbot-form" onSubmit={submit}>
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your question"
            />
            <button type="submit" aria-label="Send"><i className="bi bi-send-fill" /></button>
          </form>
        </div>
      )}

      <button
        className="plbot-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
      >
        <i className={`bi ${open ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} />
      </button>
    </>
  );
}