import { useApp } from '../AppContext';

const BENEFITS = [
  { icon: '✦', title: 'AI-Powered Cataloging', desc: 'Speak in your language — get a professional product listing' },
  { icon: '◈', title: 'Smart Business Insights', desc: 'Understand demand, price better, and plan with confidence' },
  { icon: '◉', title: 'Direct Market Access', desc: 'Connect with buyers, retailers, and B2B partners across India' },
];

export default function OnboardingScreen() {
  const { setMode } = useApp();

  return (
    <div style={{ minHeight: '100%', background: '#FAF6EE', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }} className="fade-in">
      {/* Background pattern */}
      <div className="pattern-dots" style={{ position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none' }} />

      {/* Hero section */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 28px 24px', position: 'relative' }}>

        {/* Logo mark */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#1E3A1C', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8 2 4 6 4 10c0 4 2 6 4 8l4 4 4-4c2-2 4-4 4-8 0-4-4-8-8-8z" fill="#FAF6EE" opacity="0.9"/>
                <path d="M12 7v6M9 10h6" stroke="#1E3A1C" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-display" style={{ fontSize: 26, fontWeight: 600, color: '#1E3A1C', letterSpacing: -0.5 }}>ShilpSetu</span>
          </div>
          <p style={{ fontSize: 13, color: '#7A7065', letterSpacing: 1.8, textTransform: 'uppercase', fontWeight: 500, paddingLeft: 2 }}>Your Craft. Your Story. Your Market.</p>
        </div>

        {/* Main headline */}
        <h1 className="font-display" style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.15, color: '#2A2520', marginBottom: 16, letterSpacing: -0.8 }}>
          Turn your craft into<br />
          <span style={{ color: '#1E3A1C', fontStyle: 'italic' }}>a business that reaches the world.</span>
        </h1>

        <p style={{ fontSize: 15, color: '#7A7065', lineHeight: 1.65, marginBottom: 36, maxWidth: 320 }}>
          Create professional listings, understand demand, connect with buyers — with AI assistance built for artisans.
        </p>

        {/* Benefits */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
          {BENEFITS.map((b, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 16px', background: 'rgba(30,58,28,0.05)', borderRadius: 12, border: '1px solid rgba(30,58,28,0.08)' }}>
              <span style={{ fontSize: 18, color: '#C4922A', lineHeight: 1, flexShrink: 0, marginTop: 1 }}>{b.icon}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#2A2520', marginBottom: 2 }}>{b.title}</div>
                <div style={{ fontSize: 12.5, color: '#7A7065', lineHeight: 1.5 }}>{b.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative craft pattern element */}
        <div style={{ position: 'absolute', top: 40, right: -20, width: 120, height: 120, opacity: 0.07 }}>
          <svg viewBox="0 0 100 100" fill="none">
            <rect x="10" y="10" width="80" height="80" stroke="#1E3A1C" strokeWidth="2"/>
            <rect x="20" y="20" width="60" height="60" stroke="#1E3A1C" strokeWidth="2" transform="rotate(45 50 50)"/>
            <circle cx="50" cy="50" r="20" stroke="#C4922A" strokeWidth="2"/>
            <circle cx="50" cy="50" r="5" fill="#C4922A"/>
          </svg>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ padding: '0 28px 40px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button
          onClick={() => setMode('artisan')}
          className="tap-active"
          style={{ width: '100%', padding: '16px 24px', background: '#1E3A1C', color: '#FAF6EE', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: 0.2, boxShadow: '0 4px 20px rgba(30,58,28,0.3)' }}
        >
          Start as an Artisan
        </button>
        <button
          onClick={() => setMode('buyer')}
          className="tap-active"
          style={{ width: '100%', padding: '16px 24px', background: 'transparent', color: '#1E3A1C', border: '1.5px solid rgba(30,58,28,0.3)', borderRadius: 14, fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: 0.2 }}
        >
          Explore Crafts
        </button>

        <p style={{ textAlign: 'center', fontSize: 12, color: '#A09585', marginTop: 4 }}>
          Discover 4,000+ artisans across 28 states
        </p>
      </div>
    </div>
  );
}
