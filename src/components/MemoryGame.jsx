import React, { useState, useEffect, useRef, useCallback } from 'react';

const EMOJI_PAIRS = ['🐼', '🐻', '💕', '🌙', '💌', '🥰', '🎵', '✨'];

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createDeck() {
  const cards = EMOJI_PAIRS.flatMap((emoji, i) => [
    { id: i * 2, emoji, matched: false },
    { id: i * 2 + 1, emoji, matched: false },
  ]);
  return shuffleArray(cards);
}

export default function MemoryGame() {
  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [locked, setLocked] = useState(false);
  const [celebrating, setCelebrating] = useState(new Set());
  const timeoutRef = useRef(null);

  const allMatched = cards.every((c) => c.matched);

  useEffect(() => {
    if (allMatched && cards.length > 0) {
      setWon(true);
    }
  }, [allMatched, cards]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleFlip = useCallback(
    (id) => {
      if (locked) return;
      if (flipped.includes(id)) return;
      const card = cards.find((c) => c.id === id);
      if (!card || card.matched) return;

      const next = [...flipped, id];
      setFlipped(next);

      if (next.length === 2) {
        setMoves((m) => m + 1);
        setLocked(true);
        const [firstId, secondId] = next;
        const first = cards.find((c) => c.id === firstId);
        const second = cards.find((c) => c.id === secondId);

        if (first.emoji === second.emoji) {
          setCelebrating((prev) => new Set([...prev, firstId, secondId]));
          timeoutRef.current = setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.id === firstId || c.id === secondId
                  ? { ...c, matched: true }
                  : c
              )
            );
            setFlipped([]);
            setLocked(false);
            setTimeout(() => {
              setCelebrating((prev) => {
                const s = new Set(prev);
                s.delete(firstId);
                s.delete(secondId);
                return s;
              });
            }, 600);
          }, 500);
        } else {
          timeoutRef.current = setTimeout(() => {
            setFlipped([]);
            setLocked(false);
          }, 1000);
        }
      }
    },
    [locked, flipped, cards]
  );

  const handleReset = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setCards(createDeck());
    setFlipped([]);
    setMoves(0);
    setWon(false);
    setLocked(false);
    setCelebrating(new Set());
  };

  const isFlipped = (id) => flipped.includes(id);
  const isMatched = (id) => cards.find((c) => c.id === id)?.matched;
  const isCelebrating = (id) => celebrating.has(id);

  return (
    <section style={styles.section}>
      <style>{keyframes}</style>
      <h2 style={styles.title}>Match Our Memories 🧠💕</h2>
      <div style={styles.stats}>
        <span style={styles.movesLabel}>Moves: <strong>{moves}</strong></span>
        <button style={styles.resetBtn} onClick={handleReset}>
          Play Again 🔄
        </button>
      </div>
      <div style={styles.grid}>
        {cards.map((card) => {
          const flippedUp = isFlipped(card.id) || isMatched(card.id);
          const matched = isMatched(card.id);
          const celeb = isCelebrating(card.id);
          return (
            <div
              key={card.id}
              style={styles.cardWrapper}
              onClick={() => handleFlip(card.id)}
            >
              <div
                style={{
                  ...styles.cardInner,
                  transform: flippedUp ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                <div
                  style={{
                    ...styles.cardFace,
                    ...styles.cardBack,
                    ...(celeb ? styles.celebBack : {}),
                  }}
                >
                  <span style={styles.backEmoji}>💗</span>
                </div>
                <div
                  style={{
                    ...styles.cardFace,
                    ...styles.cardFront,
                    ...(matched ? styles.matchedCard : {}),
                    ...(celeb ? styles.celebCard : {}),
                  }}
                >
                  <span style={styles.frontEmoji}>{card.emoji}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {won && (
        <div style={styles.victoryOverlay}>
          <div style={styles.victoryBox}>
            <div style={styles.confetti}>
              {Array.from({ length: 20 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    ...styles.confettiPiece,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 2}s`,
                    fontSize: `${16 + Math.random() * 14}px`,
                  }}
                >
                  {['💕', '💗', '✨', '🌸', '💖'][i % 5]}
                </span>
              ))}
            </div>
            <h3 style={styles.victoryTitle}>You remembered them all! 💕</h3>
            <p style={styles.victoryMoves}>
              Completed in <strong>{moves}</strong> moves
            </p>
            <button style={styles.victoryBtn} onClick={handleReset}>
              Play Again 💕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

const keyframes = `
  @keyframes memoryFloat {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(-320px) rotate(360deg); opacity: 0; }
  }
  @keyframes memoryCelebPulse {
    0%, 100% { transform: rotateY(180deg) scale(1); }
    50% { transform: rotateY(180deg) scale(1.08); }
  }
  @keyframes memoryGlow {
    0%, 100% { box-shadow: 0 0 8px rgba(244, 143, 177, 0.4); }
    50% { box-shadow: 0 0 20px rgba(244, 143, 177, 0.8); }
  }
  @keyframes memoryFadeIn {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
  }
`;

const styles = {
  section: {
    padding: '60px 20px',
    maxWidth: '560px',
    margin: '0 auto',
    textAlign: 'center',
  },
  title: {
    fontFamily: "var(--font-heading, 'Dancing Script', cursive)",
    fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
    color: 'var(--text-dark, #4a3347)',
    marginBottom: '24px',
  },
  stats: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '24px',
    flexWrap: 'wrap',
  },
  movesLabel: {
    fontFamily: "var(--font-body, 'Quicksand', sans-serif)",
    fontSize: '1.1rem',
    color: 'var(--text-dark, #4a3347)',
  },
  resetBtn: {
    fontFamily: "var(--font-body, 'Quicksand', sans-serif)",
    fontSize: '0.95rem',
    padding: '8px 20px',
    border: 'none',
    borderRadius: '24px',
    background: 'linear-gradient(135deg, var(--pink, #f8bbd0), var(--lavender, #e8d5f5))',
    color: 'var(--text-dark, #4a3347)',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: 'var(--shadow-soft, 0 4px 20px rgba(233, 30, 99, 0.1))',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 'clamp(8px, 2vw, 14px)',
    maxWidth: '480px',
    margin: '0 auto',
    perspective: '1000px',
  },
  cardWrapper: {
    aspectRatio: '1',
    cursor: 'pointer',
    perspective: '600px',
  },
  cardInner: {
    position: 'relative',
    width: '100%',
    height: '100%',
    transition: 'transform 0.5s ease',
    transformStyle: 'preserve-3d',
  },
  cardFace: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-soft, 0 4px 20px rgba(233, 30, 99, 0.1))',
  },
  cardBack: {
    background: 'linear-gradient(135deg, var(--pink, #f8bbd0), var(--lavender, #e8d5f5))',
    border: '2px solid rgba(255,255,255,0.6)',
  },
  cardFront: {
    background: 'var(--cream, #fff8f0)',
    border: '2px solid var(--pink-light, #fce4ec)',
    transform: 'rotateY(180deg)',
  },
  backEmoji: {
    fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
    opacity: 0.7,
    filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))',
  },
  frontEmoji: {
    fontSize: 'clamp(2rem, 6vw, 2.8rem)',
  },
  matchedCard: {
    border: '2px solid var(--pink-dark, #f48fb1)',
    boxShadow: '0 0 12px rgba(244, 143, 177, 0.5)',
    animation: 'memoryGlow 2s ease-in-out infinite',
  },
  celebCard: {
    animation: 'memoryCelebPulse 0.5s ease-in-out',
  },
  celebBack: {},
  victoryOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(74, 51, 71, 0.5)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    animation: 'memoryFadeIn 0.4s ease',
  },
  victoryBox: {
    position: 'relative',
    background: 'var(--cream, #fff8f0)',
    borderRadius: '24px',
    padding: '48px 40px',
    maxWidth: '380px',
    width: '90%',
    boxShadow: '0 8px 40px rgba(233, 30, 99, 0.2)',
    overflow: 'hidden',
    animation: 'memoryFadeIn 0.5s ease',
  },
  confetti: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  confettiPiece: {
    position: 'absolute',
    bottom: '-20px',
    animation: 'memoryFloat 3s ease-in infinite',
  },
  victoryTitle: {
    fontFamily: "var(--font-heading, 'Dancing Script', cursive)",
    fontSize: 'clamp(1.5rem, 5vw, 2rem)',
    color: 'var(--text-dark, #4a3347)',
    marginBottom: '12px',
    position: 'relative',
    zIndex: 1,
  },
  victoryMoves: {
    fontFamily: "var(--font-body, 'Quicksand', sans-serif)",
    color: 'var(--text-dark, #4a3347)',
    fontSize: '1rem',
    marginBottom: '24px',
    position: 'relative',
    zIndex: 1,
  },
  victoryBtn: {
    fontFamily: "var(--font-body, 'Quicksand', sans-serif)",
    fontSize: '1.05rem',
    padding: '12px 32px',
    border: 'none',
    borderRadius: '24px',
    background: 'linear-gradient(135deg, var(--pink, #f8bbd0), var(--lavender, #e8d5f5))',
    color: 'var(--text-dark, #4a3347)',
    cursor: 'pointer',
    fontWeight: '700',
    boxShadow: 'var(--shadow-soft, 0 4px 20px rgba(233, 30, 99, 0.1))',
    position: 'relative',
    zIndex: 1,
    transition: 'transform 0.2s',
  },
};
