import React, { useState, useRef, useCallback } from 'react';

const GRID_SIZE = 24;
const BG_COLOR = '#fff8f0';

const COLORS = [
  { name: 'Pink', hex: '#f48fb1' },
  { name: 'Light Pink', hex: '#fce4ec' },
  { name: 'Rose', hex: '#e91e63' },
  { name: 'Lavender', hex: '#ce93d8' },
  { name: 'Light Lavender', hex: '#e8d5f5' },
  { name: 'Peach', hex: '#ffab91' },
  { name: 'Light Peach', hex: '#ffe0cc' },
  { name: 'Mint', hex: '#80cbc4' },
  { name: 'Light Mint', hex: '#e0f2f1' },
  { name: 'Sky Blue', hex: '#81d4fa' },
  { name: 'Yellow', hex: '#ffd54f' },
  { name: 'Brown', hex: '#8d6e63' },
  { name: 'Black', hex: '#4a3347' },
  { name: 'White', hex: '#ffffff' },
];

function createEmptyGrid() {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => BG_COLOR)
  );
}

function floodFill(grid, row, col, newColor) {
  const target = grid[row][col];
  if (target === newColor) return grid;
  const next = grid.map((r) => [...r]);
  const stack = [[row, col]];
  while (stack.length) {
    const [r, c] = stack.pop();
    if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) continue;
    if (next[r][c] !== target) continue;
    next[r][c] = newColor;
    stack.push([r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]);
  }
  return next;
}

const styles = {
  section: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem 1rem',
  },
  title: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
    color: '#4a3347',
    marginBottom: '0.25rem',
    textAlign: 'center',
  },
  hint: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.95rem',
    color: '#b07ab8',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  card: {
    background: '#ffffff',
    borderRadius: '20px',
    padding: 'clamp(1rem, 3vw, 2rem)',
    boxShadow: '0 4px 20px rgba(233, 30, 99, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '600px',
    width: '100%',
  },
  toolbar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    width: '100%',
  },
  toolBtn: (active) => ({
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.85rem',
    fontWeight: active ? 700 : 500,
    padding: '0.4rem 0.9rem',
    border: active ? '2px solid #e91e63' : '2px solid #f8bbd0',
    borderRadius: '12px',
    background: active ? '#fce4ec' : '#fff',
    color: '#4a3347',
    cursor: 'pointer',
    transition: 'all 0.15s',
  }),
  clearBtn: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.85rem',
    fontWeight: 600,
    padding: '0.4rem 0.9rem',
    border: '2px solid #f48fb1',
    borderRadius: '12px',
    background: '#fff',
    color: '#e91e63',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  selectedPreview: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.75rem',
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.85rem',
    color: '#4a3347',
  },
  selectedSwatch: (color) => ({
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: color,
    border: '2px solid #4a3347',
    boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
  }),
  gridWrapper: {
    width: '100%',
    maxWidth: '480px',
    aspectRatio: '1',
    overflow: 'hidden',
    borderRadius: '8px',
    border: '2px solid #f8bbd0',
    touchAction: 'none',
    userSelect: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
    gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
    width: '100%',
    height: '100%',
  },
  cell: (color) => ({
    background: color,
    boxSizing: 'border-box',
    border: '0.5px solid rgba(200, 180, 200, 0.25)',
  }),
  palette: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    justifyContent: 'center',
    marginTop: '1rem',
    maxWidth: '360px',
  },
  swatch: (hex, selected) => ({
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: hex,
    border: selected ? '3px solid #4a3347' : '2px solid #e0d0e0',
    cursor: 'pointer',
    transition: 'transform 0.15s, border 0.15s',
    transform: selected ? 'scale(1.2)' : 'scale(1)',
    boxShadow: selected ? '0 2px 8px rgba(74, 51, 71, 0.25)' : 'none',
  }),
  eraserSwatch: (selected) => ({
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: `repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 50% / 10px 10px`,
    border: selected ? '3px solid #4a3347' : '2px solid #e0d0e0',
    cursor: 'pointer',
    transition: 'transform 0.15s, border 0.15s',
    transform: selected ? 'scale(1.2)' : 'scale(1)',
    boxShadow: selected ? '0 2px 8px rgba(74, 51, 71, 0.25)' : 'none',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
  }),
  colorWheelSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '12px',
    gap: '6px',
  },
  colorWheelLabel: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.85rem',
    color: '#7c6279',
    fontWeight: 600,
  },
  colorWheelRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  colorWheelInput: {
    width: '48px',
    height: '48px',
    border: '2px solid #f8bbd0',
    borderRadius: '50%',
    padding: '2px',
    cursor: 'pointer',
    background: 'transparent',
    outline: 'none',
  },
  colorHex: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '0.8rem',
    color: '#9c7ca5',
    fontWeight: 500,
  },
};

export default function PixelArt() {
  const [grid, setGrid] = useState(createEmptyGrid);
  const [selectedColor, setSelectedColor] = useState('#f48fb1');
  const [tool, setTool] = useState('pencil'); // pencil | eraser | fill
  const [isPainting, setIsPainting] = useState(false);
  const gridRef = useRef(null);

  const getActiveColor = useCallback(() => {
    return tool === 'eraser' ? BG_COLOR : selectedColor;
  }, [tool, selectedColor]);

  const paint = useCallback(
    (row, col) => {
      setGrid((prev) => {
        if (prev[row][col] === getActiveColor()) return prev;
        const next = prev.map((r) => [...r]);
        next[row][col] = getActiveColor();
        return next;
      });
    },
    [getActiveColor]
  );

  const handleFill = useCallback(
    (row, col) => {
      setGrid((prev) => floodFill(prev, row, col, getActiveColor()));
    },
    [getActiveColor]
  );

  const getCellFromEvent = useCallback((e) => {
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.floor((x / rect.width) * GRID_SIZE);
    const row = Math.floor((y / rect.height) * GRID_SIZE);
    if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) return null;
    return { row, col };
  }, []);

  const handlePointerDown = useCallback(
    (e) => {
      e.preventDefault();
      const cell = getCellFromEvent(e);
      if (!cell) return;
      if (tool === 'fill') {
        handleFill(cell.row, cell.col);
      } else {
        setIsPainting(true);
        paint(cell.row, cell.col);
      }
    },
    [getCellFromEvent, tool, handleFill, paint]
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (!isPainting) return;
      e.preventDefault();
      const cell = getCellFromEvent(e);
      if (!cell) return;
      paint(cell.row, cell.col);
    },
    [isPainting, getCellFromEvent, paint]
  );

  const handlePointerUp = useCallback(() => {
    setIsPainting(false);
  }, []);

  const clearCanvas = useCallback(() => {
    setGrid(createEmptyGrid());
  }, []);

  const isEraserSelected = tool === 'eraser';

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Paint Our Portrait 🎨</h2>
      <p style={styles.hint}>Draw something cute for us! 🐼🐻</p>

      <div style={styles.card}>
        {/* Toolbar */}
        <div style={styles.toolbar}>
          <button
            style={styles.toolBtn(tool === 'pencil')}
            onClick={() => setTool('pencil')}
          >
            ✏️ Pencil
          </button>
          <button
            style={styles.toolBtn(tool === 'eraser')}
            onClick={() => setTool('eraser')}
          >
            🧹 Eraser
          </button>
          <button
            style={styles.toolBtn(tool === 'fill')}
            onClick={() => setTool('fill')}
          >
            🪣 Fill
          </button>
          <button style={styles.clearBtn} onClick={clearCanvas}>
            🗑️ Clear
          </button>
        </div>

        {/* Current color indicator */}
        <div style={styles.selectedPreview}>
          <span>Current:</span>
          <div
            style={styles.selectedSwatch(
              isEraserSelected ? BG_COLOR : selectedColor
            )}
          />
          <span style={{ opacity: 0.6 }}>
            {isEraserSelected
              ? 'Eraser'
              : COLORS.find((c) => c.hex === selectedColor)?.name ?? selectedColor}
          </span>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          style={styles.gridWrapper}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
        >
          <div style={styles.grid}>
            {grid.flat().map((color, i) => (
              <div key={i} style={styles.cell(color)} />
            ))}
          </div>
        </div>

        {/* Palette */}
        <div style={styles.palette}>
          {COLORS.map((c) => (
            <div
              key={c.hex}
              title={c.name}
              style={styles.swatch(c.hex, selectedColor === c.hex && !isEraserSelected)}
              onClick={() => {
                setSelectedColor(c.hex);
                if (tool === 'eraser') setTool('pencil');
              }}
            />
          ))}
          <div
            title="Eraser"
            style={styles.eraserSwatch(isEraserSelected)}
            onClick={() => setTool('eraser')}
          >
            ✕
          </div>
        </div>

        {/* Color Wheel */}
        <div style={styles.colorWheelSection}>
          <label style={styles.colorWheelLabel}>Or pick any color:</label>
          <div style={styles.colorWheelRow}>
            <input
              type="color"
              value={selectedColor}
              onChange={(e) => {
                setSelectedColor(e.target.value);
                if (tool === 'eraser') setTool('pencil');
              }}
              style={styles.colorWheelInput}
            />
            <span style={styles.colorHex}>{selectedColor}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
