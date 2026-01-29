import React, { useState, useEffect } from 'react';

export default function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: "Domain Expansion: Infinite Finance. The Six Eyes are open.", isBot: true }
  ]);

  // 1. Initial Load: Retrieve History from Python Database
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/history");
        const data = await response.json();

        if (data.length > 0) {
          // Format DB rows into the message list
          const formattedHistory = data.flatMap(item => [
            { text: item.message, isBot: false },
            { text: item.reply, isBot: true, details: item.details ? JSON.parse(item.details) : null }
          ]).reverse();

          setMessages(prev => [...prev, ...formattedHistory]);
        }
      } catch (err) {
        console.error("Could not reach the domain's memory (Backend offline).");
      }
    };
    fetchHistory();

    // 2. Initialize Anime.js Animations (Stars & Window Zoom)
    if (window.anime) {
      const bg = document.getElementById('void-bg');
      if (bg && bg.querySelectorAll('.star').length === 0) {
        for (let i = 0; i < 150; i++) {
          const star = document.createElement('div');
          star.className = 'star';
          star.style.width = star.style.height = Math.random() * 2.5 + 'px';
          star.style.left = Math.random() * 100 + 'vw';
          star.style.top = Math.random() * 100 + 'vh';
          bg.appendChild(star);
        }
      }

      window.anime({
        targets: '.star',
        scale: [0, 1.5],
        opacity: [0, 1, 0],
        easing: 'linear',
        duration: () => 1500 + Math.random() * 3000,
        delay: window.anime.stagger(10),
        loop: true
      });

      window.anime({
        targets: '.gojo-ui',
        scale: [0.5, 1],
        opacity: [0, 1],
        rotate: '1turn',
        duration: 2000,
        easing: 'easeOutElastic(1, .5)'
      });
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, isBot: false };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    const currentInput = input;
    setInput('');

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentInput })
      });
      const data = await response.json();

      const botReply = {
        text: data.reply,
        isBot: true,
        details: data.details ? JSON.parse(data.details) : null
      };
      setMessages([...updatedMessages, botReply]);

      if (window.anime) {
        window.anime({
          targets: '.message-bubble:last-child',
          translateX: [-30, 0],
          opacity: [0, 1],
          duration: 800,
          easing: 'easeOutExpo'
        });
      }
    } catch (error) {
      setMessages([...updatedMessages, { text: "Error: Domain Collapse. Ensure Python backend is running.", isBot: true }]);
    }
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>

      {/* Background Layer */}
      <div id="void-bg" style={{ position: 'absolute', inset: 0, zIndex: 0 }} />

      {/* The UI You Liked */}
      <div className="gojo-ui" style={{
        zIndex: 10,
        width: '400px',
        height: '600px',
        background: 'rgba(5, 5, 10, 0.8)',
        backdropFilter: 'blur(20px)',
        borderRadius: '30px',
        border: '2px solid #a855f7',
        boxShadow: '0 0 50px rgba(168, 85, 247, 0.5)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>

        <div className="gojo-header" style={{
          padding: '25px',
          background: 'linear-gradient(90deg, #ef4444, #3b82f6)',
          color: 'white',
          fontWeight: 'bold',
          textAlign: 'center',
          fontSize: '1.2rem',
          textShadow: '0 0 10px rgba(255,255,255,0.8)'
        }}>
          SIX EYES FIN-TECH
          <button
            onClick={async () => {
              try {
                await fetch("http://127.0.0.1:8000/clear", { method: "POST" });
                setMessages([{ text: "Void Cleansed.", isBot: true }]);
              } catch (e) {
                console.error("Failed to clear", e);
              }
            }}
            style={{
              position: 'absolute',
              right: '25px',
              top: '25px',
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.7)',
              cursor: 'pointer',
              fontSize: '12px'
            }}
            title="Clear History"
          >
            ✕
          </button>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {messages.map((m, i) => (
            <div key={i} className="message-bubble" style={{
              alignSelf: m.isBot ? 'flex-start' : 'flex-end',
              background: m.isBot ? 'rgba(255, 255, 255, 0.1)' : '#a855f7',
              color: 'white',
              padding: '12px 18px',
              borderRadius: '20px',
              fontSize: '14px',
              border: m.isBot ? '1px solid #6366f1' : 'none',
              boxShadow: m.isBot ? 'none' : '0 0 15px #a855f7'
            }}>
              {m.text}
              {m.details && (
                <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(0,0,0,0.3)', borderRadius: '10px', borderLeft: `4px solid ${m.details.change >= 0 ? '#4ade80' : '#ef4444'}` }}>
                  <div style={{ fontSize: '1.1em', fontWeight: 'bold', color: '#fff' }}>
                    {m.details.symbol} <span style={{ fontSize: '0.8em', fontWeight: 'normal', color: '#ccc' }}>{m.details.currency}</span>
                  </div>
                  <div style={{ fontSize: '1.4em', fontWeight: 'bold', color: m.details.change >= 0 ? '#4ade80' : '#ef4444' }}>
                    {m.details.price.toFixed(2)}
                  </div>
                  <div style={{ fontSize: '0.9em', color: m.details.change >= 0 ? '#4ade80' : '#ef4444' }}>
                    {m.details.change >= 0 ? '+' : ''}{m.details.change.toFixed(2)} ({m.details.pct_change.toFixed(2)}%)
                  </div>
                  <div style={{ fontSize: '0.8em', color: '#aaa', marginTop: '5px' }}>
                    H: {m.details.day_high.toFixed(2)} L: {m.details.day_low.toFixed(2)}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ padding: '20px', display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.4)' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            style={{
              flex: 1,
              padding: '12px',
              borderRadius: '15px',
              border: '1px solid #a855f7',
              background: 'transparent',
              color: 'white',
              outline: 'none'
            }}
            placeholder="Command the void..."
          />
          <button onClick={handleSend} style={{
            padding: '10px 20px',
            background: '#fff',
            color: '#000',
            border: 'none',
            borderRadius: '15px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            EXPAND
          </button>
        </div>
      </div>
    </div>
  );
}