import { useApp } from '../AppContext';

const C = {
  forest: '#1E3A1C', terra: '#B85C38', gold: '#C4922A',
  ivory: '#FAF6EE', sand: '#EDE4CF', charcoal: '#2A2520', warmGray: '#7A7065', muted: '#E8DFCC',
};

const NOTIFS = [
  { icon: '👤', text: 'Ananya Menon followed your store.', time: '2 min ago', type: 'follow' },
  { icon: '👁', text: 'Your Pochampally Ikat Saree received 12 new views today.', time: '18 min ago', type: 'view' },
  { icon: '📩', text: 'New B2B enquiry from Craftopia Retail, Delhi.', time: '1 hr ago', type: 'enquiry' },
  { icon: '📈', text: 'Your listing readiness improved to 96%! Add dimensions to reach 100%.', time: '3 hr ago', type: 'insight' },
  { icon: '🔥', text: 'Demand for cotton handloom products is rising in Bengaluru and Hyderabad.', time: '5 hr ago', type: 'demand' },
  { icon: '🤝', text: 'New collaboration opportunity: Designer looking for handloom artisan partners.', time: '1 day ago', type: 'collab' },
  { icon: '🧵', text: 'Meera Handlooms added a new product: Indigo Dupatta.', time: '2 days ago', type: 'new-product' },
  { icon: '⭐', text: 'A buyer left a 5-star review on your Cotton Saree.', time: '3 days ago', type: 'review' },
];

const TYPE_COLORS: Record<string, string> = {
  follow: C.forest,
  view: '#2D5A27',
  enquiry: C.terra,
  insight: C.gold,
  demand: '#B85C38',
  collab: '#6B4F8A',
  'new-product': C.forest,
  review: C.gold,
};

export default function NotificationsScreen() {
  const { closeOverlay } = useApp();

  return (
    <div className="overlay-enter" style={{ background: C.ivory, minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={closeOverlay} style={{ width: 38, height: 38, borderRadius: '50%', background: C.sand, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.charcoal} strokeWidth="2.2" strokeLinecap="round"><polyline points="15,18 9,12 15,6"/></svg>
        </button>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: C.charcoal, margin: 0 }}>Notifications</h1>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {NOTIFS.map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, padding: '14px 16px', background: i < 3 ? 'white' : 'transparent', borderRadius: 14, border: i < 3 ? '1px solid rgba(0,0,0,0.06)' : 'none', marginBottom: 4, alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: `${TYPE_COLORS[n.type]}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0, border: `1px solid ${TYPE_COLORS[n.type]}28` }}>
                {n.icon}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13.5, color: C.charcoal, lineHeight: 1.5, margin: '0 0 4px' }}>{n.text}</p>
                <span style={{ fontSize: 11.5, color: C.warmGray }}>{n.time}</span>
              </div>
              {i < 3 && <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.forest, marginTop: 6, flexShrink: 0 }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
