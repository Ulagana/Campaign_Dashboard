import React, { useState } from 'react';

const TrainAIModal = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { role: 'system', text: "Hello! I'm your AI assistant. How would you like me to handle your campaign leads?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setInput('');
    
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'system', text: 'I have updated your AI behavior based on those instructions.' }]);
    }, 1000);
  };

  return (
    <div className="overlay" style={{ animation: 'fadeIn 0.2s' }}>
      <div className="modal" style={{ width: '600px', display: 'flex', flexDirection: 'column', height: '80vh', maxHeight: '700px' }}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>
              Train AI Assistant
            </h3>
            <div className="modal-subtitle">Give instructions to personalize your AI's auto-responses.</div>
          </div>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: 'var(--bg-f8fafc)' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', gap: '16px', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: msg.role === 'system' ? 'var(--primary-color)' : '#cbd5e0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0 }}>
                {msg.role === 'system' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><path d="M12 11v-4a2 2 0 0 0-4 0v4"></path></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                )}
              </div>
              <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: msg.role === 'system' ? 'white' : 'var(--primary-color)', color: msg.role === 'system' ? 'var(--text-dark)' : 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', maxWidth: '80%', fontSize: '0.95rem', lineHeight: 1.5 }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-white)' }}>
          <div style={{ position: 'relative', display: 'flex', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--bg-f8fafc)', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
            <textarea 
              placeholder="E.g. Always respond enthusiastically and offer a meeting link..."
              style={{ flex: 1, border: 'none', padding: '16px', outline: 'none', resize: 'none', minHeight: '60px', backgroundColor: 'transparent', fontFamily: 'inherit', fontSize: '0.95rem' }}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <div style={{ padding: '12px', display: 'flex', alignItems: 'flex-end' }}>
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                style={{ background: input.trim() ? 'var(--primary-color)' : '#e2e8f0', color: 'white', border: 'none', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() ? 'pointer' : 'not-allowed', transition: 'background 0.2s' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.75rem', color: 'var(--text-gray)' }}>
            AI Assistant can make mistakes. Consider verifying important behaviors.
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainAIModal;
