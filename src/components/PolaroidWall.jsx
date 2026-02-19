import React, { useEffect, useRef, useState } from 'react';

const colors = {
  pinkLight: '#fce4ec',
  pink: '#f8bbd0',
  pinkDark: '#f48fb1',
  rose: '#e91e63',
  lavender: '#e8d5f5',
  peach: '#ffe0cc',
  cream: '#fff8f0',
  warmWhite: '#fefaf6',
  textDark: '#4a3347',
  textLight: '#7c6279',
};

/*
 * ──────────────────────────────────────────────────────
 *  HOW TO ADD YOUR PHOTOS:
 *  Photos are organised by category, each with its own subfolder
 *  inside  public/photos/ :
 *
 *    public/photos/dates/      → 💕 Dates (8 photos)
 *    public/photos/gaming/     → 🎮 Gaming (8 photos)
 *    public/photos/cute/       → 🥰 Cute Stuff (10 photos)
 *    public/photos/memories/   → 📸 Memories (5 photos)
 *    public/photos/gifts/      → 🎁 Gifts (17 photos)
 *
 *  1. Drop images into the matching subfolder.
 *  2. Name them 1.jpg, 2.jpg, etc.
 *  3. Update captions below as needed!
 * ──────────────────────────────────────────────────────
 */
const categories = [
  {
    id: 'dates',
    label: 'Dates 💕',
    accent: colors.rose,
    photos: [
      { caption: 'Our first clay date ', image: '/photos/dates/1.jpg', emoji: '🥰', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.lavender})`, rotation: -3 },
      { caption: 'Clay date ', image: '/photos/dates/2.jpg', emoji: '🌙', gradient: `linear-gradient(135deg, #e8d5f5, #d1c4e9)`, rotation: 2 },
      { caption: 'Lego date 1 ', image: '/photos/dates/3.jpg', emoji: '🍿', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.pink})`, rotation: -2 },
      { caption: 'Lego date 1 ', image: '/photos/dates/4.jpg', emoji: '🧸', gradient: `linear-gradient(135deg, ${colors.peach}, ${colors.pinkLight})`, rotation: 4 },
      { caption: 'Lego date 2 ', image: '/photos/dates/5.jpg', emoji: '☀️', gradient: `linear-gradient(135deg, #fff9c4, ${colors.peach})`, rotation: -1 },
      { caption: 'Lego date 2 ', image: '/photos/dates/6.jpg', emoji: '💕', gradient: `linear-gradient(135deg, ${colors.pink}, ${colors.lavender})`, rotation: 3 },
      { caption: 'Coloring date ', image: '/photos/dates/7.jpg', emoji: '💖', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.cream})`, rotation: -4 },
      { caption: 'Coloring date ', image: '/photos/dates/8.jpg', emoji: '💗', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.pinkLight})`, rotation: 2 },
    ],
  },
  {
    id: 'gaming',
    label: 'Gaming 🎮',
    accent: '#7c4dff',
    photos: [
      { caption: 'Cutie patootiee minecraftii', image: '/photos/gaming/1.png', emoji: '🎮', gradient: `linear-gradient(135deg, #ede7f6, #d1c4e9)`, rotation: 2 },
      { caption: 'Cute houseee', image: '/photos/gaming/2.png', emoji: '😤', gradient: `linear-gradient(135deg, #e8d5f5, ${colors.lavender})`, rotation: -4 },
      { caption: 'My princesss', image: '/photos/gaming/3.png', emoji: '🕹️', gradient: `linear-gradient(135deg, ${colors.lavender}, #c5cae9)`, rotation: 3 },
      { caption: 'Flying into the sunset', image: '/photos/gaming/4.png', emoji: '🎧', gradient: `linear-gradient(135deg, #d1c4e9, ${colors.pinkLight})`, rotation: -2 },
      { caption: 'Steal an anime baddie', image: '/photos/gaming/5.png', emoji: '🌙', gradient: `linear-gradient(135deg, #c5cae9, #ede7f6)`, rotation: 1 },
      { caption: 'Uhm...', image: '/photos/gaming/6.png', emoji: '😂', gradient: `linear-gradient(135deg, ${colors.lavender}, #e8d5f5)`, rotation: -3 },
      { caption: 'Puzzzle gamess', image: '/photos/gaming/7.png', emoji: '🤝', gradient: `linear-gradient(135deg, #ede7f6, ${colors.lavender})`, rotation: 4 },
      { caption: 'More puzzlee gamess', image: '/photos/gaming/8.png', emoji: '🎯', gradient: `linear-gradient(135deg, #d1c4e9, #c5cae9)`, rotation: -1 },
    ],
  },
  {
    id: 'cute',
    label: 'Cute Stuff 🥰',
    accent: '#f48fb1',
    photos: [
      { caption: 'First call hehehe', image: '/photos/cute/1.jpg', emoji: '👫', gradient: `linear-gradient(135deg, ${colors.pink}, #f3e5f5)`, rotation: 5 },
      { caption: 'First 1h call', image: '/photos/cute/2.jpg', emoji: '🐼', gradient: `linear-gradient(135deg, #fff9c4, ${colors.peach})`, rotation: -3 },
      { caption: 'Wedding in eggy party teehee', image: '/photos/cute/3.jpg', emoji: '💤', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.cream})`, rotation: 1 },
      { caption: 'My baby being so cute as a teacherrr', image: '/photos/cute/4.jpg', emoji: '🤪', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.peach})`, rotation: -5 },
      { caption: 'Damn 5h', image: '/photos/cute/5.jpg', emoji: '🥰', gradient: `linear-gradient(135deg, ${colors.cream}, ${colors.pink})`, rotation: 2 },
      { caption: 'This was so adorable', image: '/photos/cute/6.jpg', emoji: '🍭', gradient: `linear-gradient(135deg, ${colors.peach}, ${colors.lavender})`, rotation: -2 },
      { caption: 'Long video call hehehe', image: '/photos/cute/7.jpg', emoji: '☀️', gradient: `linear-gradient(135deg, #fff9c4, ${colors.pinkLight})`, rotation: 4 },
      { caption: 'Trying out makeup in japannnn', image: '/photos/cute/8.jpg', emoji: '💖', gradient: `linear-gradient(135deg, ${colors.pink}, ${colors.cream})`, rotation: -1 },
      { caption: 'Mimi eeepyyyy', image: '/photos/cute/9.jpg', emoji: '😜', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.pink})`, rotation: 3 },
      { caption: 'MIMI EEPINGGG', image: '/photos/cute/10.jpg', emoji: '🥹', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.lavender})`, rotation: -4 },
    ],
  },
  {
    id: 'memories',
    label: 'Memories 📸',
    accent: '#ff8a65',
    photos: [
      { caption: 'My ni....', image: '/photos/memories/1.jpg', emoji: '💌', gradient: `linear-gradient(135deg, ${colors.peach}, ${colors.pinkLight})`, rotation: -5 },
      { caption: 'Im sorry... (im not)', image: '/photos/memories/2.jpg', emoji: '🌍', gradient: `linear-gradient(135deg, #e0f2f1, ${colors.lavender})`, rotation: -4 },
      { caption: 'I LOVE this face', image: '/photos/memories/3.jpg', emoji: '📱', gradient: `linear-gradient(135deg, ${colors.cream}, ${colors.pink})`, rotation: 3 },
      { caption: 'Kithiii', image: '/photos/memories/4.png', emoji: '🫶', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.peach})`, rotation: 1 },
      { caption: 'My BABY GRADUATEDDD', image: '/photos/memories/5.jpg', emoji: '💕', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.cream})`, rotation: -2 },
    ],
  },
  {
    id: 'gifts',
    label: 'Gifts 🎁',
    accent: '#4db6ac',
    photos: [
      { caption: 'TEEHEE', image: '/photos/gifts/1.jpg', emoji: '🎁', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.cream})`, rotation: 1 },
      { caption: 'TUUHUU', image: '/photos/gifts/2.jpg', emoji: '💝', gradient: `linear-gradient(135deg, ${colors.pink}, ${colors.lavender})`, rotation: -3 },
      { caption: 'MY AMAZING GIFTS #1', image: '/photos/gifts/3.jpg', emoji: '🎉', gradient: `linear-gradient(135deg, #e0f2f1, ${colors.pinkLight})`, rotation: 4 },
      { caption: 'MY AMAZING GIFTS #2', image: '/photos/gifts/4.jpg', emoji: '🌟', gradient: `linear-gradient(135deg, ${colors.peach}, ${colors.lavender})`, rotation: -2 },
      { caption: 'MY AMAZING GIFTS #3', image: '/photos/gifts/5.jpg', emoji: '💕', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.pink})`, rotation: 2 },
      { caption: 'MY AMAZING GIFTS #4', image: '/photos/gifts/6.jpg', emoji: '🍬', gradient: `linear-gradient(135deg, ${colors.cream}, ${colors.peach})`, rotation: -4 },
      { caption: 'FLOWERSSS', image: '/photos/gifts/7.jpg', emoji: '🥹', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.lavender})`, rotation: 3 },
      { caption: 'JAPAN HAULLL', image: '/photos/gifts/8.jpg', emoji: '💖', gradient: `linear-gradient(135deg, ${colors.pink}, ${colors.cream})`, rotation: -1 },
      { caption: 'FIGURINE UNBOXINGG', image: '/photos/gifts/9.jpg', emoji: '🙏', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.pinkLight})`, rotation: 5 },
      { caption: 'MIMIS PIXELLL PROOO (my dinner.)', image: '/photos/gifts/10.jpg', emoji: '😊', gradient: `linear-gradient(135deg, ${colors.peach}, ${colors.pink})`, rotation: -3 },
      { caption: 'FLOWERS AND CHOCOLATEEE', image: '/photos/gifts/11.jpg', emoji: '💗', gradient: `linear-gradient(135deg, ${colors.cream}, ${colors.lavender})`, rotation: 2 },
      { caption: 'CUTE HIPPERS', image: '/photos/gifts/12.jpg', emoji: '💎', gradient: `linear-gradient(135deg, #e0f2f1, ${colors.pink})`, rotation: -2 },
      { caption: 'MY AMAZING GIFTS #5', image: '/photos/gifts/13.jpg', emoji: '📦', gradient: `linear-gradient(135deg, ${colors.pinkLight}, ${colors.peach})`, rotation: 4 },
      { caption: 'MY AMAZING GIFTS #6', image: '/photos/gifts/14.jpg', emoji: '💌', gradient: `linear-gradient(135deg, ${colors.lavender}, ${colors.cream})`, rotation: -5 },
      { caption: 'VALENTINES DAY TEEHEE', image: '/photos/gifts/15.jpg', emoji: '🤍', gradient: `linear-gradient(135deg, ${colors.pink}, ${colors.pinkLight})`, rotation: 1 },
      { caption: 'CAMERA', image: '/photos/gifts/16.jpg', emoji: '🏆', gradient: `linear-gradient(135deg, ${colors.peach}, ${colors.lavender})`, rotation: -1 },
      { caption: 'BIRTHDAY CAKE AND GIFTS HEHE', image: '/photos/gifts/17.jpg', emoji: '✨', gradient: `linear-gradient(135deg, ${colors.cream}, ${colors.pink})`, rotation: 3 },
    ],
  },
];

function Polaroid({ data, index, visible, onOpen }) {
  return (
    <div
      className="polaroid-card"
      onClick={() => data.image && onOpen(data)}
      style={{
        '--rotation': `${data.rotation}deg`,
        '--delay': `${index * 0.1}s`,
        opacity: visible ? 1 : 0,
        transform: visible
          ? `rotate(${data.rotation}deg) translateY(0)`
          : `rotate(${data.rotation}deg) translateY(40px)`,
      }}
    >
      {/* Tape decoration */}
      <div className="polaroid-tape">
        <svg width="48" height="18" viewBox="0 0 48 18" style={{ display: 'block', margin: '0 auto' }}>
          <rect x="2" y="2" width="44" height="14" rx="2" fill={index % 2 === 0 ? 'rgba(248,187,208,0.55)' : 'rgba(232,213,245,0.55)'} stroke="rgba(200,170,190,0.3)" strokeWidth="0.5" />
          <line x1="14" y1="0" x2="14" y2="18" stroke="rgba(200,170,190,0.2)" strokeWidth="0.5" strokeDasharray="2 2" />
          <line x1="34" y1="0" x2="34" y2="18" stroke="rgba(200,170,190,0.2)" strokeWidth="0.5" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Photo area */}
      <div className="polaroid-photo" style={{ background: data.gradient }}>
        {data.image ? (
          <img
            src={data.image}
            alt={data.caption}
            className="polaroid-img"
            onError={(e) => {
              // If image fails to load, hide it and show placeholder
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div
          className="polaroid-photo-content"
          style={data.image ? { display: 'none' } : {}}
        >
          <span className="polaroid-emoji">{data.emoji}</span>
          <span className="polaroid-add">📷 add photo</span>
        </div>
      </div>

      {/* Caption */}
      <div className="polaroid-caption">{data.caption}</div>
    </div>
  );
}

export default function PolaroidWall() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(categories[0].id);
  const [lightbox, setLightbox] = useState(null); // { image, caption } or null

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeCat = categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <>
      <style>{`
        .polaroid-section {
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 5rem 1.5rem;
          box-sizing: border-box;
          background: ${colors.warmWhite};
          position: relative;
          overflow: hidden;
        }

        .polaroid-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 120px;
          background: linear-gradient(to bottom, ${colors.cream}, transparent);
          pointer-events: none;
        }

        .polaroid-heading {
          font-family: var(--font-heading, 'Dancing Script', cursive);
          font-size: clamp(1.8rem, 5vw, 3rem);
          font-weight: 700;
          color: ${colors.rose};
          text-align: center;
          margin-bottom: 3rem;
          text-shadow: 0 2px 8px rgba(233, 30, 99, 0.1);
          position: relative;
          z-index: 1;
        }

        .polaroid-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem 1.5rem;
          max-width: 1000px;
          width: 100%;
          justify-items: center;
          padding: 1rem 0;
        }

        @media (min-width: 640px) {
          .polaroid-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2.5rem 2rem;
          }
        }

        @media (min-width: 900px) {
          .polaroid-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 2.5rem;
          }
        }

        .polaroid-card {
          background: #ffffff;
          padding: 10px 10px 6px;
          border-radius: 3px;
          box-shadow:
            0 3px 15px rgba(74, 51, 71, 0.1),
            0 1px 4px rgba(0, 0, 0, 0.06);
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      opacity 0.6s ease,
                      box-shadow 0.3s ease;
          transition-delay: var(--delay);
          width: 100%;
          max-width: 200px;
          position: relative;
        }

        .polaroid-card:hover {
          transform: rotate(0deg) scale(1.08) translateY(-4px) !important;
          box-shadow:
            0 12px 35px rgba(233, 30, 99, 0.18),
            0 4px 12px rgba(0, 0, 0, 0.08);
          z-index: 10;
        }

        .polaroid-tape {
          position: absolute;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 5;
          pointer-events: none;
        }

        .polaroid-photo {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 2px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .polaroid-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          position: absolute;
          top: 0;
          left: 0;
        }

        .polaroid-photo-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          height: 100%;
          width: 100%;
        }

        .polaroid-emoji {
          font-size: 2.5rem;
          line-height: 1;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
        }

        .polaroid-add {
          font-family: var(--font-handwritten, 'Patrick Hand', cursive);
          font-size: 0.85rem;
          color: ${colors.textLight};
          opacity: 0.7;
        }

        .polaroid-caption {
          font-family: var(--font-handwritten, 'Patrick Hand', cursive);
          font-size: clamp(0.85rem, 2vw, 1rem);
          color: ${colors.textDark};
          text-align: center;
          padding: 8px 4px 6px;
          line-height: 1.3;
        }

        /* Scattered offsets for wall feel */
        .polaroid-card:nth-child(2) { margin-top: 1.5rem; }
        .polaroid-card:nth-child(4) { margin-top: 1rem; }
        .polaroid-card:nth-child(5) { margin-top: -0.5rem; }
        .polaroid-card:nth-child(7) { margin-top: 2rem; }

        @media (max-width: 639px) {
          .polaroid-card:nth-child(2) { margin-top: 1.5rem; }
          .polaroid-card:nth-child(3) { margin-top: 0; }
          .polaroid-card:nth-child(4) { margin-top: 1rem; }
          .polaroid-card:nth-child(5) { margin-top: -0.5rem; }
          .polaroid-card:nth-child(6) { margin-top: 1.5rem; }
          .polaroid-card:nth-child(7) { margin-top: 0; }
          .polaroid-card:nth-child(8) { margin-top: 1rem; }
          .polaroid-section {
            padding: 3.5rem 1rem;
          }
        }

        /* Subtle sparkle decorations */
        .polaroid-section .sparkle {
          position: absolute;
          pointer-events: none;
          opacity: 0.25;
          font-size: 1.2rem;
          animation: twinkle-polaroid 3s ease-in-out infinite;
        }

        @keyframes twinkle-polaroid {
          0%, 100% { opacity: 0.25; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }

        /* Category tabs */
        .polaroid-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2.5rem;
          position: relative;
          z-index: 2;
        }

        .polaroid-tab {
          font-family: var(--font-body, 'Quicksand', sans-serif);
          font-size: clamp(0.8rem, 2vw, 0.95rem);
          font-weight: 600;
          padding: 0.5rem 1.2rem;
          border-radius: 999px;
          border: 2px solid transparent;
          background: rgba(255,255,255,0.7);
          color: ${colors.textDark};
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(4px);
        }

        .polaroid-tab:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(233,30,99,0.12);
        }

        .polaroid-tab.active {
          background: ${colors.rose};
          color: white;
          border-color: transparent;
          box-shadow: 0 4px 16px rgba(233,30,99,0.25);
        }

        /* Fade transition for photo grid */
        .polaroid-grid-wrap {
          width: 100%;
          display: flex;
          justify-content: center;
          animation: fadeInGrid 0.35s ease;
        }

        @keyframes fadeInGrid {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Lightbox modal */
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
          animation: lightboxFadeIn 0.25s ease;
          cursor: pointer;
        }

        @keyframes lightboxFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .lightbox-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          background: white;
          border-radius: 12px;
          padding: 1rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
          animation: lightboxPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: default;
        }

        @keyframes lightboxPop {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .lightbox-close {
          position: absolute;
          top: -12px;
          right: -12px;
          width: 36px;
          height: 36px;
          background: ${colors.rose};
          color: white;
          border: none;
          border-radius: 50%;
          font-size: 1.5rem;
          line-height: 1;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(233, 30, 99, 0.3);
          transition: transform 0.2s ease, background 0.2s ease;
          z-index: 10;
        }

        .lightbox-close:hover {
          transform: scale(1.1);
          background: #c2185b;
        }

        .lightbox-img {
          display: block;
          max-width: 85vw;
          max-height: 70vh;
          border-radius: 8px;
          object-fit: contain;
        }

        .lightbox-caption {
          font-family: var(--font-handwritten, 'Patrick Hand', cursive);
          font-size: 1.25rem;
          color: ${colors.textDark};
          text-align: center;
          margin: 0.75rem 0 0;
          padding: 0;
        }
      `}</style>

      <section className="polaroid-section" ref={sectionRef}>
        {/* Decorative sparkles */}
        {['✨', '💫', '⭐', '✨', '💫', '⭐'].map((s, i) => (
          <span
            key={i}
            className="sparkle"
            style={{
              top: `${10 + (i * 15) % 80}%`,
              left: `${5 + (i * 23) % 90}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {s}
          </span>
        ))}

        <h2 className="polaroid-heading">Our Happiest Moments 📸</h2>

        {/* Category tabs */}
        <div className="polaroid-tabs">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`polaroid-tab${activeTab === cat.id ? ' active' : ''}`}
              style={activeTab === cat.id ? { background: cat.accent, borderColor: 'transparent' } : {}}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photo grid – keyed on tab so React remounts for animation */}
        <div className="polaroid-grid-wrap" key={activeTab}>
          <div className="polaroid-grid">
            {activeCat.photos.map((p, i) => (
              <Polaroid key={i} data={p} index={i} visible={visible} onOpen={setLightbox} />
            ))}
          </div>
        </div>

        {/* Lightbox modal */}
        {lightbox && (
          <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={() => setLightbox(null)}>×</button>
              <img src={lightbox.image} alt={lightbox.caption} className="lightbox-img" />
              <p className="lightbox-caption">{lightbox.caption}</p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
