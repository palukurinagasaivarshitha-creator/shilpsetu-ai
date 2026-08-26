import { ReactElement } from 'react';
import { useApp } from '../AppContext';
import { BuyerTab, ArtisanTab } from '../types';

const BUYER_TABS: { id: BuyerTab; label: string; icon: (active: boolean) => ReactElement }[] = [
  {
    id: 'home',
    label: 'Home',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? '#1E3A1C' : 'none'} stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9,22 9,12 15,12 15,22" />
      </svg>
    ),
  },
  {
    id: 'explore',
    label: 'Explore',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    id: 'following',
    label: 'Following',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? '#1E3A1C' : 'none'} stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? '#1E3A1C' : 'none'} stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

const ARTISAN_TABS: { id: ArtisanTab; label: string; icon: (active: boolean) => ReactElement }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" fill={a ? '#1E3A1C' : 'none'} />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'add-product',
    label: 'Add',
    icon: (a) => (
      <div style={{ width: 42, height: 42, borderRadius: '50%', background: a ? '#1E3A1C' : '#2D5A27', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: -10, boxShadow: '0 4px 14px rgba(30,58,28,0.35)' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>
    ),
  },
  {
    id: 'store',
    label: 'Store',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" fill={a ? 'rgba(30,58,28,0.12)' : 'none'} />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" fill={a ? 'rgba(30,58,28,0.12)' : 'none'} />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={a ? '#1E3A1C' : '#7A7065'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const { mode, buyerTab, artisanTab, setBuyerTab, setArtisanTab, cartItems, openOverlay } = useApp();

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  if (mode === 'buyer') {
    return (
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', background: '#FAF6EE', paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {cartCount > 0 && (
          <button
            onClick={() => openOverlay('cart')}
            style={{ position: 'absolute', bottom: 76, right: 16, background: '#1E3A1C', color: '#FAF6EE', borderRadius: 24, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'inherit', boxShadow: '0 4px 16px rgba(30,58,28,0.3)', zIndex: 10 }}
            className="tap-active"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.96-1.61L23 6H6" />
            </svg>
            <span>{cartCount}</span>
          </button>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: 8, paddingBottom: 8 }}>
          {BUYER_TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setBuyerTab(tab.id)}
              className="tap-active"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: '4px 10px', minWidth: 56 }}
            >
              {tab.icon(buyerTab === tab.id)}
              <span style={{ fontSize: 10, fontWeight: buyerTab === tab.id ? 600 : 400, color: buyerTab === tab.id ? '#1E3A1C' : '#7A7065', fontFamily: 'Outfit, sans-serif', letterSpacing: 0.2 }}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'artisan') {
    return (
      <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', background: '#FAF6EE', paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', paddingTop: 8, paddingBottom: 8 }}>
          {ARTISAN_TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setArtisanTab(tab.id)}
              className="tap-active"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: tab.id === 'add-product' ? '0 10px' : '4px 10px', minWidth: 56 }}
            >
              {tab.icon(artisanTab === tab.id)}
              {tab.id !== 'add-product' && (
                <span style={{ fontSize: 10, fontWeight: artisanTab === tab.id ? 600 : 400, color: artisanTab === tab.id ? '#1E3A1C' : '#7A7065', fontFamily: 'Outfit, sans-serif', letterSpacing: 0.2 }}>
                  {tab.label}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
