import { useEffect, useRef, useState } from 'react';
import { quickQuestions } from './botKnowledge.js';
import { botReply } from './botReply.js';

const Assistant = ({ messages, setMessages }) => {
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages]);

  const ask = (text) => {
    const question = text.trim();
    if (!question) return;
    setMessages([
      ...messages,
      { role: 'user', content: question },
      { role: 'bot', content: botReply(question) }
    ]);
    setDraft('');
  };

  const send = (event) => {
    event.preventDefault();
    ask(draft);
  };

  return (
    <div className="care-chat">
      <div className="care-messages" aria-live="polite">
        <p className="care-bubble">Hello! Choose a topic or type your question.</p>
        {messages.map((message, index) => (
          <p className={`care-bubble ${message.role === 'user' ? 'mine' : ''}`} key={index}>
            {message.content}
          </p>
        ))}
        <span ref={endRef} />
      </div>
      <div className="care-chips">
        {quickQuestions.map((question) => (
          <button type="button" key={question} onClick={() => ask(question)}>{question}</button>
        ))}
      </div>
      <form className="care-form" onSubmit={send}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={300}
          placeholder="Type your question"
          aria-label="Your question"
        />
        <button type="submit" disabled={!draft.trim()}>Send</button>
      </form>
      <small className="care-note">Automatic replies. For anything else, chat with our team.</small>
    </div>
  );
};

export default Assistant;
