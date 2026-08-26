import { useState } from 'react';
import { useApp } from '../AppContext';
import { ARTISANS, PRODUCTS, ARTISAN_ORDERS, getProduct } from '../data';

const C = {
  forest: '#1E3A1C', forestMid: '#2D5A27', terra: '#B85C38',
  gold: '#C4922A', ivory: '#FAF6EE', sand: '#EDE4CF',
  charcoal: '#2A2520', warmGray: '#7A7065', muted: '#E8DFCC',
};

const artisan = ARTISANS[0];
const artisanProducts = PRODUCTS.filter(p => p.artisanId === 'a1');

function Metric({ label, value, delta, color }: { label: string; value: string; delta?: string; color?: string }) {
  return (
    <div style={{ background: 'white', borderRadius: 14, padding: '14px 16px', border: '1px solid rgba(0,0,0,0.06)', flex: 1, minWidth: 130 }}>
      <div style={{ fontSize: 11, color: C.warmGray, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: color || C.charcoal, fontFamily: 'Fraunces, serif', letterSpacing: -0.5, lineHeight: 1 }}>{value}</div>
      {delta && <div style={{ fontSize: 12, color: '#2D5A27', fontWeight: 600, marginTop: 4 }}>{delta}</div>}
    </div>
  );
}

function DashboardTab() {
  const { setArtisanTab, openOverlay } = useApp();

  return (
    <div style={{ background: C.ivory, paddingBottom: 24 }}>
      {/* Header */}
      <div style={{ background: C.forest, padding: '28px 20px 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="pattern-dots" style={{ position: 'absolute', inset: 0, opacity: 0.35 }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, margin: '0 0 4px' }}>Good morning 👋</p>
              <h1 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: 'white', margin: 0, letterSpacing: -0.3 }}>Meera Handlooms</h1>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12.5, margin: '4px 0 0' }}>Here's how your business is doing.</p>
            </div>
            <button onClick={() => openOverlay('notifications')} style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
              <span style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%', background: C.terra, border: '1.5px solid white' }} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Metrics grid */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 10, overflowX: 'auto' }} className="scroll-x">
          <Metric label="Total Sales" value="₹24,850" delta="↑ +18% this month" color={C.forest} />
          <Metric label="Followers" value="248" delta="↑ +26 new" />
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 20, overflowX: 'auto' }} className="scroll-x">
          <Metric label="Products" value="12" delta="+3 this month" />
          <Metric label="Store Views" value="1,284" delta="↑ +27%" color={C.forestMid} />
        </div>

        {/* Catalog Readiness */}
        <div style={{ background: 'white', borderRadius: 14, padding: '16px', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.charcoal }}>Catalog Readiness</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: C.forest }}>91%</span>
          </div>
          <div style={{ background: C.muted, borderRadius: 99, height: 6 }}>
            <div className="progress-bar" style={{ width: '91%', height: 6 }} />
          </div>
          <p style={{ fontSize: 12, color: C.warmGray, marginTop: 8, marginBottom: 0 }}>Add dimensions & care instructions to 2 products to reach 100%</p>
        </div>

        {/* Demand Card */}
        <div style={{ background: 'linear-gradient(135deg, #1E3A1C, #2D5A27)', borderRadius: 16, padding: '18px', marginBottom: 16, color: 'white', position: 'relative', overflow: 'hidden' }}>
          <div className="pattern-diamond" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.2, opacity: 0.7, marginBottom: 6, textTransform: 'uppercase' }}>Demand Signal · Prototype</div>
            <p style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, lineHeight: 1.4 }}>Demand is rising for handloom cotton products in your selected markets.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Low', 'Medium', 'High'].map((d, i) => (
                <div key={d} style={{ flex: 1, borderRadius: 8, padding: '8px 6px', background: i === 2 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)', textAlign: 'center' }}>
                  <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>{d}</div>
                  <div style={{ width: '100%', height: 3, borderRadius: 99, background: i <= 1 ? 'rgba(255,255,255,0.3)' : 'rgba(196,146,42,0.9)' }} />
                  {i === 2 && <div style={{ fontSize: 11, marginTop: 4, fontWeight: 700, color: '#E0B04A' }}>↑ Current</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Assistant Card */}
        <div style={{ background: 'white', borderRadius: 16, padding: '18px', border: '1.5px solid rgba(196,146,42,0.3)', marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #C4922A, #8B6A0F)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span style={{ fontSize: 18 }}>✨</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: 0.5, marginBottom: 4 }}>ShilpSetu Assistant</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#6B8A12', marginBottom: 6 }}>Good opportunity spotted</div>
              <p style={{ fontSize: 13.5, color: C.charcoal, lineHeight: 1.55, margin: '0 0 12px' }}>Your cotton saree category received 32% more views this month. Consider adding 2 similar products to capitalise on this demand.</p>
              <button onClick={() => openOverlay('ai-assistant')} className="tap-active" style={{ padding: '9px 16px', background: C.forest, color: 'white', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                Ask ShilpSetu ✨
              </button>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <h3 style={{ fontSize: 14, fontWeight: 700, color: C.charcoal, marginBottom: 12 }}>Quick Actions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { icon: '➕', label: 'Add Product', action: () => setArtisanTab('add-product') },
            { icon: '📊', label: 'View Insights', action: () => setArtisanTab('insights') },
            { icon: '✨', label: 'AI Assistant', action: () => openOverlay('ai-assistant') },
            { icon: '🏪', label: 'My Store', action: () => setArtisanTab('store') },
          ].map(({ icon, label, action }) => (
            <button key={label} onClick={action} className="tap-active" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px', background: 'white', border: '1px solid rgba(0,0,0,0.08)', borderRadius: 13, cursor: 'pointer', fontFamily: 'inherit' }}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: C.charcoal }}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => openOverlay('ai-assistant')}
        className="tap-active"
        style={{ position: 'fixed', bottom: 88, right: 20, background: 'linear-gradient(135deg, #C4922A, #8B6A0F)', color: 'white', border: 'none', borderRadius: 24, padding: '12px 20px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 6px 20px rgba(196,146,42,0.4)', display: 'flex', alignItems: 'center', gap: 8, zIndex: 8 }}
      >
        ✨ Ask ShilpSetu
      </button>
    </div>
  );
}

function StoreTab() {
  const { newlyPublished } = useApp();
  const [activeCollection, setActiveCollection] = useState('All');
  const collections = ['All', 'New Arrivals', 'Best Sellers', 'Handloom', 'Custom Orders'];

  const displayProducts = newlyPublished
    ? [...artisanProducts, { ...artisanProducts[0], id: 'new-pub', name: 'Handwoven Natural Dye Dupatta', price: 920, isNew: true }]
    : artisanProducts;

  return (
    <div style={{ background: C.ivory, minHeight: '100%' }}>
      {/* Cover */}
      <div style={{ position: 'relative', height: 140 }}>
        <img src={artisan.coverImage} alt="Store cover" style={{ width: '100%', height: '100%', objectFit: 'cover', background: C.sand }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.55))' }} />
      </div>

      <div style={{ padding: '0 20px', marginTop: -28, position: 'relative' }}>
        {/* Artisan card */}
        <div style={{ background: 'white', borderRadius: 16, padding: '16px', marginBottom: 16, border: '1px solid rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <img src={artisan.avatar} alt={artisan.name} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', background: C.sand, border: '3px solid rgba(196,146,42,0.4)' }} />
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, color: C.charcoal, margin: '0 0 2px' }}>{artisan.name}</h2>
              <p style={{ fontSize: 12, color: C.warmGray, margin: 0 }}>{artisan.craft}</p>
              <p style={{ fontSize: 12, color: C.warmGray, margin: '2px 0 0' }}>📍 {artisan.location}</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginBottom: 14 }}>
            {[['Followers', newlyPublished ? '249' : '248'], ['Products', newlyPublished ? `${displayProducts.length}` : '12'], ['Views', newlyPublished ? '1,302' : '1,284'], ['Rating', '4.8 ★']].map(([l, v]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: C.forest }}>{v}</div>
                <div style={{ fontSize: 10.5, color: C.warmGray }}>{l}</div>
              </div>
            ))}
          </div>
          <button style={{ width: '100%', padding: '10px', background: C.forest, color: 'white', border: 'none', borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Share Store</button>
        </div>

        {newlyPublished && (
          <div style={{ background: 'rgba(74,124,66,0.1)', border: '1px solid rgba(74,124,66,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{ fontSize: 18 }}>🎉</span>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: C.forestMid }}>Your store is live!</div>
              <div style={{ fontSize: 12, color: C.warmGray }}>New product published and visible to buyers.</div>
            </div>
          </div>
        )}

        {/* Collections */}
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginBottom: 16 }} className="scroll-x">
          {collections.map(c => (
            <button key={c} onClick={() => setActiveCollection(c)} className="tap-active" style={{ flexShrink: 0, padding: '6px 14px', borderRadius: 20, border: activeCollection === c ? 'none' : '1.5px solid rgba(0,0,0,0.1)', background: activeCollection === c ? C.forest : 'white', color: activeCollection === c ? 'white' : C.charcoal, fontSize: 12.5, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
              {c}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {displayProducts.map(p => (
            <div key={p.id} style={{ background: 'white', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ position: 'relative' }}>
                <img src={p.image} alt={p.name} style={{ width: '100%', height: 140, objectFit: 'cover', background: C.sand }} />
                {p.isNew && <span style={{ position: 'absolute', top: 8, left: 8, background: C.forest, color: 'white', fontSize: 9, fontWeight: 700, borderRadius: 5, padding: '2px 6px', letterSpacing: 0.5 }}>NEW</span>}
              </div>
              <div style={{ padding: '10px 12px 12px' }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: C.charcoal, marginBottom: 4, lineHeight: 1.3 }}>{p.name}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: C.forest }}>₹{p.price.toLocaleString('en-IN')}</span>
                  <span style={{ fontSize: 11, color: C.warmGray }}>Stock: {p.availability}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const ORDER_STATUS_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  new: { bg: 'rgba(30,58,28,0.1)', color: C.forest, label: 'New Order' },
  processing: { bg: 'rgba(196,146,42,0.12)', color: '#8B6A0F', label: 'Processing' },
  completed: { bg: 'rgba(0,0,0,0.06)', color: '#4A4540', label: 'Completed' },
  b2b: { bg: 'rgba(74,124,66,0.12)', color: '#2D5A27', label: 'B2B Enquiry' },
};

function ArtisanOrdersTab() {
  const [activeTab, setActiveTab] = useState<'new' | 'processing' | 'completed' | 'b2b'>('new');
  const filtered = ARTISAN_ORDERS.filter(o => o.status === activeTab);

  return (
    <div style={{ background: C.ivory, minHeight: '100%', padding: '20px 20px 24px' }}>
      <h1 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, marginBottom: 16, letterSpacing: -0.4 }}>Orders</h1>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 20 }} className="scroll-x">
        {(['new', 'processing', 'completed', 'b2b'] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)} className="tap-active" style={{ flexShrink: 0, padding: '7px 14px', borderRadius: 20, border: activeTab === t ? 'none' : '1.5px solid rgba(0,0,0,0.1)', background: activeTab === t ? C.forest : 'white', color: activeTab === t ? 'white' : C.charcoal, fontSize: 12.5, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
            {t === 'b2b' ? 'B2B Enquiries' : t.charAt(0).toUpperCase() + t.slice(1)}
            {t === 'new' && <span style={{ marginLeft: 6, background: C.terra, color: 'white', borderRadius: 99, width: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>1</span>}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: C.warmGray }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>📦</div>
          <div style={{ fontSize: 15 }}>No orders in this category</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(order => {
            const product = getProduct(order.productId);
            if (!product) return null;
            const sc = ORDER_STATUS_COLORS[order.status];
            return (
              <div key={order.id} style={{ background: 'white', borderRadius: 16, border: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden' }}>
                <div style={{ display: 'flex', gap: 14, padding: 16 }}>
                  <img src={product.image} alt={product.name} style={{ width: 66, height: 66, borderRadius: 10, objectFit: 'cover', background: C.sand, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: C.charcoal, marginBottom: 3, lineHeight: 1.3 }}>{product.name}</div>
                    <div style={{ fontSize: 12.5, color: C.warmGray, marginBottom: 2 }}>From: {order.buyerName} · {order.buyerCity}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                      <span style={{ fontSize: 15, fontWeight: 700, color: C.forest }}>₹{order.total.toLocaleString('en-IN')}</span>
                      <span style={{ fontSize: 11.5, fontWeight: 600, background: sc.bg, color: sc.color, borderRadius: 6, padding: '3px 8px' }}>{sc.label}</span>
                    </div>
                  </div>
                </div>
                <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', padding: '10px 16px', display: 'flex', gap: 8 }}>
                  <button className="tap-active" style={{ flex: 1, padding: '9px', background: order.status === 'b2b' ? C.forestMid : C.forest, color: 'white', border: 'none', borderRadius: 9, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                    {order.status === 'b2b' ? 'View Enquiry' : order.status === 'new' ? 'Accept Order' : 'View Details'}
                  </button>
                  {order.status === 'new' && (
                    <button className="tap-active" style={{ flex: 1, padding: '9px', background: 'none', border: '1.5px solid rgba(0,0,0,0.15)', borderRadius: 9, fontSize: 12.5, fontWeight: 600, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>Decline</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const DEMAND_DATA = [
  { name: 'Handloom Cotton Sarees', trend: 'HIGH', delta: '+34%', views: '+27%', wishlist: '+18%', bar: 0.92 },
  { name: 'Handwoven Dupattas', trend: 'HIGH', delta: '+22%', views: '+19%', wishlist: '+14%', bar: 0.72 },
  { name: 'Indigo Dyed Textiles', trend: 'MEDIUM', delta: '+11%', views: '+9%', wishlist: '+7%', bar: 0.52 },
  { name: 'Silk Ikat Sarees', trend: 'MEDIUM', delta: '+8%', views: '+7%', wishlist: '+5%', bar: 0.45 },
  { name: 'Bamboo Home Decor', trend: 'LOW', delta: '-3%', views: '-2%', wishlist: '-1%', bar: 0.22 },
];

const DEMAND_CLASSES: Record<string, string> = { HIGH: 'demand-high', MEDIUM: 'demand-medium', LOW: 'demand-low' };

function InsightsTab() {
  const [view, setView] = useState<'demand' | 'sales'>('demand');
  const MONTHS = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
  const SALES = [8400, 12200, 9800, 15600, 18200, 24850];
  const maxSales = Math.max(...SALES);

  return (
    <div style={{ background: C.ivory, minHeight: '100%' }}>
      <div style={{ padding: '20px 20px 0' }}>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, marginBottom: 16, letterSpacing: -0.4 }}>Insights</h1>
        <div style={{ display: 'flex', gap: 4, background: C.muted, borderRadius: 12, padding: 4, marginBottom: 20 }}>
          {(['demand', 'sales'] as const).map(t => (
            <button key={t} onClick={() => setView(t)} style={{ flex: 1, padding: '9px', borderRadius: 9, background: view === t ? 'white' : 'none', border: 'none', fontSize: 13.5, fontWeight: 600, color: view === t ? C.charcoal : C.warmGray, cursor: 'pointer', fontFamily: 'inherit', boxShadow: view === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.2s' }}>
              {t === 'demand' ? 'Demand Intelligence' : 'Sales & Analytics'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 20px 100px' }}>
        {view === 'demand' ? (
          <>
            <div style={{ background: 'rgba(196,146,42,0.1)', border: '1px solid rgba(196,146,42,0.25)', borderRadius: 12, padding: '12px 16px', marginBottom: 20, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>◈</span>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: C.gold, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>Prototype Demand Signal</div>
                <p style={{ fontSize: 13.5, color: C.charcoal, margin: 0, lineHeight: 1.5, fontWeight: 500 }}>Interest in cotton handloom products is increasing in your selected markets. Consider adding 2–3 related cotton products.</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              {DEMAND_DATA.map(d => (
                <div key={d.name} style={{ background: 'white', borderRadius: 14, padding: '14px 16px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: C.charcoal, flex: 1, marginRight: 8 }}>{d.name}</span>
                    <span className={DEMAND_CLASSES[d.trend]} style={{ fontSize: 11, fontWeight: 700, borderRadius: 6, padding: '3px 9px', flexShrink: 0 }}>
                      {d.trend === 'HIGH' ? '↑' : d.trend === 'MEDIUM' ? '→' : '↓'} {d.trend}
                    </span>
                  </div>
                  <div style={{ background: C.muted, borderRadius: 99, height: 5, marginBottom: 10 }}>
                    <div style={{ width: `${d.bar * 100}%`, height: 5, borderRadius: 99, background: d.trend === 'HIGH' ? '#2D5A27' : d.trend === 'MEDIUM' ? C.gold : C.terra, transition: 'width 0.6s' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    {[['Views', d.views], ['Wishlist', d.wishlist]].map(([l, v]) => (
                      <div key={l} style={{ fontSize: 12, color: C.warmGray }}>
                        {l}: <span style={{ fontWeight: 600, color: v.startsWith('+') ? '#2D5A27' : C.terra }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* AI opportunity */}
            <div style={{ background: 'linear-gradient(135deg, #1E3A1C, #2D5A27)', borderRadius: 16, padding: '18px', color: 'white' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, opacity: 0.7, marginBottom: 6, textTransform: 'uppercase' }}>AI Product Opportunity</div>
              <p style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 10, lineHeight: 1.5 }}>Based on your catalog, buyers show more interest in:</p>
              <ol style={{ padding: '0 0 0 18px', margin: '0 0 16px', fontSize: 13.5, lineHeight: 1.8, opacity: 0.9 }}>
                <li>Cotton sarees — natural dye variants</li>
                <li>Handwoven dupattas</li>
                <li>Natural-dye cotton textiles</li>
              </ol>
              <button className="tap-active" style={{ padding: '10px 18px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                Create Suggested Product →
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
              {[['Total Sales', '₹24,850'], ['Orders', '36'], ['Avg Order', '₹690'], ['Conversion', '4.8%'], ['Returning', '28%'], ['Top Craft', 'Handloom']].map(([l, v]) => (
                <div key={l} style={{ background: 'white', borderRadius: 14, padding: '14px 16px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: 11, color: C.warmGray, textTransform: 'uppercase', letterSpacing: 0.7, fontWeight: 600, marginBottom: 5 }}>{l}</div>
                  <div className="font-display" style={{ fontSize: 20, fontWeight: 700, color: C.forest, letterSpacing: -0.3 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* Sales chart */}
            <div style={{ background: 'white', borderRadius: 16, padding: '18px', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: C.charcoal, margin: 0 }}>Sales Trend</h3>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#2D5A27' }}>↑ +18% vs last month</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
                {SALES.map((val, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{ width: '100%', borderRadius: '4px 4px 0 0', height: (val / maxSales) * 88, background: i === SALES.length - 1 ? C.forest : C.muted, transition: 'height 0.5s', minHeight: 8 }} />
                    <span style={{ fontSize: 10, color: C.warmGray }}>{MONTHS[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top products */}
            <div style={{ background: 'white', borderRadius: 16, padding: '18px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: C.charcoal, margin: '0 0 14px' }}>Top Products</h3>
              {[['Cotton Saree', '₹12,400', '8 orders'], ['Handwoven Dupatta', '₹6,240', '8 orders'], ['Silk Ikat Saree', '₹4,200', '1 order']].map(([name, rev, ord], i) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < 2 ? '1px solid rgba(0,0,0,0.05)' : 'none' }}>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', background: i === 0 ? C.gold : C.muted, color: i === 0 ? 'white' : C.warmGray, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: C.charcoal }}>{name}</div>
                    <div style={{ fontSize: 12, color: C.warmGray }}>{ord}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.forest }}>{rev}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ArtisanScreen() {
  const { artisanTab } = useApp();
  return (
    <div className="fade-in" style={{ background: C.ivory, minHeight: '100%' }}>
      {artisanTab === 'dashboard' && <DashboardTab />}
      {artisanTab === 'store' && <StoreTab />}
      {artisanTab === 'orders' && <ArtisanOrdersTab />}
      {artisanTab === 'insights' && <InsightsTab />}
    </div>
  );
}
