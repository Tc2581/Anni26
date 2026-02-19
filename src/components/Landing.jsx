import React, { useEffect, useState } from 'react';

const colors = {
  pinkLight: '#fce4ec',
  pink: '#f8bbd0',
  pinkDark: '#f48fb1',
  rose: '#e91e63',
  lavender: '#e8d5f5',
  cream: '#fff8f0',
  textDark: '#4a3347',
};

const heartEmojis = ['💕', '💗', '💖', '💘', '💝', '❤️', '🩷', '🤍'];

function FallingHeart({ delay, left, duration, emoji, size }) {
  return (
    <span
      style={{
        position: 'absolute',
        top: '-5%',
        left: `${left}%`,
        fontSize: `${size}rem`,
        animation: `fall ${duration}s linear ${delay}s infinite`,
        opacity: 0.7,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {emoji}
    </span>
  );
}

function BubuAndDudu() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      gap: '0.5rem',
      margin: '2rem 0 1rem',
    }}>
      {/* Bubu - Panda GIF */}
      <img
        src="/sprites/landing-bubu.gif"
        alt="Bubu the panda"
        style={{
          width: 'clamp(100px, 25vw, 160px)',
          height: 'auto',
          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))',
          objectFit: 'contain',
        }}
      />

      {/* Heart between them */}
      <div style={{
        fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
        animation: 'pulse 1.5s ease-in-out infinite',
        marginBottom: 'clamp(2rem, 8vw, 4rem)',
        zIndex: 2,
      }}>
        💕
      </div>

      {/* Dudu - Bear GIF */}
      <img
        src="/sprites/landing-dudu.gif"
        alt="Dudu the bear"
        style={{
          width: 'clamp(100px, 25vw, 160px)',
          height: 'auto',
          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))',
          objectFit: 'contain',
        }}
      />
    </div>
  );
}

export default function Landing() {
  const [hearts] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 6,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
      size: 0.8 + Math.random() * 1.4,
    }))
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;700&family=Quicksand:wght@400;500;600&family=Patrick+Hand&display=swap');

        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.5; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }

        @keyframes floatTitle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(10px); opacity: 1; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .landing-root {
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            135deg,
            ${colors.pinkLight} 0%,
            ${colors.lavender} 35%,
            ${colors.pink} 65%,
            ${colors.cream} 100%
          );
          font-family: 'Quicksand', sans-serif;
          padding: 2rem 1rem;
          box-sizing: border-box;
        }

        .landing-content {
          position: relative;
          z-index: 2;
          text-align: center;
          animation: fadeInUp 1.2s ease-out;
        }

        .landing-title {
          font-family: 'Dancing Script', cursive;
          font-size: clamp(2.2rem, 7vw, 4.5rem);
          font-weight: 700;
          color: ${colors.rose};
          margin: 0;
          line-height: 1.2;
          animation: floatTitle 3s ease-in-out infinite;
          text-shadow: 0 2px 10px rgba(233, 30, 99, 0.15);
        }

        .landing-subtitle {
          font-family: 'Quicksand', sans-serif;
          font-size: clamp(1rem, 3vw, 1.5rem);
          font-weight: 600;
          color: ${colors.textDark};
          margin: 0.8rem 0 0;
          letter-spacing: 0.04em;
          opacity: 0.85;
        }

        .landing-names {
          font-family: 'Dancing Script', cursive;
          font-size: clamp(1rem, 2.5vw, 1.3rem);
          color: ${colors.pinkDark};
          margin-top: 1.5rem;
          font-weight: 600;
        }

        .scroll-hint {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.3rem;
          animation: bounceDown 2s ease-in-out infinite;
          color: ${colors.textDark};
          opacity: 0.7;
          cursor: pointer;
        }

        .scroll-hint span {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .scroll-arrow {
          font-size: 1.5rem;
          line-height: 1;
        }

        @media (max-width: 480px) {
          .landing-root {
            padding: 1.5rem 0.8rem;
          }
        }
      `}</style>

      <section className="landing-root">
        {hearts.map((h) => (
          <FallingHeart key={h.id} {...h} />
        ))}

        <div className="landing-content">
          <h1 className="landing-title">Happy Anniversary Mimi</h1>
          <p className="landing-subtitle">2 Years of Love 💕</p>

          <BubuAndDudu />

          <p className="landing-names">🐼 Bubu & Dudu 🐻</p>
        </div>

        <div className="scroll-hint">
          <span>scroll down</span>
          <div className="scroll-arrow">⌄</div>
        </div>
      </section>
    </>
  );
}
