import React, { useRef, useEffect, useState, useCallback } from 'react';

/* ─── roundRect polyfill for older browsers ─── */
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii) {
    const r = typeof radii === 'number' ? radii : (Array.isArray(radii) ? radii[0] : 0);
    const mr = Math.min(r, w / 2, h / 2);
    this.moveTo(x + mr, y);
    this.arcTo(x + w, y, x + w, y + h, mr);
    this.arcTo(x + w, y + h, x, y + h, mr);
    this.arcTo(x, y + h, x, y, mr);
    this.arcTo(x, y, x + w, y, mr);
    this.closePath();
  };
}

/* ─── constants ─── */
const CANVAS_W = 800;
const CANVAS_H = 450;
const GRAVITY = 0.55;
const JUMP_FORCE = -11;
const MOVE_SPEED = 2.8;
const PLAYER_W = 36;
const PLAYER_H = 44;
const HEART_SIZE = 16;
const LEVEL_WIDTH = CANVAS_W * 3.8;

/* ─── platform / heart layout ─── */
const PASTEL = ['#f8bbd0', '#e8d5f5', '#b2dfdb', '#f48fb1', '#c5cae9', '#ffe0b2'];

function buildLevel() {
  const ground = { x: 0, y: CANVAS_H - 40, w: LEVEL_WIDTH, h: 40, color: '#c8e6c9' };

  const platforms = [
    ground,
    { x: 180, y: 340, w: 120, h: 18 },
    { x: 360, y: 290, w: 100, h: 18 },
    { x: 530, y: 250, w: 110, h: 18 },
    { x: 700, y: 310, w: 100, h: 18 },
    { x: 870, y: 260, w: 130, h: 18 },
    { x: 1060, y: 220, w: 100, h: 18 },
    { x: 1220, y: 280, w: 120, h: 18 },
    { x: 1400, y: 230, w: 100, h: 18 },
    { x: 1570, y: 190, w: 130, h: 18 },
    { x: 1750, y: 250, w: 110, h: 18 },
    { x: 1920, y: 300, w: 120, h: 18 },
    { x: 2100, y: 240, w: 100, h: 18 },
    { x: 2280, y: 200, w: 130, h: 18 },
    { x: 2460, y: 260, w: 110, h: 18 },
    { x: 2620, y: 310, w: 120, h: 18 },
    { x: 2780, y: 250, w: 140, h: 18 },
    { x: 2960, y: 200, w: 120, h: 18 },  // final platform – Dudu stands here
  ].map((p, i) => ({
    ...p,
    color: p.color || PASTEL[i % PASTEL.length],
  }));

  const hearts = [
    { x: 230, y: 300 },
    { x: 400, y: 250 },
    { x: 575, y: 210 },
    { x: 740, y: 270 },
    { x: 920, y: 220 },
    { x: 1100, y: 180 },
    { x: 1275, y: 240 },
    { x: 1450, y: 190 },
    { x: 1630, y: 150 },
    { x: 1800, y: 210 },
    { x: 1970, y: 260 },
    { x: 2150, y: 200 },
    { x: 2340, y: 160 },
    { x: 2510, y: 220 },
    { x: 2670, y: 270 },
    { x: 2840, y: 210 },
  ].map((h) => ({ ...h, collected: false }));

  const clouds = [];
  for (let i = 0; i < 18; i++) {
    clouds.push({
      x: i * 180 + Math.random() * 80,
      y: 30 + Math.random() * 80,
      r: 28 + Math.random() * 22,
    });
  }

  const dudu = {
    x: 2990,
    y: 200 - PLAYER_H,
  };

  return { platforms, hearts, clouds, dudu };
}

/* ─── drawing helpers ─── */

function drawHeart(ctx, cx, cy, size, color = '#e91e63') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  const s = size / 14;
  ctx.moveTo(0, s * 4);
  ctx.bezierCurveTo(-s * 1, s * 1, -s * 7, s * 1, -s * 7, -s * 3);
  ctx.bezierCurveTo(-s * 7, -s * 8, 0, -s * 8, 0, -s * 4);
  ctx.bezierCurveTo(0, -s * 8, s * 7, -s * 8, s * 7, -s * 3);
  ctx.bezierCurveTo(s * 7, s * 1, s * 1, s * 1, 0, s * 4);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawCloud(ctx, x, y, r) {
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.arc(x + r * 0.7, y - r * 0.3, r * 0.75, 0, Math.PI * 2);
  ctx.arc(x - r * 0.6, y - r * 0.15, r * 0.65, 0, Math.PI * 2);
  ctx.arc(x + r * 0.3, y - r * 0.55, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
}

function drawBubu(ctx, x, y, facing) {
  // Bubu – panda
  ctx.save();
  ctx.translate(x + PLAYER_W / 2, y + PLAYER_H / 2);
  if (facing < 0) ctx.scale(-1, 1);

  const headR = 14;

  // body
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(0, 8, 12, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(-8, 18, 5, 4, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(8, 18, 5, 4, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // arms
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(-12, 5, 5, 8, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(12, 5, 5, 8, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // head
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(0, -8, headR, 0, Math.PI * 2);
  ctx.fill();

  // ears
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(-10, -20, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(10, -20, 6, 0, Math.PI * 2);
  ctx.fill();
  // inner ear
  ctx.fillStyle = '#ddd';
  ctx.beginPath();
  ctx.arc(-10, -20, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(10, -20, 3, 0, Math.PI * 2);
  ctx.fill();

  // eye patches
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(-5, -10, 5.5, 5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(5, -10, 5.5, 5, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // eyes
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-5, -10, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5, -10, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(-4.5, -9.5, 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5.5, -9.5, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // nose
  ctx.fillStyle = '#333';
  ctx.beginPath();
  ctx.ellipse(0, -5, 2, 1.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // blush
  ctx.fillStyle = 'rgba(248,187,208,0.5)';
  ctx.beginPath();
  ctx.ellipse(-9, -5, 3, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(9, -5, 3, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSprite(ctx, img, x, y, w, h, facing) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  if (facing < 0) ctx.scale(-1, 1);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}

function drawDudu(ctx, x, y, t) {
  // Dudu – brown bear
  ctx.save();
  ctx.translate(x + PLAYER_W / 2, y + PLAYER_H / 2);

  const headR = 14;

  // body
  ctx.fillStyle = '#8d6e63';
  ctx.beginPath();
  ctx.ellipse(0, 8, 13, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // belly
  ctx.fillStyle = '#d7ccc8';
  ctx.beginPath();
  ctx.ellipse(0, 10, 8, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs
  ctx.fillStyle = '#6d4c41';
  ctx.beginPath();
  ctx.ellipse(-7, 19, 5, 4, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(7, 19, 5, 4, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // arms
  ctx.fillStyle = '#8d6e63';
  ctx.beginPath();
  ctx.ellipse(-13, 5, 5, 8, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(13, 5, 5, 8, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // head
  ctx.fillStyle = '#8d6e63';
  ctx.beginPath();
  ctx.arc(0, -8, headR, 0, Math.PI * 2);
  ctx.fill();

  // ears
  ctx.fillStyle = '#6d4c41';
  ctx.beginPath();
  ctx.arc(-10, -20, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(10, -20, 6, 0, Math.PI * 2);
  ctx.fill();
  // inner ear
  ctx.fillStyle = '#d7ccc8';
  ctx.beginPath();
  ctx.arc(-10, -20, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(10, -20, 3, 0, Math.PI * 2);
  ctx.fill();

  // muzzle
  ctx.fillStyle = '#d7ccc8';
  ctx.beginPath();
  ctx.ellipse(0, -4, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // eyes
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(-5, -10, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5, -10, 2, 0, Math.PI * 2);
  ctx.fill();
  // eye shine
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-4.2, -10.8, 0.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(5.8, -10.8, 0.8, 0, Math.PI * 2);
  ctx.fill();

  // nose
  ctx.fillStyle = '#4e342e';
  ctx.beginPath();
  ctx.ellipse(0, -5, 2.5, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // smile
  ctx.strokeStyle = '#4e342e';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, -3, 3, 0.15, Math.PI - 0.15);
  ctx.stroke();

  // blush
  ctx.fillStyle = 'rgba(244,143,177,0.45)';
  ctx.beginPath();
  ctx.ellipse(-9, -5, 3, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(9, -5, 3, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // floating heart above head
  const bobY = Math.sin(t * 3) * 4;
  drawHeart(ctx, x + PLAYER_W / 2, y - 16 + bobY, 12, '#e91e63');
}

/* ─── Component ─── */

/*
 * ──────────────────────────────────────────────────────
 *  HOW TO ADD YOUR BUBU & DUDU GIF SPRITES:
 *  1. Put your GIF/PNG files in  public/sprites/
 *  2. Expected files:
 *     - bubu-idle.gif   → Bubu standing still
 *     - bubu-walk.gif   → Bubu walking
 *     - dudu.gif        → Dudu standing (at the end)
 *     - success.gif     → Celebration GIF shown on victory
 *  3. The game will auto-detect them. If a file is missing,
 *     it falls back to the built-in canvas drawings.
 * ──────────────────────────────────────────────────────
 */
function checkSprite(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(src);   // return URL string, not Image
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export default function Platformer() {
  const canvasRef = useRef(null);
  const stateRef = useRef('start'); // 'start' | 'playing' | 'victory'
  const [gameState, setGameState] = useState('start');
  const [score, setScore] = useState(0);
  const keysRef = useRef({});
  const rafRef = useRef(null);
  const levelRef = useRef(null);
  const playerRef = useRef(null);
  const scoreRef = useRef(0);
  const timeRef = useRef(0);
  const mobileKeysRef = useRef({});
  const spritesRef = useRef({ bubuIdle: null, bubuWalk: null, dudu: null, success: null, loaded: false });
  const wrapRef = useRef(null);
  const camRef = useRef(0);
  const [bubuPos, setBubuPos] = useState({ x: 0, y: 0, facing: 1, moving: false, visible: false });
  const [duduPos, setDuduPos] = useState({ x: 0, y: 0, visible: false });

  /* ---- load sprites ---- */
  useEffect(() => {
    Promise.all([
      checkSprite('/sprites/bubu-idle.gif'),
      checkSprite('/sprites/bubu-walk.gif'),
      checkSprite('/sprites/dudu.gif'),
      checkSprite('/sprites/success.gif'),
    ]).then(([bubuIdle, bubuWalk, dudu, success]) => {
      spritesRef.current = { bubuIdle, bubuWalk, dudu, success, loaded: true };
    });
  }, []);

  /* ---- init / reset ---- */
  const initGame = useCallback(() => {
    levelRef.current = buildLevel();
    playerRef.current = {
      x: 60,
      y: CANVAS_H - 40 - PLAYER_H,
      vx: 0,
      vy: 0,
      onGround: false,
      facing: 1,
    };
    scoreRef.current = 0;
    setScore(0);
    timeRef.current = 0;
  }, []);

  /* ---- input ---- */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', 'KeyA', 'KeyD'].includes(e.code)) {
        // Only prevent default when the canvas/game area is focused, not when typing in inputs
        const tag = document.activeElement?.tagName;
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault();
        }
      }
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  /* ---- game loop ---- */
  const startLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const loop = () => {
      if (stateRef.current !== 'playing') return;
      timeRef.current += 1 / 60;
      update();
      draw(ctx);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
  }, []);

  /* ---- update ---- */
  function update() {
    const p = playerRef.current;
    const keys = keysRef.current;
    const mk = mobileKeysRef.current;
    if (!p) return;

    // horizontal input
    const left = keys.ArrowLeft || keys.KeyA || mk.left;
    const right = keys.ArrowRight || keys.KeyD || mk.right;
    const jump = keys.Space || keys.ArrowUp || mk.jump;

    if (left) {
      p.vx = -MOVE_SPEED;
      p.facing = -1;
    } else if (right) {
      p.vx = MOVE_SPEED;
      p.facing = 1;
    } else {
      p.vx *= 0.7;
      if (Math.abs(p.vx) < 0.2) p.vx = 0;
    }

    // jump
    if (jump && p.onGround) {
      p.vy = JUMP_FORCE;
      p.onGround = false;
    }

    // gravity
    p.vy += GRAVITY;
    p.y += p.vy;
    p.x += p.vx;

    // clamp
    if (p.x < 0) p.x = 0;
    if (p.x > LEVEL_WIDTH - PLAYER_W) p.x = LEVEL_WIDTH - PLAYER_W;

    // platform collisions
    p.onGround = false;
    for (const plat of levelRef.current.platforms) {
      if (
        p.x + PLAYER_W > plat.x &&
        p.x < plat.x + plat.w &&
        p.y + PLAYER_H > plat.y &&
        p.y + PLAYER_H < plat.y + plat.h + p.vy + 6 &&
        p.vy >= 0
      ) {
        p.y = plat.y - PLAYER_H;
        p.vy = 0;
        p.onGround = true;
      }
    }

    // fall off bottom
    if (p.y > CANVAS_H + 50) {
      p.x = 60;
      p.y = CANVAS_H - 80;
      p.vy = 0;
    }

    // collect hearts
    for (const h of levelRef.current.hearts) {
      if (h.collected) continue;
      const dx = p.x + PLAYER_W / 2 - h.x;
      const dy = p.y + PLAYER_H / 2 - h.y;
      if (Math.sqrt(dx * dx + dy * dy) < 26) {
        h.collected = true;
        scoreRef.current += 1;
        setScore(scoreRef.current);
      }
    }

    // reach Dudu?
    const d = levelRef.current.dudu;
    const ddx = p.x + PLAYER_W / 2 - (d.x + PLAYER_W / 2);
    const ddy = p.y + PLAYER_H / 2 - (d.y + PLAYER_H / 2);
    if (Math.sqrt(ddx * ddx + ddy * ddy) < 44) {
      stateRef.current = 'victory';
      setGameState('victory');
    }
  }

  /* ---- draw ---- */
  function draw(ctx) {
    const p = playerRef.current;
    const level = levelRef.current;
    if (!p || !level) return;

    // camera
    let camX = p.x - CANVAS_W / 3;
    if (camX < 0) camX = 0;
    if (camX > LEVEL_WIDTH - CANVAS_W) camX = LEVEL_WIDTH - CANVAS_W;

    // sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    grad.addColorStop(0, '#e8d5f5');
    grad.addColorStop(0.55, '#fce4ec');
    grad.addColorStop(1, '#fff8f0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.save();
    // parallax clouds
    for (const c of level.clouds) {
      drawCloud(ctx, c.x - camX * 0.4, c.y, c.r);
    }
    ctx.restore();

    ctx.save();
    ctx.translate(-camX, 0);

    // grass top decoration
    const ground = level.platforms[0];
    ctx.fillStyle = '#a5d6a7';
    for (let gx = 0; gx < LEVEL_WIDTH; gx += 14) {
      ctx.beginPath();
      ctx.moveTo(gx, ground.y);
      ctx.lineTo(gx + 7, ground.y - 6);
      ctx.lineTo(gx + 14, ground.y);
      ctx.fill();
    }

    // platforms
    for (const plat of level.platforms) {
      ctx.fillStyle = plat.color;
      ctx.beginPath();
      const r = plat.h / 2;
      ctx.roundRect(plat.x, plat.y, plat.w, plat.h, r);
      ctx.fill();
      // highlight
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath();
      ctx.roundRect(plat.x + 3, plat.y + 2, plat.w - 6, plat.h / 2, r);
      ctx.fill();
    }

    // hearts
    for (const h of level.hearts) {
      if (h.collected) continue;
      const bob = Math.sin(timeRef.current * 2.5 + h.x) * 3;
      drawHeart(ctx, h.x, h.y + bob, HEART_SIZE, '#e91e63');
      // glow
      ctx.fillStyle = 'rgba(233,30,99,0.12)';
      ctx.beginPath();
      ctx.arc(h.x, h.y + bob, HEART_SIZE + 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dudu
    const sprites = spritesRef.current;
    if (!sprites.dudu) {
      drawDudu(ctx, level.dudu.x, level.dudu.y, timeRef.current);
    } else {
      // Just draw the floating heart – the GIF img overlay handles the character
      const bobY = Math.sin(timeRef.current * 3) * 4;
      drawHeart(ctx, level.dudu.x + PLAYER_W / 2, level.dudu.y - 16 + bobY, 12, '#e91e63');
    }

    // Bubu
    const isMoving = Math.abs(p.vx) > 0.5;
    const bubuSprite = isMoving ? sprites.bubuWalk : sprites.bubuIdle;
    if (!bubuSprite) {
      drawBubu(ctx, p.x, p.y, p.facing);
    }
    // else: the GIF img overlay handles it

    // Update overlay positions for HTML <img> sprites
    camRef.current = camX;
    const canvasEl = canvasRef.current;
    const scaleX = canvasEl ? canvasEl.clientWidth / CANVAS_W : 1;
    const scaleY = canvasEl ? canvasEl.clientHeight / CANVAS_H : 1;
    setBubuPos({
      x: (p.x - camX) * scaleX,
      y: p.y * scaleY,
      facing: p.facing,
      moving: isMoving,
      visible: !!bubuSprite,
    });
    // Only show Dudu overlay if he's within camera view (plus some margin)
    const duduScreenX = level.dudu.x - camX;
    const duduInView = duduScreenX > -PLAYER_W && duduScreenX < CANVAS_W + PLAYER_W;
    setDuduPos({
      x: duduScreenX * scaleX,
      y: level.dudu.y * scaleY,
      visible: !!sprites.dudu && duduInView,
    });

    ctx.restore();

    // HUD – hearts collected
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.roundRect(10, 10, 100, 34, 12);
    ctx.fill();
    drawHeart(ctx, 30, 27, 13, '#e91e63');
    ctx.fillStyle = '#4a3347';
    ctx.font = "bold 16px 'Quicksand', sans-serif";
    ctx.fillText(`× ${scoreRef.current}`, 44, 32);
    ctx.restore();

    // victory overlay
    if (stateRef.current === 'victory') {
      drawVictory(ctx);
    }
  }

  function drawVictory(ctx) {
    ctx.fillStyle = 'rgba(252,228,236,0.85)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // floating hearts
    for (let i = 0; i < 12; i++) {
      const hx = CANVAS_W * 0.1 + (i / 12) * CANVAS_W * 0.8;
      const hy = CANVAS_H * 0.15 + Math.sin(timeRef.current * 2 + i) * 30;
      drawHeart(ctx, hx, hy, 14 + Math.sin(i) * 4, i % 2 === 0 ? '#f48fb1' : '#e91e63');
    }

    // Bubu & Dudu together (canvas fallback only if no sprites)
    const vs = spritesRef.current;
    if (!vs.bubuIdle) {
      drawBubu(ctx, CANVAS_W / 2 - 40, CANVAS_H / 2 - 10, 1);
    }
    if (!vs.dudu) {
      drawDudu(ctx, CANVAS_W / 2 + 4, CANVAS_H / 2 - 10, timeRef.current);
    }
    drawHeart(ctx, CANVAS_W / 2, CANVAS_H / 2 - 50 + Math.sin(timeRef.current * 3) * 5, 22, '#e91e63');

    ctx.fillStyle = '#4a3347';
    ctx.font = "bold 28px 'Dancing Script', cursive";
    ctx.textAlign = 'center';
    ctx.fillText('You found your love! 💕', CANVAS_W / 2, CANVAS_H / 2 + 70);
    ctx.font = "16px 'Quicksand', sans-serif";
    ctx.fillText(`Hearts collected: ${scoreRef.current} / ${levelRef.current.hearts.length}`, CANVAS_W / 2, CANVAS_H / 2 + 98);
    ctx.textAlign = 'start';
  }

  /* ---- draw start screen ---- */
  function drawStartScreen() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
    grad.addColorStop(0, '#e8d5f5');
    grad.addColorStop(1, '#fce4ec');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // clouds
    drawCloud(ctx, 120, 60, 36);
    drawCloud(ctx, 650, 40, 30);
    drawCloud(ctx, 380, 80, 28);

    // characters (canvas fallback when no sprites)
    const ss = spritesRef.current;
    if (!ss.bubuIdle) {
      drawBubu(ctx, CANVAS_W / 2 - 80, CANVAS_H / 2 - 40, 1);
    }
    if (!ss.dudu) {
      drawDudu(ctx, CANVAS_W / 2 + 40, CANVAS_H / 2 - 40, 0);
    }

    // hearts
    drawHeart(ctx, CANVAS_W / 2, CANVAS_H / 2 - 70, 20, '#e91e63');
    for (let i = 0; i < 6; i++) {
      drawHeart(ctx, 100 + i * 130, CANVAS_H - 60, 10, '#f48fb1');
    }

    ctx.fillStyle = '#4a3347';
    ctx.textAlign = 'center';
    ctx.font = "bold 30px 'Dancing Script', cursive";
    ctx.fillText('Help Bubu reach Dudu!', CANVAS_W / 2, CANVAS_H / 2 - 100);
    ctx.font = "14px 'Quicksand', sans-serif";
    ctx.fillText('Arrow keys / A,D to move · Space to jump', CANVAS_W / 2, CANVAS_H / 2 + 60);
    ctx.textAlign = 'start';
  }

  /* ---- effects ---- */
  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (gameState === 'start') {
      const id = requestAnimationFrame(() => drawStartScreen());
      return () => cancelAnimationFrame(id);
    }
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing') {
      stateRef.current = 'playing';
      startLoop();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [gameState, startLoop]);

  /* ---- victory anim keep running ---- */
  useEffect(() => {
    if (gameState !== 'victory') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let raf;
    const animate = () => {
      timeRef.current += 1 / 60;
      draw(ctx);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [gameState]);

  /* ---- handlers ---- */
  const handleStart = () => {
    initGame();
    setGameState('playing');
  };

  const handlePlayAgain = () => {
    initGame();
    setGameState('playing');
  };

  /* ---- mobile button helpers ---- */
  const mobileDown = (key) => () => { mobileKeysRef.current[key] = true; };
  const mobileUp = (key) => () => { mobileKeysRef.current[key] = false; };

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>Help Bubu Reach Dudu! 🐼💕🐻</h2>

      <div style={styles.canvasWrap} ref={wrapRef}>
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          style={styles.canvas}
        />

        {/* Animated GIF overlays for Bubu during gameplay */}
        {gameState === 'playing' && bubuPos.visible && (() => {
          const sp = spritesRef.current;
          const src = bubuPos.moving ? (sp.bubuWalk || sp.bubuIdle) : sp.bubuIdle;
          if (!src) return null;
          const canvasEl = canvasRef.current;
          const scaleX = canvasEl ? canvasEl.clientWidth / CANVAS_W : 1;
          const scaleY = canvasEl ? canvasEl.clientHeight / CANVAS_H : 1;
          const w = (PLAYER_W + 8) * scaleX;
          const h = (PLAYER_H + 8) * scaleY;
          return (
            <img
              src={src}
              alt="Bubu"
              style={{
                position: 'absolute',
                left: bubuPos.x,
                top: bubuPos.y,
                width: w,
                height: h,
                pointerEvents: 'none',
                transform: bubuPos.facing < 0 ? 'scaleX(-1)' : 'none',
                imageRendering: 'auto',
                zIndex: 2,
              }}
            />
          );
        })()}

        {/* Animated GIF overlay for Dudu during gameplay */}
        {gameState === 'playing' && duduPos.visible && (() => {
          const canvasEl = canvasRef.current;
          const scaleX = canvasEl ? canvasEl.clientWidth / CANVAS_W : 1;
          const scaleY = canvasEl ? canvasEl.clientHeight / CANVAS_H : 1;
          const w = (PLAYER_W + 8) * scaleX;
          const h = (PLAYER_H + 8) * scaleY;
          return (
            <img
              src={spritesRef.current.dudu}
              alt="Dudu"
              style={{
                position: 'absolute',
                left: duduPos.x,
                top: duduPos.y,
                width: w,
                height: h,
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />
          );
        })()}

        {/* start overlay */}
        {gameState === 'start' && (() => {
          const sp = spritesRef.current;
          const canvasEl = canvasRef.current;
          const scaleX = canvasEl ? canvasEl.clientWidth / CANVAS_W : 1;
          const scaleY = canvasEl ? canvasEl.clientHeight / CANVAS_H : 1;
          const sw = (PLAYER_W + 8) * scaleX;
          const sh = (PLAYER_H + 8) * scaleY;
          return (
            <div style={styles.overlay}>
              {sp.bubuIdle && (
                <img src={sp.bubuIdle} alt="Bubu" style={{
                  position: 'absolute',
                  left: (CANVAS_W / 2 - 80) * scaleX,
                  top: (CANVAS_H / 2 - 40) * scaleY,
                  width: sw, height: sh, pointerEvents: 'none', zIndex: 2,
                }} />
              )}
              {sp.dudu && (
                <img src={sp.dudu} alt="Dudu" style={{
                  position: 'absolute',
                  left: (CANVAS_W / 2 + 40) * scaleX,
                  top: (CANVAS_H / 2 - 40) * scaleY,
                  width: sw, height: sh, pointerEvents: 'none', zIndex: 2,
                }} />
              )}
              <button onClick={handleStart} style={styles.startBtn}>
                Press Start 💕
              </button>
            </div>
          );
        })()}

        {/* victory overlay */}
        {gameState === 'victory' && (() => {
          const sp = spritesRef.current;
          const canvasEl = canvasRef.current;
          const scaleX = canvasEl ? canvasEl.clientWidth / CANVAS_W : 1;
          const scaleY = canvasEl ? canvasEl.clientHeight / CANVAS_H : 1;
          const sw = (PLAYER_W + 8) * scaleX;
          const sh = (PLAYER_H + 8) * scaleY;
          return (
            <div style={styles.overlay}>
              {sp.bubuIdle && (
                <img src={sp.bubuIdle} alt="Bubu" style={{
                  position: 'absolute',
                  left: (CANVAS_W / 2 - 40) * scaleX,
                  top: (CANVAS_H / 2 - 10) * scaleY,
                  width: sw, height: sh, pointerEvents: 'none', zIndex: 2,
                }} />
              )}
              {sp.dudu && (
                <img src={sp.dudu} alt="Dudu" style={{
                  position: 'absolute',
                  left: (CANVAS_W / 2 + 4) * scaleX,
                  top: (CANVAS_H / 2 - 10) * scaleY,
                  width: sw, height: sh, pointerEvents: 'none', zIndex: 2,
                }} />
              )}
              {sp.success && (
                <img src={sp.success} alt="Success!" style={{
                  position: 'absolute',
                  top: '5%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  maxWidth: '60%',
                  maxHeight: '40%',
                  objectFit: 'contain',
                  pointerEvents: 'none',
                  zIndex: 3,
                  filter: 'drop-shadow(0 4px 12px rgba(233,30,99,0.3))',
                }} />
              )}
              <button onClick={handlePlayAgain} style={{ ...styles.startBtn, marginTop: 260, zIndex: 4 }}>
                Play Again 🐼
              </button>
            </div>
          );
        })()}
      </div>

      {/* Mobile controls */}
      <div style={styles.mobileControls}>
        <button
          style={styles.mobileBtn}
          onPointerDown={mobileDown('left')}
          onPointerUp={mobileUp('left')}
          onPointerLeave={mobileUp('left')}
          aria-label="Move left"
        >
          ◀
        </button>
        <button
          style={styles.mobileBtnJump}
          onPointerDown={mobileDown('jump')}
          onPointerUp={mobileUp('jump')}
          onPointerLeave={mobileUp('jump')}
          aria-label="Jump"
        >
          ▲ Jump
        </button>
        <button
          style={styles.mobileBtn}
          onPointerDown={mobileDown('right')}
          onPointerUp={mobileUp('right')}
          onPointerLeave={mobileUp('right')}
          aria-label="Move right"
        >
          ▶
        </button>
      </div>
    </section>
  );
}

/* ─── styles ─── */
const styles = {
  section: {
    padding: '2rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  title: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
    color: '#4a3347',
    textAlign: 'center',
    margin: 0,
  },
  canvasWrap: {
    position: 'relative',
    width: '100%',
    maxWidth: 800,
  },
  canvas: {
    display: 'block',
    width: '100%',
    height: 'auto',
    maxHeight: 450,
    borderRadius: 16,
    border: '3px solid #f8bbd0',
    boxShadow: '0 4px 24px rgba(244,143,177,0.25)',
    background: '#fce4ec',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  startBtn: {
    pointerEvents: 'auto',
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1.15rem',
    fontWeight: 700,
    padding: '0.75rem 2.4rem',
    borderRadius: 30,
    border: '2px solid #f48fb1',
    background: 'linear-gradient(135deg, #f8bbd0, #e8d5f5)',
    color: '#4a3347',
    cursor: 'pointer',
    boxShadow: '0 3px 12px rgba(244,143,177,0.35)',
    transition: 'transform 0.15s, box-shadow 0.15s',
  },
  mobileControls: {
    display: 'flex',
    gap: '0.75rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
    userSelect: 'none',
    WebkitUserSelect: 'none',
  },
  mobileBtn: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1.3rem',
    fontWeight: 700,
    width: 58,
    height: 58,
    borderRadius: '50%',
    border: '2px solid #f48fb1',
    background: 'linear-gradient(135deg, #fce4ec, #e8d5f5)',
    color: '#4a3347',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(244,143,177,0.25)',
    touchAction: 'manipulation',
  },
  mobileBtnJump: {
    fontFamily: "'Quicksand', sans-serif",
    fontSize: '1rem',
    fontWeight: 700,
    padding: '0 1.2rem',
    height: 58,
    borderRadius: 30,
    border: '2px solid #f48fb1',
    background: 'linear-gradient(135deg, #fce4ec, #e8d5f5)',
    color: '#4a3347',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(244,143,177,0.25)',
    touchAction: 'manipulation',
  },
};
