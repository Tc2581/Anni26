import React, { useEffect, useRef, useState, useCallback } from 'react';

const colors = {
  pinkLight: '#fce4ec',
  pink: '#f8bbd0',
  pinkDark: '#f48fb1',
  rose: '#e91e63',
  lavender: '#e8d5f5',
  cream: '#fff8f0',
  textDark: '#4a3347',
};

const letterText = `My Dearest Mimi,

Happy anniversary baby 🩷💋

I can't really comprehend that it has been 2 years now that we first started talking hehehehe 

Meeting you was such a blessing and I genuinely appreciate you so much I really hope you know that 💝 

You brighten up my days and you always push me to try harder and do better day by day :)

These 2 years have been the most amazing years of my whole life and I can not wait to spend the rest of my life with my cutie princess hehe 💞 

I feel like I have grown so much thanks to you and I see things from different perspectives and I genuinely thank you for  that baby 💖 

You are the most amazing and the bestest partner ever and I always feel loved by you and ill always make sure you feel loved and seen and appreciated by me too 😘

I am SOOOOO excited to come to Algeria and get engaged and go on our first date together 🤭🤭🤭🤭 TEEHEE 

Ya baby thank you for existing. Every day is amazing and I look forward to talking to you everyday 💕 You make me so happy and I love spending time with you so much 💘

Im so excited for life with you Amira :')

Thank you for being born and for being my baby and my bestie and my sister and my brother and my dad and my mom and my yes and yes and my everything 😚🩷

Inshallah our next anniversary will be in our home :) 

MWAHHHHHH TO THE  CUTEST SMARTEST COOLEST LOVELIEST FUNNIEST MOST AMAZINGEST MOST BEAUTIFULEST MOST PUMPUMEST HOTTEST SEXIEST SMOLEST MOST GORGEOUS MOST ADORABLEST BESTEST WIFE IN  THE WHOLE WORLD 💋💋💋💋💋💋`;

function EnvelopeIcon({ opened }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      marginBottom: '1.5rem',
    }}>
      <svg
        width="80"
        height="60"
        viewBox="0 0 80 60"
        style={{
          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.12))',
          transition: 'transform 0.6s ease',
          transform: opened ? 'scale(1.05)' : 'scale(1)',
        }}
      >
        {/* Envelope body */}
        <rect x="4" y="15" width="72" height="42" rx="4" fill={colors.pinkLight} stroke={colors.pinkDark} strokeWidth="1.5" />
        {/* Envelope flap */}
        <path
          d={opened ? 'M4 15 L40 0 L76 15' : 'M4 15 L40 38 L76 15'}
          fill={opened ? colors.lavender : colors.pink}
          stroke={colors.pinkDark}
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{ transition: 'd 0.6s ease' }}
        />
        {/* Envelope V lines */}
        {!opened && (
          <>
            <path d="M4 57 L32 35" fill="none" stroke={colors.pinkDark} strokeWidth="0.8" opacity="0.4" />
            <path d="M76 57 L48 35" fill="none" stroke={colors.pinkDark} strokeWidth="0.8" opacity="0.4" />
          </>
        )}
        {/* Heart seal */}
        <text x="40" y={opened ? '45' : '36'} textAnchor="middle" fontSize="14" style={{ transition: 'y 0.6s ease' }}>
          💌
        </text>
      </svg>
    </div>
  );
}

function HeartBorder() {
  const hearts = ['💗', '🩷', '💕', '🤍', '💖'];
  const count = 28;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const side = i < 7 ? 'top' : i < 14 ? 'right' : i < 21 ? 'bottom' : 'left';
        const pos = (i % 7) / 6;
        const style = {
          position: 'absolute',
          fontSize: '0.85rem',
          opacity: 0.35,
        };
        if (side === 'top') { style.top = '6px'; style.left = `${8 + pos * 84}%`; }
        else if (side === 'bottom') { style.bottom = '6px'; style.left = `${8 + pos * 84}%`; }
        else if (side === 'left') { style.left = '8px'; style.top = `${8 + pos * 84}%`; }
        else { style.right = '8px'; style.top = `${8 + pos * 84}%`; }
        return <span key={i} style={style}>{hearts[i % hearts.length]}</span>;
      })}
    </div>
  );
}

export default function Letter() {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const sectionRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    const interval = setInterval(() => {
      if (indexRef.current < letterText.length) {
        indexRef.current += 1;
        setDisplayed(letterText.slice(0, indexRef.current));
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [started]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Dancing+Script:wght@400;700&family=Quicksand:wght@400;500;600&display=swap');

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .letter-section {
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 1rem;
          box-sizing: border-box;
          background: linear-gradient(
            180deg,
            ${colors.lavender} 0%,
            ${colors.cream} 40%,
            ${colors.pinkLight} 100%
          );
          font-family: 'Quicksand', sans-serif;
        }

        .letter-heading {
          font-family: 'Dancing Script', cursive;
          font-size: clamp(1.6rem, 5vw, 2.5rem);
          font-weight: 700;
          color: ${colors.rose};
          margin-bottom: 2rem;
          text-align: center;
          text-shadow: 0 1px 6px rgba(233, 30, 99, 0.12);
        }

        .letter-paper {
          position: relative;
          max-width: 600px;
          width: 100%;
          background: linear-gradient(
            168deg,
            #fffdf8 0%,
            #fdf6ec 40%,
            #faf0e0 100%
          );
          border-radius: 6px;
          padding: 2.8rem 2.2rem 2.4rem;
          box-shadow:
            0 2px 20px rgba(74, 51, 71, 0.1),
            0 8px 40px rgba(233, 30, 99, 0.06),
            inset 0 0 60px rgba(250, 240, 224, 0.5);
          border: 1.5px solid ${colors.pink};
          animation: fadeIn 0.8s ease-out;
          box-sizing: border-box;
        }

        /* Paper texture lines */
        .letter-paper::before {
          content: '';
          position: absolute;
          top: 2.5rem;
          left: 2rem;
          right: 2rem;
          bottom: 2rem;
          background-image: repeating-linear-gradient(
            transparent,
            transparent 30px,
            rgba(200, 180, 170, 0.15) 30px,
            rgba(200, 180, 170, 0.15) 31px
          );
          pointer-events: none;
          border-radius: 4px;
        }

        .letter-text {
          font-family: 'Patrick Hand', cursive;
          font-size: clamp(1rem, 2.8vw, 1.18rem);
          color: ${colors.textDark};
          line-height: 1.95;
          white-space: pre-wrap;
          word-break: break-word;
          position: relative;
          z-index: 1;
          min-height: 12rem;
        }

        .cursor {
          display: inline-block;
          width: 2px;
          height: 1.2em;
          background-color: ${colors.rose};
          margin-left: 2px;
          vertical-align: text-bottom;
          animation: blink 0.8s step-end infinite;
        }

        @media (max-width: 480px) {
          .letter-paper {
            padding: 2rem 1.3rem 1.8rem;
          }
          .letter-paper::before {
            left: 1.2rem;
            right: 1.2rem;
          }
          .letter-section {
            padding: 3rem 0.7rem;
          }
        }
      `}</style>

      <section className="letter-section" ref={sectionRef}>
        <h2 className="letter-heading">A Letter For You 💌</h2>

        <div className="letter-paper">
          <HeartBorder />
          <EnvelopeIcon opened={started} />

          <div className="letter-text">
            {displayed}
            {!done && started && <span className="cursor" />}
          </div>
        </div>
      </section>
    </>
  );
}
