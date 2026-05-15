// CoachScreen.jsx — hologram silhouette + action-level coaching feedback

function CoachScreen() {
  const [activeNote, setActiveNote] = useState(0);
  const notes = [
    { id: 'guard',  x: 42, y: 38, title: 'Guard',         tone: 'warn', anim: 'coach-track-guard 4.2s ease-in-out infinite',  msg: 'GUARD DROPPED 6× — KEEP HANDS HIGH.', detail: 'Right hand returns 4cm below jaw. Reset between strikes.' },
    { id: 'hip',    x: 55, y: 62, title: 'Hip rotation',  tone: 'good', anim: 'coach-track-hip 5.6s ease-in-out infinite',    msg: 'HIP DRIVE +12% — STAY ON IT.', detail: 'Strong rotation through the cross. Keep loading the rear hip.' },
    { id: 'stance', x: 48, y: 88, title: 'Stance',        tone: 'warn', anim: 'coach-track-stance 6.4s ease-in-out infinite', msg: 'WEIGHT FORWARD ON LEAD FOOT.', detail: 'Bias 60/40 to lead. Reset weight 40/60 between combos.' },
  ];

  return (
    <div style={{ padding: '0 16px 130px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 4px 6px' }}>
        <div>
          <Label>Round 03 · Replay</Label>
          <H size={26} style={{ marginTop: 4 }}>Form check</H>
        </div>
        <Chip accent>3 notes</Chip>
      </div>

      {/* Hologram silhouette canvas — flat white card, image speaks for itself */}
      <Card variant="soft" padding={0} radius={28} style={{ overflow: 'hidden', position: 'relative', height: 400, background: '#FFFFFF' }}>
        {/* HOLOGRAM GIF — fills the card */}
        <img
          src="../../assets/coach-hologram.gif"
          alt=""
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          }}
        />

        {/* overlay markers — only the active one is visible; it drifts to track its body part */}
        {notes.map((n, i) => {
          const isActive = i === activeNote;
          if (!isActive) return null;
          return (
            <div
              key={n.id}
              style={{
                position: 'absolute', top: `${n.y}%`, left: `${n.x}%`,
                transform: 'translate(-50%,-50%)',
                animation: n.anim,
                zIndex: 3,
                width: 56, height: 56,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                pointerEvents: 'none',
              }}>
              <div style={{
                width: 18, height: 18, borderRadius: 999,
                background: n.tone === 'warn' ? JAB.red : JAB.ink,
                boxShadow: '0 4px 12px rgba(0,0,0,0.25), inset 0 0 0 2px #FFFFFF',
              }} />
            </div>
          );
        })}

        {/* round label */}
        <div style={{
          position: 'absolute', top: 14, left: 14, zIndex: 3,
          padding: '6px 12px', borderRadius: 999,
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.12em',
          color: JAB.ink2,
          boxShadow: '0 1px 3px rgba(15,15,20,0.08)',
        }}>02:48 · MARK 14/18</div>
      </Card>

      {/* Note chips */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
        {notes.map((n, i) => (
          <Chip key={n.id} active={i === activeNote} onClick={() => setActiveNote(i)}>
            {n.title}
          </Chip>
        ))}
      </div>

      {/* Active note detail — achromatic text, red only on the FIX/KEEP DOING label */}
      <Card variant="soft" padding={18} radius={22}>
        <Label color={notes[activeNote].tone === 'warn' ? JAB.red : JAB.ink3}>
          {notes[activeNote].tone === 'warn' ? 'Fix this' : 'Keep doing'}
        </Label>
        <H size={22} color={JAB.ink} style={{ marginTop: 6 }}>
          {notes[activeNote].msg}
        </H>
        <div style={{
          marginTop: 8, fontFamily: JAB.fontUI, fontSize: 14, lineHeight: 1.5,
          color: JAB.ink2,
        }}>
          {notes[activeNote].detail}
        </div>
      </Card>
    </div>
  );
}

window.CoachScreen = CoachScreen;
