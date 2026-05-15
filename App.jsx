// App.jsx — root composition. Loaded last.

const TABS = ['Training', 'Coach', 'Programs'];
const SCREEN_LABELS = ['01 Training', '02 Coach', '03 Programs'];

function GearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>
    </svg>
  );
}

function StopIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>;
}

function MoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.8"/>
      <circle cx="12" cy="12" r="1.8"/>
      <circle cx="12" cy="19" r="1.8"/>
    </svg>
  );
}

function App() {
  const [tab, setTab] = useState(0);
  const PHONE_W = 390;
  const PHONE_H = 844;
  const CONTENT_H = PHONE_H - 54 - 110;

  return (
    <div className="frame-wrap">
      <IOSDevice width={PHONE_W} height={PHONE_H}>
        <div style={{ paddingTop: 50 }}>
          <AppHeader
            left={
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img src="../../assets/boxon-symbol.png" alt="" style={{ height: 24 }}/>
                <img src="../../assets/boxon-wordmark.png" alt="BOX:ON" style={{ height: 18 }}/>
              </div>
            }
            right={<IconBtn><GearIcon /></IconBtn>}
          />
        </div>

        <div style={{ padding: '10px 0 6px' }}>
          <PagerDots count={3} active={tab} />
        </div>

        <div data-screen-label={SCREEN_LABELS[tab]}>
          <SwipeStage index={tab} onIndexChange={setTab} count={3} height={CONTENT_H}>
            <div style={{ height: '100%', overflowY: 'auto' }} className="ios-content">
              <LiveScreen />
            </div>
            <div style={{ height: '100%', overflowY: 'auto' }} className="ios-content">
              <CoachScreen />
            </div>
            <div style={{ height: '100%', overflowY: 'auto' }} className="ios-content">
              <ProgramsScreen />
            </div>
          </SwipeStage>
        </div>

        <BottomTabs tabs={TABS} active={tab} onChange={setTab} />
      </IOSDevice>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
