import React, { useState, useRef, useEffect, useCallback } from 'react';

const colors = {
  pinkLight: '#fce4ec',
  pink: '#f8bbd0',
  pinkDark: '#f48fb1',
  rose: '#e91e63',
  lavender: '#e8d5f5',
  cream: '#fff8f0',
  warmWhite: '#fefaf6',
  textDark: '#4a3347',
  textLight: '#7c6279',
  correctGreen: '#c8e6c9',
  correctBorder: '#81c784',
};

/*
 * CROSSWORD GRID (9 rows x 9 cols)
 * 
 *       0  1  2  3  4  5  6  7  8
 * r0:   C  O  R  A  L  I  N  E  .     CORALINE across
 * r1:   S  .  O  .  .  .  .  .  .     CSGO down (col 0), ROSE down (col 2)
 * r2:   G  .  S  .  .  .  .  .  .     
 * r3:   O  T  E  L  E  G  R  A  M     TELEGRAM across (shares E with ROSE)
 * r4:   .  .  .  .  .  .  .  .  .     (gap row)
 * r5:   F  E  B  R  U  A  R  Y  .     FEBRUARY across
 * r6:   .  .  U  .  .  .  .  .  .     BUBU down (col 2, shares B with FEBRUARY)
 * r7:   .  .  B  .  .  M  I  M  I     MIMI across (standalone)
 * r8:   .  .  U  .  .  .  .  .  .     
 *
 * Intersections:
 * - CSGO[0]='C' = CORALINE[0]='C' at (0,0)
 * - ROSE[0]='R' = CORALINE[2]='R' at (0,2)
 * - ROSE[3]='E' = TELEGRAM[1]='E' at (3,2)
 * - BUBU[0]='B' = FEBRUARY[2]='B' at (5,2)
 */

const ROWS = 9;
const COLS = 9;

const words = [
  {
    id: 'a1',
    direction: 'across',
    number: 1,
    clue: 'Your birthday movie 🎬',
    answer: 'CORALINE',
    row: 0,
    col: 0,
  },
  {
    id: 'd2',
    direction: 'down',
    number: 2,
    clue: 'The game where we first met 🎮',
    answer: 'CSGO',
    row: 0,
    col: 0,
  },
  {
    id: 'd3',
    direction: 'down',
    number: 3,
    clue: 'Your favorite flower 🌹',
    answer: 'ROSE',
    row: 0,
    col: 2,
  },
  {
    id: 'a4',
    direction: 'across',
    number: 4,
    clue: 'The app where we talk every day 💬',
    answer: 'TELEGRAM',
    row: 3,
    col: 1,
  },
  {
    id: 'a5',
    direction: 'across',
    number: 5,
    clue: 'The month of our anniversary 💝',
    answer: 'FEBRUARY',
    row: 5,
    col: 0,
  },
  {
    id: 'd6',
    direction: 'down',
    number: 6,
    clue: 'I am Dudu and you are? 🐼',
    answer: 'BUBU',
    row: 5,
    col: 2,
  },
  {
    id: 'a7',
    direction: 'across',
    number: 7,
    clue: 'What I call you 💕',
    answer: 'MIMI',
    row: 7,
    col: 5,
  },
];

// Build cell map
function buildGrid() {
  const grid = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => null)
  );

  words.forEach((word) => {
    for (let i = 0; i < word.answer.length; i++) {
      const r = word.direction === 'across' ? word.row : word.row + i;
      const c = word.direction === 'across' ? word.col + i : word.col;
      if (r >= ROWS || c >= COLS) continue;
      if (!grid[r][c]) {
        grid[r][c] = {
          letter: word.answer[i],
          wordIds: [word.id],
          number: i === 0 ? word.number : null,
        };
      } else {
        grid[r][c].wordIds.push(word.id);
        if (i === 0 && !grid[r][c].number) {
          grid[r][c].number = word.number;
        }
      }
    }
  });

  return grid;
}

const gridData = buildGrid();

// Celebration component
function Celebration({ onClose }) {
  const [particles] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      emoji: ['💕', '💗', '🎉', '✨', '🩷', '💖', '🎊', '⭐'][i % 8],
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      size: 0.8 + Math.random() * 1.2,
    }))
  );

  return (
    <div className="celebration-overlay" onClick={onClose}>
      {particles.map((p) => (
        <span
          key={p.id}
          className="celebration-particle"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
          }}
        >
          {p.emoji}
        </span>
      ))}
      <div className="celebration-message">
        <div className="celebration-secret">💕 You Know Us! 💕</div>
        <p className="celebration-sub">You completed the puzzle! 🐼❤️🐻</p>
        <p className="celebration-hint">(tap anywhere to close)</p>
      </div>
    </div>
  );
}

export default function Crossword() {
  const [userInput, setUserInput] = useState(() => {
    const init = {};
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (gridData[r][c]) {
          init[`${r}-${c}`] = '';
        }
      }
    }
    return init;
  });

  const [selectedCell, setSelectedCell] = useState(null);
  const [activeWordId, setActiveWordId] = useState(null);
  const [completedWords, setCompletedWords] = useState(new Set());
  const [allComplete, setAllComplete] = useState(false);
  const cellRefs = useRef({});
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const checkCompletion = useCallback((input) => {
    const done = new Set();
    words.forEach((word) => {
      let correct = true;
      for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === 'across' ? word.row : word.row + i;
        const c = word.direction === 'across' ? word.col + i : word.col;
        if ((input[`${r}-${c}`] || '').toUpperCase() !== word.answer[i]) {
          correct = false;
          break;
        }
      }
      if (correct) done.add(word.id);
    });
    setCompletedWords(done);
    if (done.size === words.length) {
      setTimeout(() => setAllComplete(true), 300);
    }
  }, []);

  const handleCellClick = (r, c) => {
    const cell = gridData[r][c];
    if (!cell) return;

    const key = `${r}-${c}`;
    setSelectedCell(key);

    // Toggle direction if clicking same cell with multiple words
    if (selectedCell === key && cell.wordIds.length > 1) {
      const currentIdx = cell.wordIds.indexOf(activeWordId);
      const nextIdx = (currentIdx + 1) % cell.wordIds.length;
      setActiveWordId(cell.wordIds[nextIdx]);
    } else {
      setActiveWordId(cell.wordIds[0]);
    }

    // Focus the cell
    const ref = cellRefs.current[key];
    if (ref) ref.focus();
  };

  const getNextCell = (r, c, wordId) => {
    const word = words.find((w) => w.id === wordId);
    if (!word) return null;
    const idx = word.direction === 'across' ? c - word.col : r - word.row;
    const nextIdx = idx + 1;
    if (nextIdx >= word.answer.length) return null;
    const nr = word.direction === 'across' ? word.row : word.row + nextIdx;
    const nc = word.direction === 'across' ? word.col + nextIdx : word.col;
    return `${nr}-${nc}`;
  };

  const getPrevCell = (r, c, wordId) => {
    const word = words.find((w) => w.id === wordId);
    if (!word) return null;
    const idx = word.direction === 'across' ? c - word.col : r - word.row;
    const prevIdx = idx - 1;
    if (prevIdx < 0) return null;
    const pr = word.direction === 'across' ? word.row : word.row + prevIdx;
    const pc = word.direction === 'across' ? word.col + prevIdx : word.col;
    return `${pr}-${pc}`;
  };

  const handleKeyDown = (e, r, c) => {
    const key = e.key;

    if (key === 'Backspace') {
      e.preventDefault();
      const cellKey = `${r}-${c}`;
      if (userInput[cellKey]) {
        const updated = { ...userInput, [cellKey]: '' };
        setUserInput(updated);
        checkCompletion(updated);
      } else {
        const prev = getPrevCell(r, c, activeWordId);
        if (prev) {
          setSelectedCell(prev);
          const ref = cellRefs.current[prev];
          if (ref) ref.focus();
          const updated = { ...userInput, [prev]: '' };
          setUserInput(updated);
          checkCompletion(updated);
        }
      }
      return;
    }

    if (key === 'Tab') {
      e.preventDefault();
      const currentWordIdx = words.findIndex((w) => w.id === activeWordId);
      const nextWord = words[(currentWordIdx + 1) % words.length];
      setActiveWordId(nextWord.id);
      const firstCell = `${nextWord.row}-${nextWord.col}`;
      setSelectedCell(firstCell);
      const ref = cellRefs.current[firstCell];
      if (ref) ref.focus();
      return;
    }

    if (/^[a-zA-Z]$/.test(key)) {
      e.preventDefault();
      const cellKey = `${r}-${c}`;
      const updated = { ...userInput, [cellKey]: key.toUpperCase() };
      setUserInput(updated);
      checkCompletion(updated);

      const next = getNextCell(r, c, activeWordId);
      if (next) {
        setSelectedCell(next);
        const ref = cellRefs.current[next];
        if (ref) ref.focus();
      }
    }

    if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(key)) {
      e.preventDefault();
      let nr = r, nc = c;
      if (key === 'ArrowRight') nc++;
      if (key === 'ArrowLeft') nc--;
      if (key === 'ArrowDown') nr++;
      if (key === 'ArrowUp') nr--;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && gridData[nr][nc]) {
        const cellKey = `${nr}-${nc}`;
        setSelectedCell(cellKey);
        setActiveWordId(gridData[nr][nc].wordIds[0]);
        const ref = cellRefs.current[cellKey];
        if (ref) ref.focus();
      }
    }
  };

  const isInActiveWord = (r, c) => {
    if (!activeWordId) return false;
    const cell = gridData[r][c];
    return cell && cell.wordIds.includes(activeWordId);
  };

  const isCellCompleted = (r, c) => {
    const cell = gridData[r][c];
    if (!cell) return false;
    return cell.wordIds.some((id) => completedWords.has(id));
  };

  const acrossClues = words.filter((w) => w.direction === 'across');
  const downClues = words.filter((w) => w.direction === 'down');

  return (
    <>
      <style>{`
        .crossword-section {
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 5rem 1rem;
          box-sizing: border-box;
          background: linear-gradient(180deg, ${colors.cream} 0%, ${colors.lavender} 50%, ${colors.pinkLight} 100%);
          position: relative;
          overflow: hidden;
        }

        .crossword-heading {
          font-family: var(--font-heading, 'Dancing Script', cursive);
          font-size: clamp(1.8rem, 5vw, 3rem);
          font-weight: 700;
          color: ${colors.rose};
          text-align: center;
          margin-bottom: 2.5rem;
          text-shadow: 0 2px 8px rgba(233, 30, 99, 0.1);
          opacity: ${visible ? 1 : 0};
          transform: translateY(${visible ? '0' : '20px'});
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .crossword-container {
          display: flex;
          gap: 2.5rem;
          align-items: flex-start;
          max-width: 900px;
          width: 100%;
          justify-content: center;
          opacity: ${visible ? 1 : 0};
          transform: translateY(${visible ? '0' : '30px'});
          transition: opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s;
        }

        .crossword-grid-wrapper {
          flex-shrink: 0;
        }

        .crossword-grid {
          display: grid;
          grid-template-columns: repeat(${COLS}, 1fr);
          grid-template-rows: repeat(${ROWS}, 1fr);
          gap: 3px;
          background: transparent;
          user-select: none;
        }

        .crossword-cell {
          width: 36px;
          height: 36px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 5px;
          font-family: var(--font-body, 'Quicksand', sans-serif);
          font-size: 1rem;
          font-weight: 700;
          color: ${colors.textDark};
          background: transparent;
          border: 2px solid transparent;
          outline: none;
          cursor: default;
          transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
        }

        .crossword-cell.active-cell {
          background: #ffffff;
          border-color: ${colors.pink};
          cursor: text;
        }

        .crossword-cell.active-cell:focus {
          border-color: ${colors.rose};
          box-shadow: 0 0 0 3px rgba(233, 30, 99, 0.15);
        }

        .crossword-cell.highlighted {
          background: ${colors.pinkLight};
          border-color: ${colors.pink};
        }

        .crossword-cell.selected {
          background: ${colors.pink} !important;
          border-color: ${colors.pinkDark} !important;
          box-shadow: 0 0 0 3px rgba(233, 30, 99, 0.2);
        }

        .crossword-cell.completed {
          background: ${colors.correctGreen} !important;
          border-color: ${colors.correctBorder} !important;
        }

        .crossword-cell.completed.selected {
          box-shadow: 0 0 0 3px rgba(129, 199, 132, 0.3);
        }

        .crossword-cell.empty {
          background: transparent;
          border: none;
          pointer-events: none;
        }

        .cell-number {
          position: absolute;
          top: 1px;
          left: 3px;
          font-size: 0.55rem;
          font-weight: 600;
          color: ${colors.textLight};
          line-height: 1;
          pointer-events: none;
        }

        .cell-letter {
          font-size: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          pointer-events: none;
        }

        .crossword-clues {
          flex: 1;
          min-width: 200px;
          max-width: 320px;
        }

        .clues-group {
          margin-bottom: 1.5rem;
        }

        .clues-group-title {
          font-family: var(--font-heading, 'Dancing Script', cursive);
          font-size: 1.4rem;
          color: ${colors.rose};
          margin-bottom: 0.6rem;
          font-weight: 700;
        }

        .clue-item {
          font-family: var(--font-body, 'Quicksand', sans-serif);
          font-size: 0.9rem;
          color: ${colors.textDark};
          padding: 0.45rem 0.7rem;
          border-radius: 8px;
          margin-bottom: 0.35rem;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          line-height: 1.4;
        }

        .clue-item:hover {
          background: ${colors.pinkLight};
        }

        .clue-item.active-clue {
          background: ${colors.pink};
          color: ${colors.textDark};
          font-weight: 600;
        }

        .clue-item.completed-clue {
          color: ${colors.correctBorder};
          text-decoration: line-through;
          opacity: 0.7;
        }

        .clue-number {
          font-weight: 700;
          color: ${colors.rose};
          margin-right: 0.3rem;
        }

        .clue-length {
          color: ${colors.textLight};
          font-size: 0.8rem;
          margin-left: 0.2rem;
        }

        /* Celebration overlay */
        .celebration-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(254, 250, 246, 0.92);
          animation: fadeInCelebration 0.5s ease;
          overflow: hidden;
          cursor: pointer;
        }

        .celebration-message {
          text-align: center;
          z-index: 10;
          animation: bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .celebration-secret {
          font-family: var(--font-heading, 'Dancing Script', cursive);
          font-size: clamp(2rem, 7vw, 3.5rem);
          font-weight: 700;
          color: ${colors.rose};
          text-shadow: 0 4px 20px rgba(233, 30, 99, 0.2);
          margin-bottom: 1rem;
        }

        .celebration-sub {
          font-family: var(--font-body, 'Quicksand', sans-serif);
          font-size: 1.15rem;
          color: ${colors.textDark};
          font-weight: 500;
          margin: 0;
        }

        .celebration-hint {
          font-size: 0.85rem;
          color: ${colors.textLight};
          margin-top: 1.5rem;
        }

        .celebration-particle {
          position: absolute;
          top: -5%;
          animation: confettiFall linear infinite;
          pointer-events: none;
        }

        @keyframes confettiFall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }

        @keyframes fadeInCelebration {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.95); }
          100% { transform: scale(1); opacity: 1; }
        }

        /* Responsive */
        @media (max-width: 700px) {
          .crossword-container {
            flex-direction: column;
            align-items: center;
          }

          .crossword-clues {
            max-width: 100%;
            width: 100%;
          }

          .crossword-cell {
            width: 32px;
            height: 32px;
            font-size: 0.9rem;
          }

          .cell-number {
            font-size: 0.5rem;
          }

          .crossword-section {
            padding: 3.5rem 0.5rem;
          }
        }

        @media (max-width: 400px) {
          .crossword-cell {
            width: 28px;
            height: 28px;
            font-size: 0.8rem;
            border-radius: 4px;
          }
        }
      `}</style>

      <section className="crossword-section" ref={sectionRef}>
        <h2 className="crossword-heading">How Well Do You Know Us? 🧩</h2>

        <div className="crossword-container">
          <div className="crossword-grid-wrapper">
            <div className="crossword-grid">
              {Array.from({ length: ROWS }, (_, r) =>
                Array.from({ length: COLS }, (_, c) => {
                  const cell = gridData[r][c];
                  const key = `${r}-${c}`;

                  if (!cell) {
                    return <div key={key} className="crossword-cell empty" />;
                  }

                  const isSelected = selectedCell === key;
                  const isHighlighted = isInActiveWord(r, c);
                  const isCompleted = isCellCompleted(r, c);

                  let className = 'crossword-cell active-cell';
                  if (isCompleted) className += ' completed';
                  if (isSelected) className += ' selected';
                  else if (isHighlighted) className += ' highlighted';

                  return (
                    <div
                      key={key}
                      className={className}
                      tabIndex={0}
                      ref={(el) => { cellRefs.current[key] = el; }}
                      onClick={() => handleCellClick(r, c)}
                      onKeyDown={(e) => handleKeyDown(e, r, c)}
                    >
                      {cell.number && <span className="cell-number">{cell.number}</span>}
                      <span className="cell-letter">{userInput[key] || ''}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="crossword-clues">
            <div className="clues-group">
              <div className="clues-group-title">Across →</div>
              {acrossClues.map((word) => (
                <div
                  key={word.id}
                  className={`clue-item${activeWordId === word.id ? ' active-clue' : ''}${completedWords.has(word.id) ? ' completed-clue' : ''}`}
                  onClick={() => {
                    setActiveWordId(word.id);
                    const cellKey = `${word.row}-${word.col}`;
                    setSelectedCell(cellKey);
                    const ref = cellRefs.current[cellKey];
                    if (ref) ref.focus();
                  }}
                >
                  <span className="clue-number">{word.number}.</span>
                  {word.clue}
                  <span className="clue-length">({word.answer.length})</span>
                </div>
              ))}
            </div>

            <div className="clues-group">
              <div className="clues-group-title">Down ↓</div>
              {downClues.map((word) => (
                <div
                  key={word.id}
                  className={`clue-item${activeWordId === word.id ? ' active-clue' : ''}${completedWords.has(word.id) ? ' completed-clue' : ''}`}
                  onClick={() => {
                    setActiveWordId(word.id);
                    const cellKey = `${word.row}-${word.col}`;
                    setSelectedCell(cellKey);
                    const ref = cellRefs.current[cellKey];
                    if (ref) ref.focus();
                  }}
                >
                  <span className="clue-number">{word.number}.</span>
                  {word.clue}
                  <span className="clue-length">({word.answer.length})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {allComplete && <Celebration onClose={() => setAllComplete(false)} />}
      </section>
    </>
  );
}
