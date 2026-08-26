import { useApp } from '../AppContext';

const products = [
  {
    id: 'p1',
    name: 'Handwoven Cotton Saree',
    price: 1550,
    artisanId: 'a3',
    craftType: 'Handloom',
    location: 'Pochampally',
    state: 'Telangana',
    rating: 4.8,
    reviews: 42,
    image: '',
    material: 'Cotton',
    technique: 'Traditional Weaving',
    description:
      'A handcrafted cotton saree created using traditional weaving techniques by skilled artisans.',
    dimensions: '6.2 m × 1.15 m',
    weight: '480 g',
    careInstructions: 'Gentle hand wash recommended.',
    category: 'Sarees',
    availability: 12,
    b2bAvailable: true,
    colors: ['Indigo', 'Natural'],
  },
];

export default function ProductDetailScreen() {
  const {
    selectedProductId,
    closeOverlay,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useApp();

  const product =
    products.find((item) => item.id === selectedProductId) || products[0];

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div
      style={{
        minHeight: '100%',
        background: '#FAF6EE',
        paddingBottom: 30,
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <button
          onClick={closeOverlay}
          style={{
            border: 'none',
            background: '#fff',
            borderRadius: 12,
            padding: '10px 14px',
            cursor: 'pointer',
            fontSize: 18,
          }}
        >
          ←
        </button>

        <strong>Product Details</strong>

        <button
          onClick={() => toggleWishlist(product.id)}
          style={{
            border: 'none',
            background: '#fff',
            borderRadius: 12,
            padding: '10px 14px',
            cursor: 'pointer',
            fontSize: 18,
          }}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>

      {/* Product image */}
      <div
        style={{
          height: 300,
          margin: '0 20px',
          borderRadius: 24,
          background: '#E5D7C2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        ) : (
          <span style={{ fontSize: 70 }}>Craft</span>
        )}
      </div>

      {/* Product information */}
      <div style={{ padding: '22px 20px' }}>
        <p
          style={{
            color: '#6B806F',
            fontSize: 13,
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          {product.craftType.toUpperCase()} · {product.category.toUpperCase()}
        </p>

        <h1
          style={{
            fontSize: 27,
            lineHeight: 1.2,
            margin: '0 0 10px',
            color: '#1E2A23',
          }}
        >
          {product.name}
        </h1>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <strong style={{ color: '#315C45' }}>
            ★ {product.rating}
          </strong>

          <span style={{ color: '#777' }}>
            ({product.reviews} reviews)
          </span>
        </div>

        <div
          style={{
            fontSize: 25,
            fontWeight: 800,
            color: '#315C45',
            marginBottom: 8,
          }}
        >
          ₹{product.price.toLocaleString('en-IN')}
        </div>

        <p style={{ color: '#666', lineHeight: 1.6 }}>
          {product.description}
        </p>

        {/* Artisan */}
        <div
          style={{
            marginTop: 18,
            padding: 16,
            background: '#fff',
            borderRadius: 18,
          }}
        >
          <p
            style={{
              fontSize: 12,
              color: '#777',
              margin: '0 0 5px',
            }}
          >
            MADE BY
          </p>

          <strong>Meera Handlooms</strong>

          <p
            style={{
              color: '#315C45',
              margin: '6px 0 0',
            }}
          >
            {product.location}, {product.state}
          </p>
        </div>

        {/* Details */}
        <div
          style={{
            marginTop: 16,
            padding: 18,
            background: '#fff',
            borderRadius: 18,
          }}
        >
          <h3 style={{ marginTop: 0 }}>Product Details</h3>

          <p>
            <strong>Material:</strong> {product.material}
          </p>

          <p>
            <strong>Technique:</strong> {product.technique}
          </p>

          <p>
            <strong>Origin:</strong> {product.location}, {product.state}
          </p>

          <p>
            <strong>Dimensions:</strong> {product.dimensions}
          </p>

          <p>
            <strong>Weight:</strong> {product.weight}
          </p>

          <p>
            <strong>Care:</strong> {product.careInstructions}
          </p>
        </div>

        {/* Availability */}
        <div
          style={{
            marginTop: 15,
            padding: 14,
            borderRadius: 14,
            background: '#E8F0E9',
            color: '#315C45',
            fontWeight: 600,
          }}
        >
          {product.availability} pieces available
        </div>

        {/* Actions */}
        <button
          onClick={() => addToCart(product.id)}
          style={{
            width: '100%',
            marginTop: 20,
            padding: 16,
            border: 'none',
            borderRadius: 14,
            background: '#315C45',
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Add to Cart
        </button>

        <button
          style={{
            width: '100%',
            marginTop: 10,
            padding: 15,
            border: '1px solid #315C45',
            borderRadius: 14,
            background: 'transparent',
            color: '#315C45',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Enquire About Product
        </button>
      </div>
    </div>
  );
}