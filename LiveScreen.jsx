// TrainingScreen.jsx — real-time training data readout
// Metrics: Punch Count, Left Straight Power, Right Straight Power,
// Intensity Score, Speed.

function LiveScreen({ live = true }) {
  // simulated live data
  const [t, setT] = useState(168); // 2:48
  const [punches, setPunches] = useState(147);
  const [leftPow, setLeftPow] = useState(386);
  const [rightPow, setRightPow] = useState(442);
  const [intensity, setIntensity] = useState(78);
  const [speed, setSpeed] = useState(3.2);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      setT(v => v + 1);
      if (Math.random() < 0.55) {
        setPunches(v => v + 1);
        if (Math.random() < 0.5) setLeftPow(v => Math.max(320, Math.min(460, v + Math.round((Math.random() - 0.45) * 18))));
        else                     setRightPow(v => Math.max(360, Math.min(498, v + Math.round((Math.random() - 0.45) * 22))));
        setSpeed(v => Math.max(2.4, Math.min(4.2, +(v + (Math.random() - 0.5) * 0.3).toFixed(1))));
        setIntensity(v => Math.max(40, Math.min(99, v + Math.round((Math.random() - 0.45) * 6))));
      }
    }, 900);
    return () => clearInterval(id);
  }, [live]);

  const mm = String(Math.floor(t / 60)).padStart(2, '0');
  const ss = String(t % 60).padStart(2, '0');

  // Card text colors — center is now LIGHT pink, so dark text reads best in the middle
  const onImpactText = JAB.ink;
  const onImpactMuted = JAB.redDeep;

  // Helper: a small stat tile (used in the 2x2 grid)
  function StatTile({ label, value, unit, sub, accent = false, variant = 'soft' }) {
    const labelColor = variant === 'impact' ? onImpactMuted : JAB.ink3;
    const valueColor = variant === 'impact' ? onImpactText : JAB.ink;
    const unitColor  = variant === 'impact' ? onImpactMuted : JAB.ink3;
    return (
      <Card variant={variant} padding={16} radius={22}>
        <Label color={labelColor} style={{ lineHeight: 1.3 }}>{label}</Label>
        <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 12 }}>
          <Ticker value={value} size={42} color={valueColor} />
          {unit && (
            <div style={{
              fontFamily: JAB.fontDisplay, fontSize: 12, color: unitColor,
              letterSpacing: '0.06em', marginLeft: 8, lineHeight: 1,
            }}>{unit}</div>
          )}
        </div>
        {sub && (
          <div style={{
            fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.08em',
            color: accent ? JAB.red : (variant === 'impact' ? onImpactMuted : JAB.ink3),
            marginTop: 6,
          }}>{sub}</div>
        )}
      </Card>
    );
  }

  return (
    <div style={{ padding: '0 16px 130px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top status row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 4px 8px' }}>
        <Pulse label="Live · Round 03" />
        <div style={{ fontFamily: JAB.fontMono, fontSize: 12, color: JAB.ink3, letterSpacing: '0.04em' }}>
          {mm}:{ss}
        </div>
      </div>

      {/* Hero impact card — PUNCH COUNT */}
      <Card variant="impact" padding={22} radius={28}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Label color={onImpactMuted}>Punch Count</Label>
          <div style={{
            fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.14em',
            color: onImpactMuted,
          }}>THIS ROUND</div>
        </div>
        <div style={{ marginTop: 10, textAlign: 'center' }}>
          <Ticker value={punches} size={120} color={onImpactText} />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{
            padding: '5px 10px', borderRadius: 999,
            background: 'rgba(255,255,255,0.55)',
            boxShadow: 'inset 0 0 0 1px rgba(168,0,15,0.18)',
            fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.1em', color: JAB.redDeep,
          }}>NEW PB · +12</div>
          <div style={{
            padding: '5px 10px', borderRadius: 999,
            background: 'rgba(255,255,255,0.55)',
            boxShadow: 'inset 0 0 0 1px rgba(168,0,15,0.18)',
            fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.1em', color: JAB.redDeep,
          }}>STREAK · 4 DAYS</div>
        </div>
      </Card>

      {/* 2-column grid — straights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <StatTile label="Left Straight" value={leftPow} unit="LBS" sub="PEAK 432" accent />
        <StatTile label="Right Straight" value={rightPow} unit="LBS" sub="PEAK 482" accent />
      </div>

      {/* 2-column grid — intensity + speed */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <StatTile label="Intensity Score" value={intensity} unit="/100" sub="AVG 72" />
        <StatTile label="Speed" value={speed} unit="M/S" sub="AVG 3.0" />
      </div>

      {/* Live output bars — flat dark, no gradient */}
      <Card variant="night" padding={18} radius={22} style={{ background: JAB.ink }}>
        <Label color="rgba(255,255,255,0.6)" style={{ marginBottom: 14 }}>Live Output</Label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <StatBarLite label="L · Power" value={leftPow} max={500} unit="LB" />
          <StatBarLite label="R · Power" value={rightPow} max={500} unit="LB" />
          <StatBarLite label="Intensity" value={intensity} max={100} unit="" />
        </div>
      </Card>
    </div>
  );
}

// Dark-variant of StatBar for use on night card
function StatBarLite({ label, value, max, unit }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ minWidth: 76, fontFamily: JAB.fontUI, fontSize: 10, color: 'rgba(255,255,255,0.55)',
                    letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
      <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: JAB.red, borderRadius: 999,
                      transition: 'width 240ms cubic-bezier(.22,1,.36,1)' }} />
      </div>
      <div style={{ fontFamily: JAB.fontDisplay, fontSize: 18, color: '#fff', minWidth: 50,
                    textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
        {value}{unit ? <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginLeft: 3 }}>{unit}</span> : null}
      </div>
    </div>
  );
}

window.LiveScreen = LiveScreen;
