import { useState, useEffect, useRef, useCallback } from 'react';

const GOOD_EMOJIS = ['💕', '❤️', '🐼', '🐻', '💝', '🥰', '💌'];
const BAD_EMOJIS = ['💔', '👻', '🦠'];
const ALL_EMOJIS = [...GOOD_EMOJIS, ...BAD_EMOJIS];
const GAME_DURATION = 30;
const GRID_SIZE = 9;

const styles = {
  container: {
    width: '100%',
    maxWidth: '500px',
    margin: '0 auto',
    padding: '2rem 1rem',
    fontFamily: "var(--font-body, 'Quicksand', sans-serif)",
    color: 'var(--text-dark, #4a3347)',
  },
  title: {
    fontFamily: "var(--font-heading, 'Dancing Script', cursive)",
    fontSize: 'clamp(2rem, 5vw, 2.8rem)',
    textAlign: 'center',
    color: 'var(--rose, #e91e63)',
    marginBottom: '1.5rem',
  },
  statsBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    padding: '0.6rem 1rem',
    background: 'var(--cream, #fff8f0)',
    borderRadius: '16px',
    boxShadow: '0 2px 8px rgba(244,143,177,0.15)',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  statItem: {
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  hearts: {
    fontSize: '1.4rem',
    letterSpacing: '2px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 'clamp(10px, 3vw, 18px)',
    padding: 'clamp(12px, 3vw, 20px)',
    background: 'linear-gradient(145deg, var(--pink-light, #fce4ec), var(--lavender, #e8d5f5))',
    borderRadius: '24px',
    boxShadow: '0 8px 32px rgba(233,30,99,0.12)',
  },
  hole: {
    position: 'relative',
    width: '100%',
    paddingBottom: '100%',
    borderRadius: '50%',
    background: 'radial-gradient(ellipse at 50% 60%, #d4a0b0 0%, #c48b9f 60%, #b07a8e 100%)',
    boxShadow: 'inset 0 8px 16px rgba(74,51,71,0.35), inset 0 2px 4px rgba(74,51,71,0.2), 0 2px 4px rgba(0,0,0,0.05)',
    overflow: 'hidden',
    cursor: 'pointer',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
  },
  holeInner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
  },
  emoji: {
    fontSize: 'clamp(2rem, 8vw, 3.2rem)',
    lineHeight: 1,
    transition: 'transform 0.15s ease-out',
    pointerEvents: 'none',
  },
  sparkle: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
    fontSize: 'clamp(1rem, 3vw, 1.5rem)',
  },
  overlay: {
    textAlign: 'center',
    padding: '2.5rem 1.5rem',
    background: 'linear-gradient(145deg, var(--cream, #fff8f0), var(--pink-light, #fce4ec))',
    borderRadius: '24px',
    boxShadow: '0 8px 32px rgba(233,30,99,0.15)',
  },
  overlayTitle: {
    fontFamily: "var(--font-heading, 'Dancing Script', cursive)",
    fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
    color: 'var(--rose, #e91e63)',
    marginBottom: '0.8rem',
  },
  overlayText: {
    fontSize: '1.15rem',
    marginBottom: '1.5rem',
    color: 'var(--text-dark, #4a3347)',
  },
  score: {
    fontSize: '1.4rem',
    fontWeight: '700',
    margin: '0.5rem 0 1.5rem',
    color: 'var(--rose, #e91e63)',
  },
  button: {
    padding: '0.8rem 2.2rem',
    fontSize: '1.15rem',
    fontWeight: '700',
    fontFamily: "var(--font-body, 'Quicksand', sans-serif)",
    color: '#fff',
    background: 'linear-gradient(135deg, var(--pink-dark, #f48fb1), var(--rose, #e91e63))',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(233,30,99,0.3)',
    transition: 'transform 0.15s, box-shadow 0.15s',
  },
};

const keyframesInjected = { current: false };
function injectKeyframes() {
  if (keyframesInjected.current) return;
  keyframesInjected.current = true;
  const sheet = document.createElement('style');
  sheet.textContent = `
    @keyframes wam-pop-up {
      0% { transform: translateY(80%) scale(0); opacity: 0; }
      60% { transform: translateY(-8%) scale(1.1); opacity: 1; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
    }
    @keyframes wam-pop-down {
      0% { transform: translateY(0) scale(1); opacity: 1; }
      100% { transform: translateY(80%) scale(0); opacity: 0; }
    }
    @keyframes wam-sparkle-burst {
      0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
      50% { transform: translate(-50%, -50%) scale(1.6); opacity: 0.8; }
      100% { transform: translate(-50%, -50%) scale(2.2); opacity: 0; }
    }
    @keyframes wam-shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-4px); }
      40% { transform: translateX(4px); }
      60% { transform: translateX(-3px); }
      80% { transform: translateX(3px); }
    }
    .wam-btn:hover { transform: scale(1.05); box-shadow: 0 6px 20px rgba(233,30,99,0.4); }
    .wam-btn:active { transform: scale(0.97); }
  `;
  document.head.appendChild(sheet);
}

export default function WhackAMole() {
  const [gameState, setGameState] = useState('start'); // start | playing | won | lost
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [holes, setHoles] = useState(Array(GRID_SIZE).fill(null));
  const [sparkles, setSparkles] = useState(Array(GRID_SIZE).fill(null));
  const [hiding, setHiding] = useState(Array(GRID_SIZE).fill(false));
  const [shaking, setShaking] = useState(false);

  const timerRef = useRef(null);
  const spawnRef = useRef(null);
  const heartsRef = useRef(hearts);
  const timeRef = useRef(timeLeft);
  const holesRef = useRef(holes);

  useEffect(() => { injectKeyframes(); }, []);
  useEffect(() => { heartsRef.current = hearts; }, [hearts]);
  useEffect(() => { timeRef.current = timeLeft; }, [timeLeft]);
  useEffect(() => { holesRef.current = holes; }, [holes]);

  const clearAllTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (spawnRef.current) clearTimeout(spawnRef.current);
    timerRef.current = null;
    spawnRef.current = null;
  }, []);

  const endGame = useCallback((won) => {
    clearAllTimers();
    setGameState(won ? 'won' : 'lost');
    setHoles(Array(GRID_SIZE).fill(null));
    setHiding(Array(GRID_SIZE).fill(false));
  }, [clearAllTimers]);

  const spawnEmoji = useCallback(() => {
    if (heartsRef.current <= 0) return;

    const elapsed = GAME_DURATION - timeRef.current;
    const speedFactor = Math.max(0.4, 1 - elapsed / GAME_DURATION * 0.6);
    const showTime = (1000 + Math.random() * 500) * speedFactor;
    const nextSpawn = (800 + Math.random() * 600) * speedFactor;

    const emptyHoles = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      if (!holesRef.current[i]) emptyHoles.push(i);
    }
    if (emptyHoles.length === 0) {
      spawnRef.current = setTimeout(spawnEmoji, 300);
      return;
    }

    const holeIdx = emptyHoles[Math.floor(Math.random() * emptyHoles.length)];
    const isBad = Math.random() < 0.25;
    const emojiList = isBad ? BAD_EMOJIS : GOOD_EMOJIS;
    const emoji = emojiList[Math.floor(Math.random() * emojiList.length)];

    setHoles((prev) => {
      const next = [...prev];
      next[holeIdx] = emoji;
      return next;
    });
    setHiding((prev) => {
      const next = [...prev];
      next[holeIdx] = false;
      return next;
    });

    setTimeout(() => {
      setHiding((prev) => {
        const next = [...prev];
        next[holeIdx] = true;
        return next;
      });
      setTimeout(() => {
        setHoles((prev) => {
          const next = [...prev];
          if (next[holeIdx] === emoji) next[holeIdx] = null;
          return next;
        });
        setHiding((prev) => {
          const next = [...prev];
          next[holeIdx] = false;
          return next;
        });
      }, 200);
    }, showTime);

    spawnRef.current = setTimeout(spawnEmoji, nextSpawn);
  }, []);

  const startGame = useCallback(() => {
    clearAllTimers();
    setScore(0);
    setHearts(3);
    setTimeLeft(GAME_DURATION);
    setHoles(Array(GRID_SIZE).fill(null));
    setHiding(Array(GRID_SIZE).fill(false));
    setSparkles(Array(GRID_SIZE).fill(null));
    setGameState('playing');

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setTimeout(() => {
            if (heartsRef.current > 0) endGame(true);
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    setTimeout(spawnEmoji, 500);
  }, [clearAllTimers, endGame, spawnEmoji]);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const handleTap = (index) => {
    if (gameState !== 'playing') return;
    const emoji = holes[index];
    if (!emoji) return;

    const isGood = GOOD_EMOJIS.includes(emoji);

    // Show sparkle
    setSparkles((prev) => {
      const next = [...prev];
      next[index] = isGood ? '✨' : '💥';
      return next;
    });
    setTimeout(() => {
      setSparkles((prev) => {
        const next = [...prev];
        next[index] = null;
        return next;
      });
    }, 400);

    // Clear the emoji
    setHoles((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
    setHiding((prev) => {
      const next = [...prev];
      next[index] = false;
      return next;
    });

    if (isGood) {
      setScore((s) => s + 1);
    } else {
      setShaking(true);
      setTimeout(() => setShaking(false), 400);
      setHearts((h) => {
        const newH = h - 1;
        if (newH <= 0) {
          setTimeout(() => endGame(false), 200);
        }
        return newH;
      });
    }
  };

  const renderHearts = () => {
    const filled = Math.max(0, hearts);
    return (
      <span style={styles.hearts}>
        {'❤️'.repeat(filled)}{'🤍'.repeat(3 - filled)}
      </span>
    );
  };

  // Start screen
  if (gameState === 'start') {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Catch the Love! 💕</h2>
        <div style={styles.overlay}>
          <div style={styles.overlayTitle}>Ready to catch some love?</div>
          <p style={{ ...styles.overlayText, marginTop: '0.5rem' }}>
            Tap the cute emojis to score points!<br />
            Avoid the bad ones or you'll lose a heart 💔
          </p>
          <button
            className="wam-btn"
            style={styles.button}
            onClick={startGame}
          >
            Start 💕
          </button>
        </div>
      </div>
    );
  }

  // Game over screen
  if (gameState === 'lost') {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Catch the Love! 💕</h2>
        <div style={styles.overlay}>
          <div style={styles.overlayTitle}>Oh no! 💔</div>
          <p style={styles.overlayText}>You ran out of hearts!</p>
          <div style={styles.score}>Score: {score}</div>
          <button
            className="wam-btn"
            style={styles.button}
            onClick={startGame}
          >
            Try Again 💪
          </button>
        </div>
      </div>
    );
  }

  // Win screen
  if (gameState === 'won') {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Catch the Love! 💕</h2>
        <div style={styles.overlay}>
          <div style={styles.overlayTitle}>Amazing! 🎉</div>
          <p style={styles.overlayText}>You survived the love storm!</p>
          <div style={styles.score}>Final Score: {score}</div>
          <button
            className="wam-btn"
            style={styles.button}
            onClick={startGame}
          >
            Play Again 💕
          </button>
        </div>
      </div>
    );
  }

  // Playing
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Catch the Love! 💕</h2>
      <div
        style={{
          ...styles.statsBar,
          animation: shaking ? 'wam-shake 0.4s ease' : undefined,
        }}
      >
        <span style={styles.statItem}>⏱️ {timeLeft}s</span>
        <span style={styles.statItem}>⭐ {score}</span>
        {renderHearts()}
      </div>
      <div style={styles.grid}>
        {holes.map((emoji, i) => (
          <div
            key={i}
            style={styles.hole}
            onClick={() => handleTap(i)}
          >
            <div style={styles.holeInner}>
              {emoji && (
                <span
                  style={{
                    ...styles.emoji,
                    animation: hiding[i]
                      ? 'wam-pop-down 0.2s ease-in forwards'
                      : 'wam-pop-up 0.3s ease-out forwards',
                  }}
                >
                  {emoji}
                </span>
              )}
              {sparkles[i] && (
                <span
                  style={{
                    ...styles.sparkle,
                    animation: 'wam-sparkle-burst 0.4s ease-out forwards',
                  }}
                >
                  {sparkles[i]}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
