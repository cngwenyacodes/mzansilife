/*
 * LightStudy: the site's "photography".
 *
 * Draws city lights out of focus on a canvas: a band of small lights along a
 * horizon with a few large ones close to the lens. Every study is generated
 * from a seed and a palette, so each city gets its own plate and it is the
 * same plate on every visit.
 *
 * Pass `image` to show a photograph instead: either a path or URL, or an
 * object { src, srcSet, position }. If the photograph fails to load, the
 * generated study takes its place.
 */
import { useEffect, useRef, useState } from 'react';
import './LightStudy.css';

const MAX_PIXEL_RATIO = 2;
const FRAME_INTERVAL = 1000 / 30;
const SPRITE_SIZE = 192;

// Small seeded random number generator (mulberry32).
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Each colour gets two discs, drawn once and reused. Small lights have a
// brighter rim, which is what makes an out-of-focus light read as a lens
// effect. Lights close to the lens are flatter, or they start to look like
// soap bubbles.
function createSprite([r, g, b], stops) {
  const sprite = document.createElement('canvas');
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext('2d');
  const half = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, alpha] of stops) {
    gradient.addColorStop(offset, `rgba(${r}, ${g}, ${b}, ${alpha})`);
  }
  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

const RIMMED = [
  [0, 0.55],
  [0.78, 0.68],
  [0.93, 1],
  [1, 0],
];

const FLAT = [
  [0, 0.8],
  [0.86, 0.86],
  [0.96, 1],
  [1, 0],
];

function createLights({ seed, count, horizon, colours }) {
  const random = seededRandom(seed);
  // Bell-shaped spread between -1 and 1, so lights gather around the horizon.
  const spread = () => (random() + random() + random() - 1.5) / 1.5;

  return Array.from({ length: count }, () => {
    const roll = random();
    // Three depths: large and faint near the lens, a band of mid-sized lights
    // along the horizon, and a few sharp points far away.
    const kind = roll < 0.26 ? 'near' : roll < 0.42 ? 'point' : 'far';
    const depth = kind === 'near' ? 0.6 + random() * 0.4 : random() * 0.55;

    const shape = {
      near: { reach: 0.44, radius: 0.07 + random() * 0.1, alpha: 0.04 + random() * 0.07 },
      far: { reach: 0.15, radius: 0.012 + depth * 0.045, alpha: 0.18 + random() * 0.34 },
      point: { reach: 0.09, radius: 0.003 + random() * 0.004, alpha: 0.5 + random() * 0.4 },
    }[kind];

    return {
      flat: kind === 'near',
      x: random(),
      y: horizon + spread() * shape.reach,
      radius: shape.radius,
      alpha: shape.alpha,
      colour: Math.floor(random() * colours),
      drift: (0.004 + depth * 0.012) * (random() < 0.5 ? -1 : 1),
      phase: random() * Math.PI * 2,
      pulse: 0.3 + random() * 0.9,
    };
  });
}

function paint(context, width, height, lights, sprites, seconds) {
  const scale = Math.sqrt(width * height);
  context.clearRect(0, 0, width, height);
  context.globalCompositeOperation = 'lighter';

  for (const light of lights) {
    const radius = light.radius * scale;
    const span = width + radius * 2;
    let x = (light.x * span + light.drift * seconds * width) % span;
    if (x < 0) x += span;
    x -= radius;
    const y = light.y * height;

    context.globalAlpha = light.alpha * (0.82 + 0.18 * Math.sin(seconds * light.pulse + light.phase));
    const sprite = sprites[light.colour][light.flat ? 'flat' : 'rimmed'];
    context.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
  }

  context.globalAlpha = 1;
}

export default function LightStudy({
  palette,
  seed = 1,
  count = 46,
  horizon = 0.56,
  animated = false,
  image = null,
  alt = '',
  priority = false,
  className = '',
}) {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  const photo = typeof image === 'string' ? { src: image } : image;
  const showPhoto = Boolean(photo?.src) && !failed;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (showPhoto || !canvas) return undefined;

    const context = canvas.getContext('2d');
    const sprites = palette.lights.map((colour) => ({
      rimmed: createSprite(colour, RIMMED),
      flat: createSprite(colour, FLAT),
    }));
    const lights = createLights({ seed, count, horizon, colours: sprites.length });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastPaint = 0;
    let onScreen = true;

    const render = (now) => paint(context, width, height, lights, sprites, animated ? now / 1000 : 0);

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (now - lastPaint < FRAME_INTERVAL) return;
      lastPaint = now;
      render(now);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const start = () => {
      if (frame || !animated || !onScreen || document.hidden || reducedMotion.matches) return;
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      width = Math.max(1, Math.round(bounds.width * ratio));
      height = Math.max(1, Math.round(bounds.height * ratio));
      canvas.width = width;
      canvas.height = height;
      render(performance.now());
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Only animate while the study is on screen.
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => (document.hidden ? stop() : start());
    const onMotionChange = () => (reducedMotion.matches ? stop() : start());
    document.addEventListener('visibilitychange', onVisibilityChange);
    reducedMotion.addEventListener('change', onMotionChange);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, [palette, seed, count, horizon, animated, showPhoto]);

  const style = {
    '--sky-top': palette.sky[0],
    '--sky-bottom': palette.sky[1],
    '--glow': palette.glow,
    '--horizon': `${horizon * 100}%`,
  };

  return (
    <div
      className={`light-study ${showPhoto ? 'light-study--photo' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      style={style}
      aria-hidden={showPhoto ? undefined : true}
    >
      {showPhoto ? (
        <img
          className="light-study__image"
          src={photo.src}
          srcSet={photo.srcSet}
          alt={alt}
          style={photo.position ? { objectPosition: photo.position } : undefined}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <canvas className="light-study__canvas" ref={canvasRef} />
      )}
    </div>
  );
}
