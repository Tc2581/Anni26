import React, { useState, useEffect, useCallback } from 'react';

const loveNotes = [
  "I love making you laugh 💕",
  "You make my days brighter ☀️",
  "I can't wait to hug you hehehe🤗",
  "You're my bestiee 🥰",
  "I fall in love with you more and more every day 💝",
  "You're my sunshine 🌻",
  "I am so excited for our first date :3",
  "You're the best thing that has ever happened to me 🌟",
  "Thank you for existing 💌",
  "I love being yours 💕",
  "Spending time with you is the best ❤️",
  "I feel so lucky to have you :)",
];

const pastelColors = [
  '#fce4ec', '#f8bbd0', '#f3e5f5', '#e8d5f5',
  '#e1f5fe', '#e0f7fa', '#fff9c4', '#fff8e1',
  '#fce4ec', '#f1f8e9', '#fbe9e7', '#ede7f6',
];

export default function JarOfLove() {
  const [readNotes, setReadNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const h = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 4,
      size: 10 + Math.random() * 14,
    }));
    setHearts(h);
  }, []);

  const pickNote = useCallback(() => {
    if (animating) return;
    const unread = loveNotes.filter((_, i) => !readNotes.includes(i));
    if (unread.length === 0) {
      setReadNotes([]);
      setCurrentNote(null);
      setShowNote(false);
      return;
    }
    const unreadIndices = loveNotes
      .map((_, i) => i)
      .filter((i) => !readNotes.includes(i));
    const randomIdx = unreadIndices[Math.floor(Math.random() * unreadIndices.length)];

    setAnimating(true);
    setShowNote(false);
    setCurrentNote(randomIdx);

    setTimeout(() => {
      setShowNote(true);
      setAnimating(false);
      setReadNotes((prev) => [...prev, randomIdx]);
    }, 800);
  }, [animating, readNotes]);

  const allRead = readNotes.length === loveNotes.length;

  return (
    <section style={styles.section}>
      <style>{keyframes}</style>
      <h2 style={styles.title}>Jar Full of Love 🫙💕</h2>
      <p style={styles.counter}>
        {readNotes.length}/{loveNotes.length} notes read
      </p>

      <div style={styles.jarArea}>
        {/* Floating hearts */}
        {hearts.map((h) => (
          <span
            key={h.id}
            style={{
              ...styles.floatingHeart,
              left: `${h.left}%`,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
              fontSize: `${h.size}px`,
            }}
          >
            💗
          </span>
        ))}

        {/* The Jar */}
        <div style={styles.jarWrapper} onClick={pickNote}>
          {/* Lid */}
          <div style={styles.lid}>
            <div style={styles.lidTop} />
            <div style={styles.lidBottom} />
          </div>
          {/* Jar body */}
          <div style={styles.jarBody}>
            <div style={styles.glassShine} />
            <div style={styles.glassShine2} />
            {/* Paper notes inside */}
            <div style={styles.notesInside}>
              {loveNotes.map((_, i) => {
                const read = readNotes.includes(i);
                const isPickedNow = currentNote === i && animating;
                return (
                  <div
                    key={i}
                    style={{
                      ...styles.paperNote,
                      backgroundColor: pastelColors[i % pastelColors.length],
                      transform: `rotate(${(i * 31) % 40 - 20}deg) translate(${(i * 7) % 30 - 15}px, ${(i * 11) % 20 - 10}px)`,
                      opacity: read ? 0.25 : isPickedNow ? 0 : 1,
                      transition: 'opacity 0.5s, transform 0.5s',
                      ...(isPickedNow ? { transform: 'translateY(-120px) scale(0.5)', opacity: 0 } : {}),
                    }}
                  >
                    <div style={styles.noteFold} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pick a Note button */}
        <button
          style={styles.pickButton}
          onClick={pickNote}
          disabled={animating}
        >
          {allRead ? '🔄 Read Again' : '💌 Pick a Note'}
        </button>
      </div>

      {/* Revealed note card */}
      {currentNote !== null && showNote && (
        <div style={styles.noteCardOverlay} onClick={() => setShowNote(false)}>
          <div style={{
            ...styles.noteCard,
            animation: 'noteUnfold 0.6s ease-out forwards',
          }} onClick={(e) => e.stopPropagation()}>
            <div style={styles.noteCardInner}>
              <div style={styles.noteDecorTop}>~ ♡ ~</div>
              <p style={styles.noteText}>{loveNotes[currentNote]}</p>
              <div style={styles.noteDecorBottom}>~ ♡ ~</div>
            </div>
            <p style={styles.tapHint}>
              {readNotes.length < loveNotes.length ? 'tap the jar for the next note 💕' : "you've read them all! 🥰"}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

const keyframes = `
  @keyframes floatHeart {
    0% { transform: translateY(0) scale(1); opacity: 0.7; }
    50% { transform: translateY(-60px) scale(1.1); opacity: 1; }
    100% { transform: translateY(-120px) scale(0.8); opacity: 0; }
  }
  @keyframes noteUnfold {
    0% { transform: scale(0.3) rotate(-10deg); opacity: 0; }
    60% { transform: scale(1.05) rotate(2deg); opacity: 1; }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }
  @keyframes gentleBob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
  @keyframes shimmer {
    0% { opacity: 0.3; }
    50% { opacity: 0.7; }
    100% { opacity: 0.3; }
  }
`;

const styles = {
  section: {
    padding: '60px 20px',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: 'linear-gradient(180deg, #fff8f0 0%, #fce4ec 40%, #e8d5f5 100%)',
    position: 'relative',
    overflow: 'hidden',
  },
  title: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    color: '#4a3347',
    marginBottom: '8px',
    textAlign: 'center',
  },
  counter: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1rem',
    color: '#9c7ca5',
    marginBottom: '30px',
  },
  jarArea: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '20px',
  },
  floatingHeart: {
    position: 'absolute',
    animation: 'floatHeart 5s ease-in-out infinite',
    pointerEvents: 'none',
    zIndex: 0,
  },
  jarWrapper: {
    position: 'relative',
    cursor: 'pointer',
    animation: 'gentleBob 3s ease-in-out infinite',
    zIndex: 1,
  },
  lid: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    zIndex: 2,
  },
  lidTop: {
    width: '80px',
    height: '18px',
    background: 'linear-gradient(180deg, #d4a574 0%, #c4956a 50%, #b8875e 100%)',
    borderRadius: '6px 6px 0 0',
    border: '2px solid #a87650',
    borderBottom: 'none',
  },
  lidBottom: {
    width: '110px',
    height: '12px',
    background: 'linear-gradient(180deg, #c4956a 0%, #b8875e 100%)',
    borderRadius: '0 0 4px 4px',
    border: '2px solid #a87650',
    borderTop: '1px solid #d4a574',
  },
  jarBody: {
    width: '140px',
    height: '180px',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.35) 0%, rgba(200,220,255,0.18) 40%, rgba(255,255,255,0.12) 100%)',
    border: '3px solid rgba(180,200,220,0.5)',
    borderRadius: '10px 10px 30px 30px',
    position: 'relative',
    overflow: 'hidden',
    marginTop: '-2px',
    backdropFilter: 'blur(2px)',
    boxShadow: '0 8px 32px rgba(150,130,170,0.2), inset 0 0 30px rgba(255,255,255,0.2)',
  },
  glassShine: {
    position: 'absolute',
    top: '10px',
    left: '12px',
    width: '20px',
    height: '80px',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)',
    borderRadius: '10px',
    transform: 'rotate(-5deg)',
    animation: 'shimmer 3s ease-in-out infinite',
    pointerEvents: 'none',
  },
  glassShine2: {
    position: 'absolute',
    top: '20px',
    left: '30px',
    width: '8px',
    height: '40px',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 100%)',
    borderRadius: '5px',
    transform: 'rotate(-5deg)',
    pointerEvents: 'none',
  },
  notesInside: {
    position: 'absolute',
    bottom: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100px',
    height: '140px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: '2px',
    padding: '4px',
  },
  paperNote: {
    width: '28px',
    height: '20px',
    borderRadius: '3px',
    position: 'relative',
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
    flexShrink: 0,
  },
  noteFold: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '8px',
    height: '8px',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 50%, rgba(0,0,0,0.05) 50%)',
    borderRadius: '0 3px 0 0',
  },
  pickButton: {
    marginTop: '24px',
    padding: '14px 32px',
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#fff',
    background: 'linear-gradient(135deg, #f48fb1 0%, #ce93d8 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(244,143,177,0.4)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    zIndex: 1,
  },
  noteCardOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(74,51,71,0.35)',
    backdropFilter: 'blur(4px)',
    zIndex: 100,
    cursor: 'pointer',
    padding: '20px',
  },
  noteCard: {
    background: 'linear-gradient(135deg, #fff8f0 0%, #fce4ec 50%, #e8d5f5 100%)',
    borderRadius: '18px',
    padding: '40px 32px 24px',
    maxWidth: '340px',
    width: '100%',
    boxShadow: '0 12px 40px rgba(150,100,140,0.3), 0 0 0 2px rgba(244,143,177,0.2)',
    textAlign: 'center',
    position: 'relative',
  },
  noteCardInner: {
    position: 'relative',
  },
  noteDecorTop: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.2rem',
    color: '#f48fb1',
    marginBottom: '12px',
  },
  noteDecorBottom: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.2rem',
    color: '#f48fb1',
    marginTop: '12px',
  },
  noteText: {
    fontFamily: "'Patrick Hand', cursive",
    fontSize: 'clamp(1.3rem, 4vw, 1.7rem)',
    color: '#4a3347',
    lineHeight: 1.5,
    margin: '12px 0',
  },
  tapHint: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.85rem',
    color: '#c9a0c9',
    marginTop: '18px',
  },
};
