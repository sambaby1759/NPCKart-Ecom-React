import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck, CreditCard, Banknote, Smartphone, QrCode } from 'lucide-react';

const Payment = ({ onPlaceOrder }) => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState('cod'); // COD is now the first preference
  const [isPaying, setIsPaying] = useState(false);
  
  const [cardData] = useState({
    number: '**** **** **** 8844',
    expiry: '12/28',
    name: state?.orderData?.customer?.name || 'ELITE GAMER'
  });

  const handlePayment = (e) => {
    e.preventDefault();
    setIsPaying(true);

    setTimeout(() => {
      const orderId = 'NPC' + Math.floor(100000 + Math.random() * 900000);
      const newOrder = {
        ...state.orderData,
        id: orderId,
        paymentMethod: method.toUpperCase(),
        status: 'Order Placed',
      };
      
      onPlaceOrder(newOrder);
      setIsPaying(false);
      navigate('/confirmation', { state: { order: newOrder } });
    }, 2500);
  };

  if (!state?.orderData) {
    return <div style={{ padding: '100px', textAlign: 'center' }}>Session Expired. Please checkout again.</div>;
  }

  return (
    <div style={{ padding: '60px 5%', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
      <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>SELECT PAYMENT METHOD</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Choose your preferred way to pay</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginBottom: '40px' }}>
        <div 
          onClick={() => setMethod('cod')}
          className={`glass ${method === 'cod' ? 'active-method' : ''}`}
          style={{ padding: '20px', borderRadius: '15px', cursor: 'pointer', border: method === 'cod' ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)' }}
        >
          <Banknote size={24} color={method === 'cod' ? 'var(--accent-primary)' : 'white'} />
          <p style={{ marginTop: '10px', fontSize: '0.9rem', fontWeight: 600 }}>COD</p>
        </div>
        <div 
          onClick={() => setMethod('upi')}
          className={`glass ${method === 'upi' ? 'active-method' : ''}`}
          style={{ padding: '20px', borderRadius: '15px', cursor: 'pointer', border: method === 'upi' ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)' }}
        >
          <Smartphone size={24} color={method === 'upi' ? 'var(--accent-primary)' : 'white'} />
          <p style={{ marginTop: '10px', fontSize: '0.9rem', fontWeight: 600 }}>UPI</p>
        </div>
        <div 
          onClick={() => setMethod('card')}
          className={`glass ${method === 'card' ? 'active-method' : ''}`}
          style={{ padding: '20px', borderRadius: '15px', cursor: 'pointer', border: method === 'card' ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)' }}
        >
          <CreditCard size={24} color={method === 'card' ? 'var(--accent-primary)' : 'white'} />
          <p style={{ marginTop: '10px', fontSize: '0.9rem', fontWeight: 600 }}>Card</p>
        </div>
      </div>

      <div className="animate-fade">
        {method === 'cod' && (
          <div className="glass" style={{ padding: '40px', borderRadius: '20px' }}>
            <Banknote size={60} color="var(--accent-secondary)" style={{ marginBottom: '20px' }} />
            <h3>Cash on Delivery</h3>
            <p style={{ color: 'var(--text-muted)', margin: '15px 0' }}>Pay ₹{state.orderData.total.toLocaleString()} on delivery.</p>
            <button onClick={handlePayment} className="btn-primary" style={{ width: '100%', height: '55px' }} disabled={isPaying}>
              {isPaying ? 'CONFIRMING...' : 'CONFIRM ORDER (COD)'}
            </button>
          </div>
        )}

        {method === 'upi' && (
          <div className="glass" style={{ padding: '40px', borderRadius: '20px' }}>
            <QrCode size={180} color="white" style={{ marginBottom: '20px', background: 'white', padding: '10px', borderRadius: '10px' }} />
            <h3>Scan QR to Pay</h3>
            <button onClick={handlePayment} className="btn-primary" style={{ width: '100%', height: '55px', marginTop: '20px' }} disabled={isPaying}>
              {isPaying ? 'VERIFYING...' : 'I HAVE PAID'}
            </button>
          </div>
        )}

        {method === 'card' && (
          <form className="glass" style={{ padding: '30px', borderRadius: '20px', textAlign: 'left' }} onSubmit={handlePayment}>
            <div className="input-group">
              <label>Card Number</label>
              <input disabled value={cardData.number} style={{ opacity: 0.6 }} />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', height: '55px', marginTop: '20px' }} disabled={isPaying}>
              {isPaying ? 'PROCESSING...' : `PAY ₹${state.orderData.total.toLocaleString()}`}
            </button>
          </form>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '30px', justifyContent: 'center', color: '#4ade80', fontSize: '0.9rem' }}>
        <ShieldCheck size={18} />
        <span>Secure Checkout Powered by NPC-Safe</span>
      </div>
    </div>
  );
};

export default Payment;
