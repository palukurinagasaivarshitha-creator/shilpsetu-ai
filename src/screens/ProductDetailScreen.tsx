import { useApp } from '../AppContext';

export default function ProductDetailScreen() {
  const { setOverlay } = useApp();

  return (
    <div style={{ minHeight: '100%', background: '#FAF6EE' }}>
      <div style={{
        padding: '18px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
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
          ←
        </button>

        <span style={{ fontWeight: 700 }}>Product</span>

        <span>♡</span>
      </div>

      <div style={{
        height: 300,
        margin: '0 20px',
        borderRadius: 24,
        background: '#E7D8C2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 64,
      }}>
        🧵
      </div>

      <div style={{ padding: 20 }}>
        <p style={{ color: '#777', marginBottom: 6 }}>
          HANDLOOM • COTTON
        </p>

        <h1 style={{ margin: '0 0 8px', fontSize: 26 }}>
          Handwoven Cotton Saree
        </h1>

        <p style={{
          fontSize: 24,
          fontWeight: 700,
          color: '#315C45',
          margin: '8px 0',
        }}>
          ₹1,550
        </p>

        <p style={{ color: '#666', lineHeight: 1.6 }}>
          A handcrafted cotton textile created using traditional weaving
          techniques.
        </p>

        <div style={{
          marginTop: 20,
          padding: 16,
          background: 'white',
          borderRadius: 16,
        }}>
          <strong>Product Details</strong>

          <p>Material: Cotton</p>
          <p>Craft: Handloom</p>
          <p>Origin: Pochampally, Telangana</p>
          <p>Technique: Traditional weaving</p>
        </div>

        <button
          style={{
            width: '100%',
            marginTop: 20,
            padding: 16,
            border: 'none',
            borderRadius: 14,
            background: '#315C45',
            color: 'white',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}