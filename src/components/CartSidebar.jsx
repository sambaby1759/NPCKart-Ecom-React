import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartSidebar = ({ isOpen, onClose, cartItems, updateQty, removeItem, isLoggedIn, onOpenAuth }) => {
  const navigate = useNavigate();
  
  const calculateTotal = () => {
    return cartItems.reduce((acc, item) => {
      // Use the discounted price for calculation
      const discountedPrice = Math.floor(item.price * 0.9);
      return acc + (discountedPrice * item.quantity);
    }, 0);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      onOpenAuth();
    } else {
      onClose();
      navigate('/checkout');
    }
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`cart-sidebar glass ${isOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Your Bag</h2>
          <X onClick={onClose} style={{ cursor: 'pointer' }} />
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: '50px', color: 'var(--text-muted)' }}>
              Your cart is empty.
            </div>
          ) : (
            cartItems.map((item) => {
              const discounted = Math.floor(item.price * 0.9);
              return (
                <div key={item.id} className="cart-item">
                  <img src={item.image} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4 style={{ fontSize: '1rem', marginBottom: '5px' }}>{item.name}</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-secondary)', fontWeight: 600 }}>₹{discounted.toLocaleString()}</span>
                      <span style={{ fontSize: '0.75rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>₹{item.price.toLocaleString()}</span>
                    </div>
                    <div className="quantity-controls">
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}><Plus size={14} /></button>
                      <Trash2 size={16} color="#ef4444" style={{ marginLeft: '10px', cursor: 'pointer' }} onClick={() => removeItem(item.id)} />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div style={{ marginTop: '30px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Total Loot</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-secondary)' }}>₹{calculateTotal().toLocaleString()}</span>
            </div>
            <button className="btn-primary" style={{ width: '100%' }} onClick={handleCheckout}>
              {isLoggedIn ? 'Checkout Now' : 'Login to Checkout'}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
