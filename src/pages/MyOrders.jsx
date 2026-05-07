import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ChevronRight, Clock } from 'lucide-react';

const MyOrders = ({ orders }) => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '60px 5%', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 className="neon-text" style={{ fontSize: '2.5rem' }}>MY ORDERS</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}>
          <Clock size={20} />
          <span>History of your legends</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="glass" style={{ padding: '60px', borderRadius: '24px', textAlign: 'center' }}>
          <Package size={60} style={{ marginBottom: '20px', color: 'var(--glass-border)' }} />
          <h2>No orders yet</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Your inventory is empty. Time to loot some gear!</p>
          <button className="btn-primary" onClick={() => navigate('/')}>START SHOPPING</button>
        </div>
      ) : (
        <div className="animate-fade">
          {[...orders].reverse().map((order) => (
            <div key={order.id} className="glass order-list-card" style={{ border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
                <div style={{ 
                  width: '60px', 
                  height: '60px', 
                  background: 'rgba(139, 92, 246, 0.1)', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: 'var(--accent-primary)'
                }}>
                  <Package size={30} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem' }}>{order.id}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Ordered on {order.date} • {order.items.length} Items
                  </p>
                </div>
              </div>

              <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '30px' }}>
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Amount</p>
                  <p style={{ fontWeight: 800, color: 'var(--accent-secondary)' }}>${order.total}</p>
                </div>
                <button 
                  className="glass" 
                  style={{ 
                    padding: '10px 20px', 
                    borderRadius: '8px', 
                    color: 'white', 
                    border: '1px solid var(--glass-border)', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                  onClick={() => navigate('/track-order', { state: { orderId: order.id } })}
                >
                  Track <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
