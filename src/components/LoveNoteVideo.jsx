import React, { useState, useRef, useEffect } from 'react';

export default function LoveNoteVideo() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section ref={sectionRef} style={styles.section}>
      <style>{keyframes}</style>

      {/* Decorative hearts */}
      <div style={styles.decor}>
        {['💕', '🐼', '❤️', '🐻', '💝', '✨'].map((e, i) => (
          <span
            key={i}
            style={{
              ...styles.floatingEmoji,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.8}s`,
              fontSize: `${1.2 + (i % 3) * 0.4}rem`,
            }}
          >
            {e}
          </span>
        ))}
      </div>

      <h2
        style={{
          ...styles.title,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease',
        }}
      >
        One Last Surprise… 🎁
      </h2>

      <p
        style={{
          ...styles.subtitle,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease 0.2s',
        }}
      >
        I made something special just for you 💕
      </p>

      <div
        style={{
          ...styles.videoCard,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
          transition: 'all 0.8s ease 0.4s',
        }}
      >
        {/* Tape decoration */}
        <div style={styles.tapeLeft} />
        <div style={styles.tapeRight} />

        <div style={styles.videoWrapper}>
          <video
            ref={videoRef}
            style={styles.video}
            controls
            playsInline
            preload="metadata"
            poster=""
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          >
            {/* Place your video file in public/video/ folder */}
            <source src="/video/Open.mp4" type="video/mp4" />
            <source src="/video/love-note.webm" type="video/webm" />
            Your browser does not support the video tag.
          </video>

          {/* Custom play overlay */}
          {!isPlaying && (
            <div style={styles.playOverlay} onClick={handlePlay}>
              <div style={styles.playButton}>
                <span style={styles.playIcon}>▶</span>
              </div>
              <p style={styles.playText}>Tap to play 💌</p>
            </div>
          )}
        </div>

        <div style={styles.caption}>
          <p style={styles.captionText}>
            A little DIY love note, from me to you 🐼❤️🐻
          </p>
        </div>
      </div>

      {/* Bottom message */}
      <p
        style={{
          ...styles.endMessage,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 1s ease 0.8s',
        }}
      >
        I love you, Mimi. Happy Anniversary 💕
      </p>
    </section>
  );
}

const keyframes = `
  @keyframes gentleFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
  }
  @keyframes shimmerBorder {
    0% { border-color: rgba(244,143,177,0.4); }
    50% { border-color: rgba(206,147,216,0.6); }
    100% { border-color: rgba(244,143,177,0.4); }
  }
  @keyframes pulsePlay {
    0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 0 0 rgba(233,30,99,0.3); }
    50% { transform: translate(-50%, -50%) scale(1.05); box-shadow: 0 0 0 15px rgba(233,30,99,0); }
  }
`;

const styles = {
  section: {
    padding: '60px 20px 80px',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg, #fff8f0 0%, #fce4ec 30%, #e8d5f5 70%, #fce4ec 100%)',
    position: 'relative',
    overflow: 'hidden',
  },
  decor: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  floatingEmoji: {
    position: 'absolute',
    top: '10%',
    animation: 'gentleFloat 4s ease-in-out infinite',
    opacity: 0.3,
  },
  title: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(2rem, 5vw, 3rem)',
    color: '#4a3347',
    marginBottom: '10px',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
    color: '#9c7ca5',
    marginBottom: '36px',
    textAlign: 'center',
  },
  videoCard: {
    position: 'relative',
    background: '#ffffff',
    borderRadius: '16px',
    padding: '20px 20px 16px',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 12px 48px rgba(150, 100, 140, 0.2), 0 0 0 1px rgba(244, 143, 177, 0.15)',
    animation: 'shimmerBorder 3s ease-in-out infinite',
    border: '2px solid rgba(244,143,177,0.3)',
  },
  tapeLeft: {
    position: 'absolute',
    top: '-10px',
    left: '30px',
    width: '60px',
    height: '24px',
    background: 'rgba(255, 213, 79, 0.55)',
    borderRadius: '2px',
    transform: 'rotate(-8deg)',
    zIndex: 1,
  },
  tapeRight: {
    position: 'absolute',
    top: '-10px',
    right: '30px',
    width: '60px',
    height: '24px',
    background: 'rgba(255, 213, 79, 0.55)',
    borderRadius: '2px',
    transform: 'rotate(6deg)',
    zIndex: 1,
  },
  videoWrapper: {
    position: 'relative',
    width: '100%',
    borderRadius: '10px',
    overflow: 'hidden',
    background: '#1a1a2e',
    aspectRatio: '16 / 9',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    display: 'block',
    borderRadius: '10px',
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(74, 51, 71, 0.4)',
    backdropFilter: 'blur(2px)',
    cursor: 'pointer',
    borderRadius: '10px',
    gap: '12px',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #f48fb1, #ce93d8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 24px rgba(233, 30, 99, 0.35)',
    animation: 'pulsePlay 2s ease-in-out infinite',
  },
  playIcon: {
    color: '#fff',
    fontSize: '1.8rem',
    marginLeft: '4px',
  },
  playText: {
    position: 'absolute',
    bottom: '20px',
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.95rem',
    color: '#fff',
    fontWeight: 600,
    textShadow: '0 1px 4px rgba(0,0,0,0.3)',
  },
  caption: {
    marginTop: '14px',
    textAlign: 'center',
    padding: '0 8px',
  },
  captionText: {
    fontFamily: "'Patrick Hand', cursive",
    fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
    color: '#4a3347',
    lineHeight: 1.4,
  },
  endMessage: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(1.3rem, 4vw, 2rem)',
    color: '#e91e63',
    marginTop: '40px',
    textAlign: 'center',
    textShadow: '0 2px 8px rgba(233, 30, 99, 0.15)',
  },
};
