import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = ({ cart }) => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    name: '',
    address: '',
    phone: '',
    email: ''
  });

  const total = cart.reduce((acc, item) => {
    const discounted = Math.floor(item.price * 0.9);
    return acc + (discounted * item.quantity);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderData = {
      customer,
      items: cart,
      total,
      date: new Date().toISOString()
    };
    navigate('/payment', { state: { orderData } });
  };

  return (
    <div style={{ padding: '60px 5%', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '40px' }}>CHECKOUT</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '40px' }}>
        <form className="glass" style={{ padding: '30px', borderRadius: '20px' }} onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: '20px', color: 'var(--accent-primary)' }}>Shipping Details</h3>
          <div className="input-group">
            <label>Full Name</label>
            <input 
              required 
              placeholder="Sadik Pathan"
              value={customer.name}
              onChange={(e) => setCustomer({...customer, name: e.target.value})}
            />
          </div>
          <div className="input-group">
            <label>Address</label>
            <textarea 
              required 
              placeholder="Plot No.47, Hanuman Nagar, Pulgaon - 442302, Maharashtra"
              rows="3"
              style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: 'white', padding: '15px' }}
              value={customer.address}
              onChange={(e) => setCustomer({...customer, address: e.target.value})}
            ></textarea>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="input-group">
              <label>Phone Number</label>
              <input 
                required 
                type="tel"
                placeholder="9999999999"
                value={customer.phone}
                onChange={(e) => setCustomer({...customer, phone: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input 
                required 
                type="email"
                placeholder="sadikpathan07@gmail.com"
                value={customer.email}
                onChange={(e) => setCustomer({...customer, email: e.target.value})}
              />
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '20px' }}>
            PROCEED TO PAYMENT
          </button>
        </form>

        <div className="glass" style={{ padding: '30px', borderRadius: '20px', alignSelf: 'start' }}>
          <h3 style={{ marginBottom: '20px', color: 'var(--accent-primary)' }}>Order Summary</h3>
          <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '20px' }}>
            {cart.map((item) => {
              const discounted = Math.floor(item.price * 0.9);
              return (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '0.9rem' }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{(discounted * item.quantity).toLocaleString()}</span>
                </div>
              );
            })}
          </div>
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800 }}>
              <span>Total Loot</span>
              <span className="neon-text">₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
