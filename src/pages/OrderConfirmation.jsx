import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Truck, Calendar } from 'lucide-react';

const OrderConfirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const order = state?.order;

  if (!order) {
    return (
      <div style={{ padding: '100px 5%', textAlign: 'center' }}>
        <h2>Order Not Found</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '60px 5%', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div className="animate-fade">
        <CheckCircle2 size={80} color="#4ade80" style={{ marginBottom: '20px' }} />
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Order Confirmed!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
          Thank you for choosing NPCkart. Your legendary gear is being prepared.
        </p>

        <div className="glass" style={{ padding: '30px', borderRadius: '20px', textAlign: 'left', marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px', marginBottom: '15px' }}>
            <span>Order ID</span>
            <span style={{ fontWeight: 800, color: 'var(--accent-primary)' }}>{order.id}</span>
          </div>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Calendar size={20} color="var(--accent-secondary)" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated Delivery</p>
                <p style={{ fontWeight: 600 }}>{order.deliveryDate}</p>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Truck size={20} color="var(--accent-secondary)" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Shipping Method</p>
                <p style={{ fontWeight: 600 }}>Fastest Teleportation</p>
              </div>
            </div>
          </div>

          <h3 style={{ marginBottom: '15px' }}>Items</h3>
          {order.items.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>{item.name} (x{item.quantity})</span>
              <span>{item.price}</span>
            </div>
          ))}
          
          <div style={{ borderTop: '1px solid var(--glass-border)', marginTop: '15px', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800 }}>
            <span>Total Paid</span>
            <span className="neon-text">${order.total}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => navigate('/track-order', { state: { orderId: order.id } })}>
            Track Order
          </button>
          <button className="glass" style={{ padding: '12px 30px', borderRadius: '10px', color: 'white', border: '1px solid var(--glass-border)', cursor: 'pointer' }} onClick={() => navigate('/')}>
            Back to Shop
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
