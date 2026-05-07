import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Package, Box, Truck, Bike, Target, Search } from 'lucide-react';

const TrackOrder = ({ orders }) => {
  const location = useLocation();
  const [orderIdInput, setOrderIdInput] = useState(location.state?.orderId || '');
  const [currentOrder, setCurrentOrder] = useState(null);
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    { label: 'Order Placed', icon: <Package size={18} /> },
    { label: 'Packed', icon: <Box size={18} /> },
    { label: 'Shipped', icon: <Truck size={18} /> },
    { label: 'Out for Delivery', icon: <Bike size={18} /> },
    { label: 'Delivered', icon: <Target size={18} /> }
  ];

  const handleTrack = (e) => {
    e?.preventDefault();
    const found = orders.find(o => o.id.toLowerCase() === orderIdInput.toLowerCase());
    if (found) {
      setCurrentOrder(found);
      setStatusIndex(0); // Reset for animation
    } else {
      alert('Order ID not found!');
      setCurrentOrder(null);
    }
  };

  useEffect(() => {
    if (orderIdInput && orders.length > 0) {
      handleTrack();
    }
  }, []);

  // Simulate progress animation
  useEffect(() => {
    if (currentOrder && statusIndex < 4) {
      const timer = setTimeout(() => {
        setStatusIndex(prev => prev + 1);
      }, 3000); // Slower progress (3 seconds per step)
      return () => clearTimeout(timer);
    }
  }, [currentOrder, statusIndex]);

  return (
    <div className="tracking-container">
      <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '40px' }}>TRACK YOUR GEAR</h1>
      
      <form onSubmit={handleTrack} style={{ display: 'flex', gap: '10px', marginBottom: '60px' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="Enter Order ID (e.g. NPC123456)" 
            style={{ 
              width: '100%', 
              padding: '15px 15px 15px 50px', 
              background: 'var(--bg-card)', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '12px',
              color: 'white',
              outline: 'none'
            }} 
          />
        </div>
        <button type="submit" className="btn-primary" style={{ padding: '0 30px' }}>TRACK</button>
      </form>

      {currentOrder ? (
        <div className="glass animate-fade" style={{ padding: '40px', borderRadius: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px', textAlign: 'left' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tracking Order</p>
              <h2 style={{ color: 'var(--accent-primary)' }}>{currentOrder.id}</h2>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Status</p>
              <h2 style={{ color: 'var(--accent-secondary)' }}>{statuses[statusIndex].label}</h2>
            </div>
          </div>

          <div className="progress-steps">
            <div className="progress-bar-fill" style={{ width: `${(statusIndex / 4) * 100}%` }}></div>
            {statuses.map((step, idx) => (
              <div key={idx} className={`step-item ${idx <= statusIndex ? 'completed' : ''} ${idx === statusIndex ? 'active' : ''}`}>
                <div className="step-circle">
                  {step.icon}
                </div>
                <span className="step-label">{step.label}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '60px', borderTop: '1px solid var(--glass-border)', paddingTop: '30px', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '15px' }}>Delivery Information</h3>
            <p style={{ color: 'var(--text-muted)' }}>Estimated Delivery: <span style={{ color: 'white' }}>{currentOrder.deliveryDate}</span></p>
            <p style={{ color: 'var(--text-muted)' }}>Address: <span style={{ color: 'white' }}>{currentOrder.customer.address}</span></p>
          </div>
        </div>
      ) : (
        <div style={{ color: 'var(--text-muted)', marginTop: '40px' }}>
          Enter your order ID to see the teleportation status of your package.
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
