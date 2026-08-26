import { useApp } from '../AppContext';

export default function CartScreen() {
  const { setOverlay } = useApp();

  return (
    <div style={{ minHeight: '100%', background: '#FAF6EE' }}>
      <div style={{
        padding: '18px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 15,
      }}>
        <button
          onClick={() => setOverlay(null)}
          style={{
            border: 'none',
            background: 'white',
            borderRadius: 12,
            padding: '10px 14px',
          }}
        >
          ←
        </button>

        <h2 style={{ margin: 0 }}>Your Cart</h2>
      </div>

      <div style={{ padding: 20 }}>
        <div style={{
          background: 'white',
          borderRadius: 18,
          padding: 16,
          display: 'flex',
          gap: 15,
        }}>
          <div style={{
            width: 90,
            height: 90,
            borderRadius: 14,
            background: '#E7D8C2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 35,
          }}>
            🧵
          </div>

          <div>
            <strong>Handwoven Cotton Saree</strong>

            <p style={{ color: '#777', margin: '8px 0' }}>
              Meera Handlooms
            </p>

            <strong style={{ color: '#315C45' }}>
              ₹1,550
            </strong>
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: 18,
          padding: 18,
          marginTop: 20,
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
          }}>
            <span>Subtotal</span>
            <strong>₹1,550</strong>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 10,
          }}>
            <span>Delivery</span>
            <span>Calculated at checkout</span>
          </div>

          <hr style={{ margin: '18px 0' }} />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 18,
          }}>
            <strong>Total</strong>
            <strong>₹1,550</strong>
          </div>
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
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Proceed to Order
        </button>
      </div>
    </div>
  );
}