// ProgramsScreen.jsx — personalized training program recommendations

function ProgramsScreen() {
  const [selected, setSelected] = useState(0);
  const [filter, setFilter] = useState('All');

  const programs = [
  {
    title: 'Sharpen the Cross',
    tag: 'Power', length: '4 rounds · 12 min',
    reason: 'Cross power +6% this week. Push it further.',
    rounds: ['3min · Heavy cross', '1min · Active rest', '3min · Cross + slip', '1min · Rest', '3min · Cross sprint', '1min · Cooldown'],
    best: true
  },
  {
    title: 'Guard Discipline',
    tag: 'Defense', length: '5 rounds · 15 min',
    reason: 'Guard dropped 6× in last session.',
    rounds: ['3min · Shadow w/ guard', '2min · Slip reps', '3min · Slip + counter', '2min · Recovery', '5min · Mitt sim'],
    best: false
  },
  {
    title: 'Combo Speed Ladder',
    tag: 'Speed', length: '6 rounds · 18 min',
    reason: 'Speed plateaued at 3.0 m/s.',
    rounds: ['2min · 1-2 sprint', '2min · 1-2-3 sprint', '2min · 1-2-3-2 sprint', '2min · Burnout', '2min · Recovery', '2min · Reset reps'],
    best: false
  }];


  const filters = ['All', 'Power', 'Defense', 'Speed', 'Cardio'];
  const list = filter === 'All' ? programs : programs.filter((p) => p.tag === filter);

  return (
    <div style={{ padding: '0 16px 120px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Header */}
      <div style={{ padding: '4px 4px 4px' }}>
        <Label>For you · Mon 14 May</Label>
        <H size={32} style={{ marginTop: 6 }}>Next up</H>
        <div style={{ fontFamily: JAB.fontUI, fontSize: 13, color: JAB.ink3, marginTop: 6, lineHeight: 1.5 }}>
          Tuned to last session's data. Swipe a card up to start.
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginLeft: -2, marginRight: -2, paddingLeft: 2, paddingRight: 2 }}>
        {filters.map((f) =>
        <Chip key={f} active={filter === f} onClick={() => {setFilter(f);setSelected(0);}}>{f}</Chip>
        )}
      </div>

      {/* Featured (selected) program — impact card */}
      {list[selected] && (() => {
        const p = list[selected];
        return (
          <Card variant="impact" padding={22} radius={28}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Label color={JAB.redDeep}>Recommended</Label>
              {p.best &&
              <div style={{
                fontFamily: JAB.fontDisplay, fontSize: 11, letterSpacing: '0.14em',
                padding: '4px 10px', borderRadius: 999,
                background: JAB.ink, color: '#fff'
              }}>BEST FOR YOU</div>
              }
            </div>
            <H size={44} color={JAB.ink} tracking="-0.005em" style={{ marginTop: 12 }}>{p.title}</H>
            <div style={{
              marginTop: 8, fontFamily: JAB.fontDisplay, fontSize: 14, letterSpacing: '0.08em',
              color: JAB.redDeep
            }}>{p.length}</div>
            <div style={{ marginTop: 14, fontFamily: JAB.fontUI, fontSize: 14, color: JAB.ink2, lineHeight: 1.5 }}>
              {p.reason}
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {p.rounds.slice(0, 4).map((r, i) =>
              <div key={i} style={{
                fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.08em',
                padding: '5px 10px', borderRadius: 999,
                background: 'rgba(255,255,255,0.7)',
                boxShadow: 'inset 0 0 0 1px rgba(168,0,15,0.18)',
                color: JAB.redDeep
              }}>{r}</div>
              )}
              {p.rounds.length > 4 &&
              <div style={{
                fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.08em',
                padding: '5px 10px', borderRadius: 999,
                background: 'rgba(255,255,255,0.7)',
                boxShadow: 'inset 0 0 0 1px rgba(168,0,15,0.18)',
                color: JAB.redDeep
              }}>+{p.rounds.length - 4} more</div>
              }
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 10, alignItems: 'center' }}>
              <button style={{
                flex: 1, padding: '14px 18px', borderRadius: 999, border: 0, cursor: 'pointer',
                background: JAB.ink, color: '#fff',
                fontFamily: JAB.fontDisplay, fontSize: 18, letterSpacing: '0.1em', textTransform: 'uppercase',
                boxShadow: '0 4px 12px rgba(0,0,0,0.18)'
              }}>Start program</button>
              <button style={{
                padding: '14px 18px', borderRadius: 999, border: 0, cursor: 'pointer',
                background: 'rgba(255,255,255,0.7)', color: JAB.redDeep,
                fontFamily: JAB.fontDisplay, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase',
                boxShadow: 'inset 0 0 0 1px rgba(168,0,15,0.18)'
              }}>Save</button>
            </div>
          </Card>);

      })()}

      {/* Other programs (compact) */}
      <Label style={{ marginTop: 4 }}>Other for you</Label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {list.map((p, i) => i !== selected &&
        <Card key={p.title} variant="soft" padding={14} radius={20} onClick={() => setSelected(list.indexOf(p))} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <image-slot
              id={`program-${p.title.toLowerCase().replace(/\s+/g, '-')}`}
              shape="rounded"
              radius="14"
              placeholder="Program image"
              style={{ width: 72, height: 72, flex: '0 0 auto' }} />
            
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Chip accent>{p.tag}</Chip>
                  <div style={{ fontFamily: JAB.fontDisplay, fontSize: 12, letterSpacing: '0.1em', color: JAB.ink3 }}>{p.length}</div>
                </div>
                <H size={22} style={{ marginTop: 8 }}>{p.title}</H>
                <div style={{ marginTop: 4, fontFamily: JAB.fontUI, fontSize: 12, color: JAB.ink3, lineHeight: 1.4 }}>
                  {p.reason}
                </div>
              </div>
              <div style={{ ...{
                width: 56, height: 56, borderRadius: 999,
                background: JAB.ink, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: JAB.fontDisplay, fontSize: 44, lineHeight: 1, letterSpacing: '-0.02em',
                paddingBottom: 4, flex: '0 0 auto'
              }, fontFamily: "Helvetica" }}>›</div>
            </div>
          </Card>
        )}
      </div>
    </div>);

}

window.ProgramsScreen = ProgramsScreen;