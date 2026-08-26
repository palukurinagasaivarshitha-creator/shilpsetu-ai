import { useApp } from '../AppContext';
import { getArtisan, getProduct } from '../data';

const C = {
  forest: '#1E3A1C', terra: '#B85C38', gold: '#C4922A',
  ivory: '#FAF6EE', sand: '#EDE4CF', charcoal: '#2A2520', warmGray: '#7A7065', muted: '#E8DFCC',
};

export default function CraftStoryScreen() {
  const { selectedArtisanId, selectedProductId, closeOverlay, openOverlay, toggleFollow, following } = useApp();
  const artisan = getArtisan(selectedArtisanId || '');
  const product = getProduct(selectedProductId || '');
  const isFollowing = artisan ? following.includes(artisan.id) : false;

  if (!artisan) return null;

  return (
    <div className="overlay-enter" style={{ background: C.ivory, minHeight: '100%' }}>
      {/* Hero image */}
      <div style={{ position: 'relative', height: 260 }}>
        <img src={artisan.coverImage} alt={artisan.name} style={{ width: '100%', height: '100%', objectFit: 'cover', background: C.sand }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.7) 100%)' }} />
        <button onClick={closeOverlay} style={{ position: 'absolute', top: 16, left: 16, width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.85)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.charcoal} strokeWidth="2.2" strokeLinecap="round"><polyline points="15,18 9,12 15,6"/></svg>
        </button>
        <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 6 }}>Craft Story</div>
          <h1 className="font-display" style={{ fontSize: 26, fontWeight: 600, color: 'white', margin: 0, lineHeight: 1.2, letterSpacing: -0.5 }}>Meet the hands behind the craft.</h1>
        </div>
      </div>

      <div style={{ padding: '24px 20px' }}>
        {/* Artisan identity */}
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20 }}>
          <img src={artisan.avatar} alt={artisan.name} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', background: C.sand, border: '3px solid rgba(196,146,42,0.4)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: C.charcoal }}>{artisan.name}</div>
            <div style={{ fontSize: 13, color: C.warmGray }}>📍 {artisan.clusterLocation}</div>
            <div style={{ fontSize: 12.5, color: C.warmGray }}>{artisan.yearsOfCraft} years of craftsmanship</div>
          </div>
          <button onClick={() => toggleFollow(artisan.id)} className="tap-active" style={{ padding: '9px 16px', background: isFollowing ? C.sand : C.forest, color: isFollowing ? C.charcoal : 'white', border: isFollowing ? '1.5px solid rgba(0,0,0,0.15)' : 'none', borderRadius: 10, fontSize: 13.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
            {isFollowing ? '✓ Following' : '+ Follow'}
          </button>
        </div>

        {/* Heritage badge */}
        <div style={{ background: 'rgba(196,146,42,0.1)', border: '1px solid rgba(196,146,42,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 4 }}>Craft Heritage</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.charcoal }}>{artisan.heritage}</div>
        </div>

        {/* Story */}
        <div style={{ marginBottom: 24 }}>
          <h2 className="font-display" style={{ fontSize: 20, fontWeight: 600, color: C.charcoal, marginBottom: 12, letterSpacing: -0.3, lineHeight: 1.3 }}>Who made it, and how?</h2>
          <p style={{ fontSize: 14.5, color: C.charcoal, lineHeight: 1.8, marginBottom: 16 }}>{artisan.story}</p>
        </div>

        {/* Craft details */}
        <div style={{ background: 'white', borderRadius: 16, padding: '18px', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: C.charcoal, margin: '0 0 14px' }}>The Technique</h3>
          {[
            ['Traditional Technique', artisan.technique],
            ['Materials Used', artisan.materials.join(', ')],
            ['Region of Origin', artisan.region],
            ['Years of Practice', `${artisan.yearsOfCraft} years`],
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: 12.5, color: C.warmGray, minWidth: 100, fontWeight: 600, paddingTop: 2 }}>{l}</span>
              <span style={{ fontSize: 13.5, color: C.charcoal, fontWeight: 600, flex: 1, lineHeight: 1.4 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* What makes it special */}
        <div style={{ background: 'linear-gradient(135deg, #1E3A1C, #2D5A27)', borderRadius: 16, padding: '20px', marginBottom: 20, color: 'white', position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-diamond" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
          <div style={{ position: 'relative' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 12px', opacity: 0.9 }}>What makes it special?</h3>
            <ul style={{ padding: '0 0 0 18px', margin: 0, fontSize: 14, lineHeight: 1.8, opacity: 0.9 }}>
              <li>Each piece is entirely handmade — no machines involved</li>
              <li>Traditional dyeing techniques passed down through generations</li>
              <li>GI-tagged craft with verified regional origin</li>
              <li>Supports a community of {artisan.productsCount}+ artisan households</li>
            </ul>
          </div>
        </div>

        {product && (
          <button onClick={() => openOverlay('product-detail', { productId: product.id, artisanId: artisan.id })} className="tap-active" style={{ width: '100%', padding: '15px', background: C.terra, color: 'white', border: 'none', borderRadius: 13, fontSize: 15.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
            View Product — ₹{product.price.toLocaleString('en-IN')} →
          </button>
        )}
      </div>
    </div>
  );
}
