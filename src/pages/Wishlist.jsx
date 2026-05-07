import React from 'react';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Wishlist = ({ wishlist, onToggleWishlist, onAddToCart }) => {
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div style={{ padding: '100px 5%', textAlign: 'center' }}>
        <Heart size={60} color="#f43f5e" style={{ marginBottom: '20px' }} />
        <h2>Your Wishlist is Empty</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Save items you love to loot them later!</p>
        <button className="btn-primary" style={{ marginTop: '30px' }} onClick={() => navigate('/')}>
          Start Looting
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '60px 5%', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '40px', textAlign: 'center' }}>MY WISHLIST</h1>
      
      <div className="animate-fade" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
        {wishlist.map((item) => {
          const discounted = Math.floor(item.price * 0.9);
          return (
            <div key={item.id} className="product-card glass" style={{ flex: 'none' }}>
              <div style={{ position: 'relative' }}>
                <img src={item.image} alt={item.name} className="product-image" />
                <button 
                  className="wishlist-btn active"
                  style={{ opacity: 1, transform: 'translateY(0)' }}
                  onClick={() => onToggleWishlist(item)}
                >
                  <Heart size={18} fill="#f43f5e" />
                </button>
              </div>
              
              <div className="product-info">
                <h4 className="product-name">{item.name}</h4>
                <div className="product-price" style={{ marginBottom: '20px' }}>
                  <span className="price-original">₹{item.price.toLocaleString()}</span>
                  <span style={{ color: 'var(--accent-secondary)', fontWeight: 800 }}>₹{discounted.toLocaleString()}</span>
                </div>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="btn-primary" 
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    onClick={() => onAddToCart(item)}
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                  <button 
                    className="glass" 
                    style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--glass-border)', color: '#ef4444' }}
                    onClick={() => onToggleWishlist(item)}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Wishlist;
