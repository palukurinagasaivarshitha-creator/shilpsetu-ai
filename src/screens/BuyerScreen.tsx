import { useState } from 'react';
import { useApp } from '../AppContext';
import { PRODUCTS, ARTISANS, CATEGORIES, BUYER_ORDERS, getArtisan, getProduct } from '../data';
import { Product } from '../types';

const C = {
  forest: '#1E3A1C',
  forestMid: '#2D5A27',
  terra: '#B85C38',
  gold: '#C4922A',
  ivory: '#FAF6EE',
  sand: '#EDE4CF',
  charcoal: '#2A2520',
  warmGray: '#7A7065',
  muted: '#E8DFCC',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ color: C.gold, fontSize: 12, letterSpacing: 1 }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
    </span>
  );
}

function ProductCard({ product, compact }: { product: Product; compact?: boolean }) {
  const { toggleWishlist, wishlist, openOverlay } = useApp();
  const artisan = getArtisan(product.artisanId);
  const wished = wishlist.includes(product.id);

  return (
    <div
      className="product-card"
      onClick={() => openOverlay('product-detail', { productId: product.id })}
      style={{ background: 'white', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', border: '1px solid rgba(0,0,0,0.06)', flexShrink: 0, width: compact ? 160 : '100%' }}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: compact ? 140 : 180, objectFit: 'cover', background: C.sand }}
        />
        {product.isTrending && (
          <span style={{ position: 'absolute', top: 8, left: 8, background: C.terra, color: 'white', fontSize: 10, fontWeight: 600, borderRadius: 6, padding: '3px 7px', letterSpacing: 0.5 }}>TRENDING</span>
        )}
        {product.isNew && (
          <span style={{ position: 'absolute', top: 8, left: 8, background: C.forest, color: 'white', fontSize: 10, fontWeight: 600, borderRadius: 6, padding: '3px 7px', letterSpacing: 0.5 }}>NEW</span>
        )}
        <button
          onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{ position: 'absolute', top: 8, right: 8, width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}
        >
          {wished ? '♥' : '♡'}
        </button>
      </div>
      <div style={{ padding: compact ? '10px 10px 12px' : '12px 14px 14px' }}>
        <div style={{ fontSize: compact ? 12.5 : 13.5, fontWeight: 600, color: C.charcoal, lineHeight: 1.3, marginBottom: 4 }}>{product.name}</div>
        <div style={{ fontSize: compact ? 14 : 16, fontWeight: 700, color: C.forest, marginBottom: 4 }}>₹{product.price.toLocaleString('en-IN')}</div>
        {!compact && (
          <>
            <div style={{ fontSize: 11.5, color: C.warmGray, marginBottom: 3 }}>{artisan?.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 11, color: C.warmGray }}>📍 {product.location}</div>
              <StarRating rating={product.rating} />
            </div>
          </>
        )}
        {compact && (
          <div style={{ fontSize: 11, color: C.warmGray }}>📍 {product.location}</div>
        )}
      </div>
    </div>
  );
}

function HomeTab() {
  const { openOverlay } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'all' || p.craftType.toLowerCase().includes(activeCategory) || p.category.toLowerCase().includes(activeCategory);
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.craftType.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const trending = PRODUCTS.filter(p => p.isTrending);

  return (
    <div>
      {/* Header */}
      <div style={{ padding: '20px 20px 0', background: C.ivory }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 28, height: 28, borderRadius: 7, background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2C8 2 4 6 4 10c0 4 2 6 4 8l4 4 4-4c2-2 4-4 4-8 0-4-4-8-8-8z" fill="#FAF6EE" opacity="0.9"/></svg>
              </div>
              <span className="font-display" style={{ fontSize: 20, fontWeight: 600, color: C.forest, letterSpacing: -0.3 }}>ShilpSetu</span>
            </div>
            <div style={{ fontSize: 12, color: C.warmGray, marginTop: 2 }}>📍 Hyderabad, Telangana</div>
          </div>
          <button onClick={() => openOverlay('notifications')} style={{ position: 'relative', background: C.sand, border: 'none', cursor: 'pointer', width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.charcoal} strokeWidth="1.8" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
            <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: '50%', background: C.terra, border: '1.5px solid white' }} />
          </button>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 16 }}>
          <svg style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.warmGray} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products, crafts or artisans…"
            style={{ width: '100%', padding: '12px 14px 12px 38px', borderRadius: 12, border: '1.5px solid rgba(0,0,0,0.1)', background: 'white', fontSize: 14, color: C.charcoal, fontFamily: 'inherit', outline: 'none' }}
          />
        </div>

        {/* Categories */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 16 }} className="scroll-x">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="tap-active"
              style={{ flexShrink: 0, padding: '7px 14px', borderRadius: 20, border: activeCategory === cat.id ? 'none' : '1.5px solid rgba(0,0,0,0.1)', background: activeCategory === cat.id ? C.forest : 'white', color: activeCategory === cat.id ? 'white' : C.charcoal, fontSize: 12.5, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0 20px 24px', background: C.ivory }}>

        {/* Trending */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: C.charcoal, margin: 0 }}>Trending Near You</h2>
            <span style={{ fontSize: 12.5, color: C.forest, fontWeight: 600, cursor: 'pointer' }}>See all →</span>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }} className="scroll-x">
            {trending.map(p => <ProductCard key={p.id} product={p} compact />)}
          </div>
        </div>

        {/* Popular Artisans */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: C.charcoal, margin: 0 }}>Popular Artisans</h2>
            <span style={{ fontSize: 12.5, color: C.forest, fontWeight: 600, cursor: 'pointer' }}>See all →</span>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }} className="scroll-x">
            {ARTISANS.slice(0, 4).map(a => (
              <button
                key={a.id}
                onClick={() => openOverlay('artisan-profile', { artisanId: a.id })}
                className="tap-active"
                style={{ flexShrink: 0, background: 'white', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 14, padding: '14px 16px', textAlign: 'center', cursor: 'pointer', width: 130 }}
              >
                <img src={a.avatar} alt={a.name} style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', background: C.sand, marginBottom: 8, border: '2px solid rgba(196,146,42,0.3)' }} />
                <div style={{ fontSize: 12, fontWeight: 600, color: C.charcoal, marginBottom: 2, lineHeight: 1.3 }}>{a.name}</div>
                <div style={{ fontSize: 11, color: C.warmGray }}>{a.followers} followers</div>
              </button>
            ))}
          </div>
        </div>

        {/* Main product grid */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: C.charcoal, margin: 0 }}>
              {search ? `Results for "${search}"` : 'Discover Indian Craft'}
            </h2>
            <span style={{ fontSize: 12, color: C.warmGray }}>{filtered.length} products</span>
          </div>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: C.warmGray }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
              <div style={{ fontSize: 14 }}>No products found</div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} compact />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const FILTERS = ['All', 'Cotton', 'Silk', 'Terracotta', 'Pashmina', 'Handmade', 'Under ₹1,000', '₹1k–₹5k', 'Above ₹5k'];
const SORT_OPTIONS = ['Recommended', 'Trending', 'Newest', 'Most Loved', 'Price ↑', 'Price ↓'];

function ExploreTab() {
  const { openOverlay } = useApp();
  const [activeFilter, setActiveFilter] = useState('All');
  const [sort, setSort] = useState('Recommended');
  const [search, setSearch] = useState('');
  const [showSort, setShowSort] = useState(false);

  const filterProducts = () => {
    let list = [...PRODUCTS];
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.craftType.toLowerCase().includes(search.toLowerCase()) || p.material.toLowerCase().includes(search.toLowerCase()));
    if (activeFilter === 'Cotton') list = list.filter(p => p.material.toLowerCase().includes('cotton'));
    if (activeFilter === 'Silk') list = list.filter(p => p.material.toLowerCase().includes('silk') || p.material.toLowerCase().includes('pashmina'));
    if (activeFilter === 'Terracotta') list = list.filter(p => p.material.toLowerCase().includes('clay') || p.craftType.toLowerCase().includes('pottery'));
    if (activeFilter === 'Pashmina') list = list.filter(p => p.material.toLowerCase().includes('pashmina'));
    if (activeFilter === 'Handmade') list = list.filter(p => p.material.toLowerCase().includes('hand'));
    if (activeFilter === 'Under ₹1,000') list = list.filter(p => p.price < 1000);
    if (activeFilter === '₹1k–₹5k') list = list.filter(p => p.price >= 1000 && p.price <= 5000);
    if (activeFilter === 'Above ₹5k') list = list.filter(p => p.price > 5000);
    if (sort === 'Price ↑') list.sort((a, b) => a.price - b.price);
    if (sort === 'Price ↓') list.sort((a, b) => b.price - a.price);
    if (sort === 'Most Loved') list.sort((a, b) => b.wishlistCount - a.wishlistCount);
    if (sort === 'Trending') list.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
    if (sort === 'Newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  };

  const products = filterProducts();

  return (
    <div>
      <div style={{ padding: '20px 20px 0', background: C.ivory, position: 'sticky', top: 0, zIndex: 5 }}>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, margin: '0 0 14px', letterSpacing: -0.4 }}>Explore Crafts</h1>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={C.warmGray} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products, artisans or crafts…" style={{ width: '100%', padding: '11px 12px 11px 36px', borderRadius: 11, border: '1.5px solid rgba(0,0,0,0.1)', background: 'white', fontSize: 13.5, color: C.charcoal, fontFamily: 'inherit', outline: 'none' }} />
        </div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 14 }} className="scroll-x">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} className="tap-active" style={{ flexShrink: 0, padding: '6px 14px', borderRadius: 20, border: activeFilter === f ? 'none' : '1.5px solid rgba(0,0,0,0.1)', background: activeFilter === f ? C.forest : 'white', color: activeFilter === f ? 'white' : C.charcoal, fontSize: 12.5, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
              {f}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12 }}>
          <span style={{ fontSize: 13, color: C.warmGray }}>{products.length} products found</span>
          <div style={{ position: 'relative' }}>
            <button onClick={() => setShowSort(v => !v)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', border: '1.5px solid rgba(0,0,0,0.1)', borderRadius: 10, padding: '6px 12px', fontSize: 12.5, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="17" y1="6" x2="3" y2="6"/><line x1="17" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
              {sort}
            </button>
            {showSort && (
              <div style={{ position: 'absolute', right: 0, top: '110%', background: 'white', borderRadius: 12, border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', zIndex: 10, minWidth: 160, overflow: 'hidden' }}>
                {SORT_OPTIONS.map(s => (
                  <button key={s} onClick={() => { setSort(s); setShowSort(false); }} style={{ display: 'block', width: '100%', padding: '11px 16px', textAlign: 'left', background: sort === s ? 'rgba(30,58,28,0.06)' : 'none', border: 'none', fontSize: 13.5, color: sort === s ? C.forest : C.charcoal, fontWeight: sort === s ? 600 : 400, cursor: 'pointer', fontFamily: 'inherit' }}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div style={{ padding: '0 20px 24px', background: C.ivory }}>
        {products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: C.warmGray }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🧵</div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>No results found</div>
            <div style={{ fontSize: 13 }}>Try a different filter or search</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {products.map(p => <ProductCard key={p.id} product={p} compact />)}
          </div>
        )}
      </div>
    </div>
  );
}

function FollowingTab() {
  const { following, openOverlay } = useApp();
  const followedArtisans = ARTISANS.filter(a => following.includes(a.id));

  if (followedArtisans.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70%', padding: 32, textAlign: 'center', color: C.warmGray }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🧵</div>
        <h2 className="font-display" style={{ fontSize: 22, color: C.charcoal, marginBottom: 8 }}>Follow artisans you love</h2>
        <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>When you follow an artisan, their new products and updates will appear here.</p>
        <button onClick={() => {}} style={{ padding: '12px 24px', background: C.forest, color: 'white', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Discover Artisans</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px 20px 24px', background: C.ivory }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, margin: 0, letterSpacing: -0.4 }}>Following</h1>
        <span style={{ fontSize: 13, color: C.warmGray }}>{followedArtisans.length} artisans</span>
      </div>
      <p style={{ fontSize: 13, color: C.warmGray, marginBottom: 20 }}>New updates from artisans you follow</p>

      <div style={{ background: 'rgba(30,58,28,0.06)', borderRadius: 12, padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 20 }}>✦</span>
        <span style={{ fontSize: 13.5, color: C.forest, fontWeight: 500 }}>3 new products added this week by artisans you follow</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {followedArtisans.map(artisan => {
          const artisanProducts = PRODUCTS.filter(p => p.artisanId === artisan.id).slice(0, 2);
          return (
            <div key={artisan.id} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px 12px' }}>
                <img src={artisan.avatar} alt={artisan.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', background: C.sand, border: '2px solid rgba(196,146,42,0.3)' }} onClick={() => openOverlay('artisan-profile', { artisanId: artisan.id })} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.charcoal }}>{artisan.name}</div>
                  <div style={{ fontSize: 12, color: C.warmGray }}>📍 {artisan.location} · {artisan.productsCount} products</div>
                </div>
                <span style={{ fontSize: 11.5, color: C.warmGray }}>2d ago</span>
              </div>
              <div style={{ paddingLeft: 16, paddingRight: 16, paddingBottom: 4 }}>
                <span style={{ fontSize: 12, background: 'rgba(30,58,28,0.08)', color: C.forest, borderRadius: 6, padding: '3px 8px', fontWeight: 500 }}>New products added</span>
              </div>
              <div style={{ display: 'flex', gap: 10, padding: '12px 16px 16px', overflowX: 'auto' }} className="scroll-x">
                {artisanProducts.map(p => (
                  <button key={p.id} onClick={() => openOverlay('product-detail', { productId: p.id })} className="tap-active" style={{ flexShrink: 0, background: 'none', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 10, overflow: 'hidden', width: 120, cursor: 'pointer', textAlign: 'left' }}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: 80, objectFit: 'cover', background: C.sand }} />
                    <div style={{ padding: '7px 8px' }}>
                      <div style={{ fontSize: 11.5, fontWeight: 600, color: C.charcoal, lineHeight: 1.3, marginBottom: 2 }}>{p.name}</div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: C.forest }}>₹{p.price.toLocaleString('en-IN')}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  pending: { bg: 'rgba(196,146,42,0.12)', color: '#8B6A0F' },
  processing: { bg: 'rgba(30,58,28,0.1)', color: C.forest },
  shipped: { bg: 'rgba(74,124,66,0.12)', color: '#2D5A27' },
  delivered: { bg: 'rgba(0,0,0,0.06)', color: '#4A4540' },
};

function BuyerOrdersTab() {
  return (
    <div style={{ padding: '20px 20px 24px', background: C.ivory }}>
      <h1 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, marginBottom: 20, letterSpacing: -0.4 }}>My Orders</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {BUYER_ORDERS.map(order => {
          const product = getProduct(order.productId);
          const artisan = getArtisan(order.artisanId);
          if (!product || !artisan) return null;
          const s = STATUS_COLORS[order.status];
          return (
            <div key={order.id} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ display: 'flex', gap: 14, padding: '16px' }}>
                <img src={product.image} alt={product.name} style={{ width: 70, height: 70, borderRadius: 10, objectFit: 'cover', background: C.sand, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.charcoal, marginBottom: 3, lineHeight: 1.3 }}>{product.name}</div>
                  <div style={{ fontSize: 12, color: C.warmGray, marginBottom: 6 }}>by {artisan.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: C.forest }}>₹{order.total.toLocaleString('en-IN')}</span>
                    <span style={{ fontSize: 11.5, fontWeight: 600, borderRadius: 6, padding: '3px 9px', background: s.bg, color: s.color, textTransform: 'capitalize' }}>{order.status}</span>
                  </div>
                </div>
              </div>
              <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: C.warmGray }}>{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <button style={{ fontSize: 12.5, color: C.forest, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>Track Order →</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BuyerProfileTab() {
  const { setMode, following } = useApp();
  return (
    <div style={{ background: C.ivory, minHeight: '100%' }}>
      <div style={{ background: C.forest, padding: '32px 24px 28px', position: 'relative', overflow: 'hidden' }}>
        <div className="pattern-dots" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
        <div style={{ position: 'relative' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: C.sand, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14, fontSize: 28, border: '3px solid rgba(196,146,42,0.4)' }}>🧑</div>
          <h2 style={{ color: 'white', fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>Arjun Mehta</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, margin: 0 }}>arjun.mehta@email.com · Hyderabad</p>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24 }}>
          {[['Orders', '3'], ['Following', String(following.length)], ['Wishlist', '6']].map(([label, val]) => (
            <div key={label} style={{ background: 'white', borderRadius: 12, padding: '14px 12px', textAlign: 'center', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.forest }}>{val}</div>
              <div style={{ fontSize: 12, color: C.warmGray }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Mode switch */}
        <div style={{ background: 'white', borderRadius: 16, border: '1.5px solid rgba(30,58,28,0.2)', padding: '18px 20px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10 }}>Switch Account Mode</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1, padding: '12px', borderRadius: 10, background: 'rgba(30,58,28,0.06)', border: '1.5px solid rgba(30,58,28,0.2)', textAlign: 'center' }}>
              <div style={{ fontSize: 16, marginBottom: 4 }}>🛍</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: C.forest }}>Buyer</div>
              <div style={{ fontSize: 11, color: C.warmGray }}>Current</div>
            </div>
            <button onClick={() => setMode('artisan')} className="tap-active" style={{ flex: 1, padding: '12px', borderRadius: 10, background: 'none', border: '1.5px solid rgba(0,0,0,0.1)', textAlign: 'center', cursor: 'pointer', fontFamily: 'inherit' }}>
              <div style={{ fontSize: 16, marginBottom: 4 }}>🧵</div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: C.charcoal }}>Artisan</div>
              <div style={{ fontSize: 11, color: C.warmGray }}>Switch →</div>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: 'white', borderRadius: 16, border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          {['My Addresses', 'Payment Methods', 'Notifications', 'Language & Region', 'Privacy & Data', 'Help & Support'].map(item => (
            <button key={item} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 18px', background: 'none', border: 'none', borderBottom: '1px solid rgba(0,0,0,0.05)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 14, color: C.charcoal, textAlign: 'left' }}>
              {item}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.warmGray} strokeWidth="2" strokeLinecap="round"><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BuyerScreen() {
  const { buyerTab } = useApp();
  return (
    <div className="fade-in" style={{ background: C.ivory, minHeight: '100%' }}>
      {buyerTab === 'home' && <HomeTab />}
      {buyerTab === 'explore' && <ExploreTab />}
      {buyerTab === 'following' && <FollowingTab />}
      {buyerTab === 'orders' && <BuyerOrdersTab />}
      {buyerTab === 'profile' && <BuyerProfileTab />}
    </div>
  );
}
