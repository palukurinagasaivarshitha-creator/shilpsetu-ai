import { useApp } from '../AppContext';

export default function ArtisanProfileScreen() {
  const { setOverlay } = useApp();

  return (
    <div style={{ minHeight: '100%', background: '#FAF6EE' }}>
      <div style={{ padding: '18px 20px' }}>
        <button
          onClick={() => setOverlay(null)}
          style={{
            border: 'none',
            background: 'white',
            borderRadius: 12,
            padding: '10px 14px',
            cursor: 'pointer',
          }}
        >
          ← Back
        </button>
      </div>

      <div style={{ textAlign: 'center', padding: '10px 20px 25px' }}>
        <div style={{
          width: 90,
          height: 90,
          borderRadius: '50%',
          background: '#D9C5A5',
          margin: '0 auto 15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 38,
        }}>
          🧵
        </div>

        <h1 style={{ margin: 0 }}>Meera Handlooms</h1>

        <p style={{ color: '#666' }}>
          Traditional Handloom Artisan
        </p>

        <p style={{ color: '#315C45', fontWeight: 600 }}>
          📍 Pochampally, Telangana
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 35,
          margin: '20px 0',
        }}>
          <div>
            <strong>248</strong>
            <div style={{ color: '#777' }}>Followers</div>
          </div>

          <div>
            <strong>36</strong>
            <div style={{ color: '#777' }}>Products</div>
          </div>

          <div>
            <strong>4.8</strong>
            <div style={{ color: '#777' }}>Rating</div>
          </div>
        </div>

        <button style={{
          width: '100%',
          padding: 14,
          border: 'none',
          borderRadius: 14,
          background: '#315C45',
          color: 'white',
          fontWeight: 700,
          fontSize: 16,
        }}>
          Follow Artisan
        </button>
      </div>

      <div style={{
        margin: '0 20px',
        padding: 18,
        background: 'white',
        borderRadius: 18,
      }}>
        <h3>Craft Story</h3>

        <p style={{ color: '#666', lineHeight: 1.6 }}>
          Preserving traditional handloom techniques through handcrafted
          textiles created by local artisans.
        </p>

        <strong>Public Craft Location</strong>

        <p style={{ color: '#315C45' }}>
          📍 Pochampally Artisan Cluster
        </p>
      </div>
    </div>
  );
}