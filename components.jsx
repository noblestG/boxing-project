// JAB Mobile — shared components
// Loaded after React + Babel. Components export to window for cross-script use.

const { useState, useEffect, useRef, useCallback } = React;

// ─── Tokens (mirrored from colors_and_type.css; safe to inline in JSX) ───
const JAB = {
  red: '#EE0018',
  redDeep: '#A8000F',
  redGlow: '#FF3344',
  redWash: '#FFE5E8',
  ink: '#0A0A0B',
  ink2: '#2A2A2E',
  ink3: '#6B6B72',
  ink4: '#A8A8AE',
  surface: '#FFFFFF',
  surface2: '#F7F7F8',
  surface3: '#EFEFF1',
  hairline: '#ECECEE',
  fontDisplay: '"Bebas Neue", "Bebas Neue Pro", "Oswald", Impact, sans-serif',
  fontUI: '"Inter", -apple-system, system-ui, sans-serif',
  fontMono: '"JetBrains Mono", ui-monospace, monospace',
  // Box-shape gradients implemented as two perpendicular linear
  // gradients (lighter tint peaking at the box midline) over a flat
  // fill of the brand color, composited with `darken` blend mode.
  // → MUST be applied with `backgroundBlendMode: 'darken'` on the
  // element (the Card component does this automatically).
  bgImpact:
    'radial-gradient(ellipse 95% 85% at 50% 55%, #FFE0E5 0%, #FF8896 32%, #FF2D44 65%, #EE0018 92%)',
  rimImpact: '',
  bgNight:
    'radial-gradient(ellipse 95% 85% at 50% 55%, #4A4A55 0%, #2A2A32 35%, #16161C 65%, #0A0A0B 92%)',
  rimNight: '',
  bgWash:
    'radial-gradient(ellipse 95% 85% at 50% 55%, #FFFFFF 0%, #FFEFF2 35%, #FFD0D6 70%, #FFB3BC 96%)',
  rimWash: '',
  bgSoft:
    'radial-gradient(ellipse 95% 85% at 50% 55%, #FFFFFF 0%, #F5F5F7 50%, #E5E5E8 92%)',
  rimSoft: 'inset 0 0 0 1px rgba(15,15,20,0.04)',
  // Legacy radial gradients still referenced in places — kept for compatibility.
  gradImpact: 'radial-gradient(circle at center, #FFE5E8 0%, #FF8896 30%, #FF3D52 60%, #EE0018 100%)',
  gradCardSoft: 'radial-gradient(circle at center, #FFFFFF 0%, #FAFAFB 70%, #F2F2F4 100%)',
  gradWash: 'radial-gradient(circle at center, #FFFFFF 0%, #FFE5E8 45%, #FFB3BC 100%)',
  gradNight: 'radial-gradient(circle at center, #1B1B1F 0%, #0F0F12 60%, #050507 100%)',
  shadowCard: '0 1px 2px rgba(15, 15, 20, 0.04), 0 8px 24px rgba(15, 15, 20, 0.05)',
  shadowDrop: '0 8px 24px rgba(15, 15, 20, 0.10)',
  shadowImpact: '0 2px 6px rgba(15, 15, 20, 0.10), 0 14px 36px rgba(15, 15, 20, 0.10)',
  insetRim: 'inset 0 0 0 1px rgba(15, 15, 20, 0.04)',
};

// ─── Pulse dot (live indicator) ───
function Pulse({ label = 'Live', color = JAB.red }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '6px 12px 6px 8px', borderRadius: 999,
      background: JAB.redWash, whiteSpace: 'nowrap',
      fontFamily: JAB.fontDisplay, fontSize: 13, letterSpacing: '0.12em',
      textTransform: 'uppercase', color: JAB.redDeep,
    }}>
      <span style={{
        width: 8, height: 8, borderRadius: 999, background: color,
        boxShadow: '0 0 0 0 rgba(238,0,24,0.6)',
        animation: 'jab-pulse 1.4s cubic-bezier(.22,1,.36,1) infinite',
      }} />
      {label}
    </div>
  );
}

// ─── Display heading (Bebas, all caps) ───
function H({ children, size = 28, color = JAB.ink, tracking = '0.04em', style = {} }) {
  return (
    <div style={{
      fontFamily: JAB.fontDisplay, fontSize: size, lineHeight: 0.95,
      letterSpacing: tracking, textTransform: 'uppercase', color, ...style,
    }}>{children}</div>
  );
}

// ─── Tiny label (Inter caps) ───
function Label({ children, color = JAB.ink3, style = {} }) {
  return (
    <div style={{
      fontFamily: JAB.fontUI, fontSize: 10, letterSpacing: '0.14em',
      textTransform: 'uppercase', color, fontWeight: 600, ...style,
    }}>{children}</div>
  );
}

// ─── Card ──────────────────────────────────────────────────
// variant: 'soft' | 'wash' | 'impact' | 'night' | 'plain'
// Uses base color + inset-shadow inner-glow so the gradient follows
// the BOX shape (not a circle).
function Card({ children, variant = 'soft', radius = 24, padding = 18, style = {}, onClick }) {
  const baseBg = {
    soft:   JAB.bgSoft,
    wash:   JAB.bgWash,
    impact: JAB.bgImpact,
    night:  JAB.bgNight,
    plain:  JAB.surface,
  }[variant];
  const rim = {
    soft:   JAB.rimSoft,
    wash:   JAB.rimWash,
    impact: JAB.rimImpact,
    night:  JAB.rimNight,
    plain:  '',
  }[variant];
  const outer = variant === 'impact' || variant === 'night'
    ? JAB.shadowImpact
    : JAB.shadowCard;
  const boxShadow = rim ? `${rim}, ${outer}` : outer;
  return (
    <div onClick={onClick} style={{
      background: baseBg, borderRadius: radius, padding,
      boxShadow,
      overflow: 'hidden',
      transition: 'transform 140ms cubic-bezier(.5,1.6,.4,1), box-shadow 240ms',
      ...style,
    }}>{children}</div>
  );
}

// ─── StatBar (horizontal progress for live metrics) ───
function StatBar({ label, value, max = 100, unit, accent = false }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ minWidth: 56 }}><Label>{label}</Label></div>
      <div style={{ flex: 1, height: 8, background: JAB.surface3, borderRadius: 999, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: accent ? JAB.red : JAB.ink,
          borderRadius: 999, transition: 'width 240ms cubic-bezier(.22,1,.36,1)',
        }} />
      </div>
      <div style={{
        fontFamily: JAB.fontDisplay, fontSize: 22, letterSpacing: '0.02em',
        color: JAB.ink, minWidth: 56, textAlign: 'right',
        fontVariantNumeric: 'tabular-nums',
      }}>
        {value}{unit ? <span style={{ fontSize: 13, color: JAB.ink3, marginLeft: 3 }}>{unit}</span> : null}
      </div>
    </div>
  );
}

// ─── Chip ───
function Chip({ children, active = false, accent = false, onClick }) {
  let bg = '#fff', color = JAB.ink;
  let boxShadow = `${JAB.insetRim}, ${JAB.shadowCard}`;
  if (active) {
    bg = JAB.ink; color = '#fff';
    boxShadow = '0 6px 16px rgba(10,10,11,0.18)';
  } else if (accent) {
    bg = JAB.redWash; color = JAB.redDeep;
    boxShadow = 'none';
  }
  return (
    <div onClick={onClick} style={{
      fontFamily: JAB.fontDisplay, fontSize: 13, letterSpacing: '0.08em',
      textTransform: 'uppercase', padding: '8px 14px', borderRadius: 999,
      background: bg, color, boxShadow,
      cursor: onClick ? 'pointer' : 'default',
      whiteSpace: 'nowrap',
      transition: 'all 180ms cubic-bezier(.22,1,.36,1)',
    }}>{children}</div>
  );
}

// ─── Primary CTA button ───
function PrimaryButton({ children, onClick, fullWidth = false }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        fontFamily: JAB.fontDisplay, fontSize: 18, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: '#fff', border: 0,
        padding: '16px 28px', borderRadius: 999, cursor: 'pointer',
        background: JAB.red,
        boxShadow: '0 6px 18px rgba(238,0,24,0.22), 0 1px 2px rgba(238,0,24,0.18)',
        width: fullWidth ? '100%' : 'auto',
        transform: pressed ? 'scale(0.97)' : 'scale(1)',
        transition: 'transform 140ms cubic-bezier(.5,1.6,.4,1)',
      }}
    >{children}</button>
  );
}

// ─── Pager dots ───
function PagerDots({ count, active }) {
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{
          height: 6, width: i === active ? 22 : 6,
          borderRadius: 999,
          background: i === active ? JAB.red : '#FFFFFF',
          boxShadow: i === active
            ? '0 2px 6px rgba(238,0,24,0.25), 0 1px 2px rgba(238,0,24,0.18)'
            : '0 1px 2px rgba(15,15,20,0.10), 0 2px 4px rgba(15,15,20,0.06), inset 0 0 0 1px rgba(15,15,20,0.04)',
          transition: 'all 240ms cubic-bezier(.22,1,.36,1)',
        }} />
      ))}
    </div>
  );
}

// ─── Bottom tab bar (Live / Coach / Programs) ───
function BottomTabs({ tabs, active, onChange }) {
  return (
    <div style={{
      position: 'absolute', left: 14, right: 14, bottom: 34, zIndex: 30,
      background: '#fff', borderRadius: 999,
      padding: 6, display: 'flex', gap: 4,
      boxShadow: `${JAB.insetRim}, 0 10px 32px rgba(15,15,20,0.10)`,
    }}>
      {tabs.map((t, i) => {
        const isActive = i === active;
        return (
          <button key={t} onClick={() => onChange(i)} style={{
            flex: 1, border: 0, cursor: 'pointer',
            padding: '12px 8px', borderRadius: 999,
            fontFamily: JAB.fontDisplay, fontSize: 14, letterSpacing: '0.1em',
            textTransform: 'uppercase',
            background: isActive ? JAB.ink : 'transparent',
            color: isActive ? '#fff' : JAB.ink3,
            transition: 'all 240ms cubic-bezier(.22,1,.36,1)',
          }}>{t}</button>
        );
      })}
    </div>
  );
}

// ─── Top app row (logo + actions) ───
function AppHeader({ left, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px', height: 44, marginTop: 6,
    }}>
      <div>{left}</div>
      <div style={{ display: 'flex', gap: 8 }}>{right}</div>
    </div>
  );
}

// ─── Icon button (round, neutral) ───
function IconBtn({ children, onClick, danger = false }) {
  return (
    <button onClick={onClick} style={{
      width: 36, height: 36, borderRadius: 999, border: 0, cursor: 'pointer',
      background: danger ? JAB.red : JAB.surface2,
      color: danger ? '#fff' : JAB.ink2,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: danger ? JAB.shadowImpact : 'none',
    }}>{children}</button>
  );
}

// ─── SwipeStage: horizontal pager with drag + tap, no inertia ───
function SwipeStage({ index, onIndexChange, count, children, height = 600 }) {
  const ref = useRef(null);
  const [drag, setDrag] = useState(0);
  const [width, setWidth] = useState(0);
  const startX = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // measure synchronously on mount
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onDown = (e) => { startX.current = e.clientX; };
  const onMove = (e) => {
    if (startX.current == null) return;
    setDrag(e.clientX - startX.current);
  };
  const onUp = () => {
    if (startX.current == null) return;
    const threshold = width * 0.18;
    if (drag < -threshold && index < count - 1) onIndexChange(index + 1);
    else if (drag > threshold && index > 0) onIndexChange(index - 1);
    setDrag(0);
    startX.current = null;
  };

  const offset = -index * width + drag;
  return (
    <div
      ref={ref}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={onUp}
      style={{
        position: 'relative', overflow: 'hidden', height,
        touchAction: 'pan-y', cursor: startX.current != null ? 'grabbing' : 'grab',
      }}>
      <div style={{
        display: 'flex', height: '100%',
        transform: `translate3d(${offset}px,0,0)`,
        transition: startX.current == null ? 'transform 360ms cubic-bezier(.22,1,.36,1)' : 'none',
      }}>
        {React.Children.map(children, (child, i) => (
          <div style={{ width, flex: '0 0 auto', height: '100%' }}>{child}</div>
        ))}
      </div>
    </div>
  );
}

// ─── Tick counter — snaps to value with brief impact pulse on change ───
function Ticker({ value, size = 88, color = JAB.ink }) {
  const [pulsed, setPulsed] = useState(false);
  const prev = useRef(value);
  useEffect(() => {
    if (prev.current !== value) {
      setPulsed(true);
      const t = setTimeout(() => setPulsed(false), 240);
      prev.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);
  return (
    <div style={{
      display: 'inline-block',
      fontFamily: JAB.fontDisplay, fontSize: size, lineHeight: 1,
      letterSpacing: '-0.01em', color, fontVariantNumeric: 'tabular-nums',
      transform: pulsed ? 'scale(1.04)' : 'scale(1)',
      transformOrigin: 'left center',
      transition: 'transform 240ms cubic-bezier(.5,1.6,.4,1)',
    }}>{value}</div>
  );
}

// ─── Export ───
Object.assign(window, {
  JAB,
  useState, useEffect, useRef, useCallback,
  Pulse, H, Label, Card, StatBar, Chip, PrimaryButton, PagerDots,
  BottomTabs, AppHeader, IconBtn, SwipeStage, Ticker,
});
