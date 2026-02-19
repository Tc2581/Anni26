import React, { useState, useEffect, useRef } from 'react';

export default function MakeAWish() {
  const [wish, setWish] = useState('');
  const [phase, setPhase] = useState('input'); // 'input' | 'sending' | 'sent'
  const [floatingWish, setFloatingWish] = useState('');
  const [stars, setStars] = useState([]);
  const [twinkleStars, setTwinkleStars] = useState([]);
  const [shootingStar, setShootingStar] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const bg = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 70,
      size: 1 + Math.random() * 2.5,
      delay: Math.random() * 4,
      duration: 2 + Math.random() * 3,
    }));
    setTwinkleStars(bg);
  }, []);

  const submitWish = () => {
    const trimmed = wish.trim();
    if (!trimmed || phase !== 'input') return;

    setFloatingWish(trimmed);
    setPhase('sending');
    setWish('');

    // Burst stars
    const burst = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: 40 + Math.random() * 20,
      y: 20 + Math.random() * 30,
      size: 6 + Math.random() * 12,
      delay: Math.random() * 0.8,
    }));
    setStars(burst);
    setShootingStar(true);

    setTimeout(() => {
      setPhase('sent');
      setShootingStar(false);
    }, 3000);

    setTimeout(() => {
      setStars([]);
    }, 3500);
  };

  const reset = () => {
    setPhase('input');
    setFloatingWish('');
    setShootingStar(false);
    setStars([]);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') submitWish();
  };

  return (
    <section style={styles.section}>
      <style>{keyframes}</style>

      {/* Twinkling star background */}
      <div style={styles.starField}>
        {twinkleStars.map((s) => (
          <div
            key={s.id}
            style={{
              ...styles.bgStar,
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Shooting star */}
      {shootingStar && <div style={styles.shootingStar} />}

      {/* Burst stars */}
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            ...styles.burstStar,
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: `${s.size}px`,
            animationDelay: `${s.delay}s`,
          }}
        >
          ✦
        </div>
      ))}

      {/* Title */}
      <h2 style={styles.title}>Make a Wish 🌟</h2>

      {/* Floating wish text */}
      {phase === 'sending' && (
        <div style={styles.floatingWish}>{floatingWish}</div>
      )}

      {/* Input phase */}
      {phase === 'input' && (
        <div style={styles.inputArea}>
          <p style={styles.prompt}>Close your eyes, think of something beautiful…</p>
          <div style={styles.inputWrapper}>
            <input
              ref={inputRef}
              type="text"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your wish here…"
              style={styles.input}
              maxLength={200}
            />
          </div>
          <button
            style={{
              ...styles.submitButton,
              opacity: wish.trim() ? 1 : 0.5,
              cursor: wish.trim() ? 'pointer' : 'default',
            }}
            onClick={submitWish}
            disabled={!wish.trim()}
          >
            Send My Wish to the Stars ✨
          </button>
        </div>
      )}

      {/* Sent phase */}
      {phase === 'sent' && (
        <div style={styles.sentArea}>
          <p style={styles.sentText}>Your wish has been sent to the universe! 🌌✨</p>
          <p style={styles.loveMessage}>And I'll do everything to make it come true 💕<br />— Your Love</p>
          <button style={styles.againButton} onClick={reset}>
            Make Another Wish 🌠
          </button>
        </div>
      )}

      {/* Cloud silhouettes */}
      <div style={styles.cloudsContainer}>
        <div style={{ ...styles.cloud, ...styles.cloud1 }} />
        <div style={{ ...styles.cloud, ...styles.cloud2 }} />
        <div style={{ ...styles.cloud, ...styles.cloud3 }} />
      </div>
    </section>
  );
}

const keyframes = `
  @keyframes twinkle {
    0%, 100% { opacity: 0.2; transform: scale(0.8); }
    50% { opacity: 1; transform: scale(1.2); }
  }
  @keyframes floatUp {
    0% { opacity: 1; transform: translateY(0) scale(1); }
    60% { opacity: 0.8; transform: translateY(-180px) scale(0.8); }
    100% { opacity: 0; transform: translateY(-320px) scale(0.4); }
  }
  @keyframes shootAcross {
    0% { transform: translate(-10vw, 30vh) rotate(-35deg); opacity: 0; }
    10% { opacity: 1; }
    70% { opacity: 1; }
    100% { transform: translate(110vw, -20vh) rotate(-35deg); opacity: 0; }
  }
  @keyframes starBurst {
    0% { opacity: 0; transform: scale(0); }
    40% { opacity: 1; transform: scale(1.5); }
    100% { opacity: 0; transform: scale(0.5) translateY(-40px); }
  }
  @keyframes fadeInUp {
    0% { opacity: 0; transform: translateY(20px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  @keyframes cloudDrift {
    0% { transform: translateX(0); }
    50% { transform: translateX(15px); }
    100% { transform: translateX(0); }
  }
  @keyframes shimmerBorder {
    0% { border-color: rgba(255,215,0,0.4); box-shadow: 0 0 10px rgba(255,215,0,0.15); }
    50% { border-color: rgba(255,215,0,0.8); box-shadow: 0 0 25px rgba(255,215,0,0.3); }
    100% { border-color: rgba(255,215,0,0.4); box-shadow: 0 0 10px rgba(255,215,0,0.15); }
  }
  @keyframes pulseGlow {
    0%, 100% { box-shadow: 0 4px 20px rgba(206,147,216,0.4); }
    50% { box-shadow: 0 4px 30px rgba(206,147,216,0.7), 0 0 40px rgba(255,215,0,0.2); }
  }
`;

const styles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, #0d0b2e 0%, #1a1445 30%, #2d1b69 60%, #4a2c6e 85%, #6b3fa0 100%)',
    overflow: 'hidden',
    padding: '60px 20px 120px',
  },
  starField: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
  },
  bgStar: {
    position: 'absolute',
    borderRadius: '50%',
    background: '#fff',
    animation: 'twinkle 3s ease-in-out infinite',
  },
  shootingStar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100px',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #fff, #ffd54f, transparent)',
    borderRadius: '2px',
    animation: 'shootAcross 1.8s ease-in-out forwards',
    zIndex: 10,
    boxShadow: '0 0 8px 2px rgba(255,213,79,0.5)',
  },
  burstStar: {
    position: 'absolute',
    color: '#ffd54f',
    animation: 'starBurst 1.5s ease-out forwards',
    pointerEvents: 'none',
    zIndex: 10,
    textShadow: '0 0 8px rgba(255,213,79,0.8)',
  },
  title: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    color: '#f3e5f5',
    marginBottom: '12px',
    textAlign: 'center',
    zIndex: 2,
    textShadow: '0 0 20px rgba(206,147,216,0.5)',
  },
  prompt: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1.05rem',
    color: 'rgba(243,229,245,0.7)',
    marginBottom: '28px',
    textAlign: 'center',
  },
  inputArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 2,
    width: '100%',
    maxWidth: '500px',
    animation: 'fadeInUp 0.8s ease-out',
  },
  inputWrapper: {
    width: '100%',
    borderRadius: '16px',
    padding: '3px',
    background: 'linear-gradient(135deg, rgba(255,215,0,0.5), rgba(206,147,216,0.5), rgba(255,215,0,0.5))',
    animation: 'shimmerBorder 3s ease-in-out infinite',
    marginBottom: '24px',
  },
  input: {
    width: '100%',
    padding: '18px 24px',
    fontSize: '1.1rem',
    fontFamily: "'Patrick Hand', cursive",
    color: '#f3e5f5',
    background: 'rgba(13,11,46,0.8)',
    border: 'none',
    borderRadius: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    letterSpacing: '0.3px',
  },
  submitButton: {
    padding: '16px 36px',
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1.05rem',
    fontWeight: '700',
    color: '#1a1445',
    background: 'linear-gradient(135deg, #ffd54f 0%, #ffe082 40%, #ffd54f 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(255,213,79,0.35)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    animation: 'pulseGlow 3s ease-in-out infinite',
    zIndex: 2,
  },
  floatingWish: {
    position: 'absolute',
    top: '45%',
    left: '50%',
    transform: 'translateX(-50%)',
    fontFamily: "'Patrick Hand', cursive",
    fontSize: 'clamp(1.2rem, 3.5vw, 1.7rem)',
    color: '#ffd54f',
    textAlign: 'center',
    animation: 'floatUp 2.8s ease-in forwards',
    zIndex: 10,
    textShadow: '0 0 15px rgba(255,213,79,0.6)',
    maxWidth: '80%',
    wordBreak: 'break-word',
  },
  sentArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 2,
    textAlign: 'center',
    animation: 'fadeInUp 1s ease-out',
  },
  sentText: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
    color: '#f3e5f5',
    marginBottom: '20px',
    textShadow: '0 0 10px rgba(206,147,216,0.4)',
  },
  loveMessage: {
    fontFamily: "'Patrick Hand', cursive",
    fontSize: 'clamp(1.2rem, 3.5vw, 1.6rem)',
    color: '#f8bbd0',
    lineHeight: 1.6,
    marginBottom: '30px',
  },
  againButton: {
    padding: '14px 30px',
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1rem',
    fontWeight: '700',
    color: '#1a1445',
    background: 'linear-gradient(135deg, #ce93d8 0%, #f8bbd0 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 18px rgba(206,147,216,0.4)',
    transition: 'transform 0.2s',
  },
  cloudsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100px',
    pointerEvents: 'none',
    zIndex: 1,
  },
  cloud: {
    position: 'absolute',
    bottom: '-10px',
    borderRadius: '50%',
    background: 'rgba(107,63,160,0.35)',
    filter: 'blur(20px)',
  },
  cloud1: {
    width: '300px',
    height: '80px',
    left: '-30px',
    animation: 'cloudDrift 8s ease-in-out infinite',
  },
  cloud2: {
    width: '250px',
    height: '70px',
    left: '40%',
    bottom: '-20px',
    animation: 'cloudDrift 10s ease-in-out infinite',
    animationDelay: '2s',
  },
  cloud3: {
    width: '280px',
    height: '75px',
    right: '-20px',
    left: 'auto',
    animation: 'cloudDrift 9s ease-in-out infinite',
    animationDelay: '4s',
  },
};
