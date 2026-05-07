import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import AuthModal from './components/AuthModal';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import OrderConfirmation from './pages/OrderConfirmation';
import TrackOrder from './pages/TrackOrder';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
import { Gamepad2 } from 'lucide-react';

function App() {
  // Auth State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('npckart_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(!!user);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);

  // Cart State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('npckart_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('npckart_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('npckart_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('npckart_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('npckart_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('npckart_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('npckart_user', JSON.stringify(user));
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem('npckart_user');
      setIsLoggedIn(false);
    }
  }, [user]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) => 
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (newOrder) => {
    setOrders((prev) => [...prev, newOrder]);
    setCart([]);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthOpen(false);
    if (pendingCheckout) {
      setPendingCheckout(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setOrders([]);
    setCart([]);
    setWishlist([]);
    localStorage.removeItem('npckart_user');
    localStorage.removeItem('npckart_cart');
    localStorage.removeItem('npckart_orders');
    localStorage.removeItem('npckart_wishlist');
  };

  return (
    <Router>
      <div className="app-container" style={{ paddingBottom: '120px' }}>
        <Navbar 
          cartCount={cart.length} 
          onOpenCart={() => setIsCartOpen(true)} 
          isLoggedIn={isLoggedIn}
          user={user}
          onLogout={handleLogout}
          onOpenAuth={() => setIsAuthOpen(true)}
        />
        
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} onToggleWishlist={toggleWishlist} wishlist={wishlist} />} />
          <Route path="/checkout" element={isLoggedIn ? <Checkout cart={cart} /> : <Navigate to="/" />} />
          <Route path="/payment" element={isLoggedIn ? <Payment onPlaceOrder={placeOrder} /> : <Navigate to="/" />} />
          <Route path="/confirmation" element={<OrderConfirmation />} />
          <Route path="/track-order" element={<TrackOrder orders={orders} />} />
          <Route path="/my-orders" element={<MyOrders orders={orders} />} />
          <Route path="/wishlist" element={<Wishlist wishlist={wishlist} onToggleWishlist={toggleWishlist} onAddToCart={addToCart} />} />
          <Route 
            path="/profile" 
            element={
              <Profile 
                isLoggedIn={isLoggedIn} 
                user={user} 
                onLogout={handleLogout} 
                onOpenAuth={() => setIsAuthOpen(true)} 
              />
            } 
          />
        </Routes>

        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cartItems={cart}
          updateQty={updateQty}
          removeItem={removeItem}
          isLoggedIn={isLoggedIn}
          onOpenAuth={() => {
            setPendingCheckout(true);
            setIsAuthOpen(true);
          }}
        />

        <AuthModal 
          isOpen={isAuthOpen} 
          onClose={() => setIsAuthOpen(false)} 
          onLogin={handleLogin}
          message={pendingCheckout ? "Please login to continue to checkout" : ""}
        />

        <BottomNav onOpenCart={() => setIsCartOpen(true)} />

        <footer style={{ 
          padding: '60px 5%', 
          borderTop: '1px solid var(--glass-border)', 
          marginTop: '60px',
          textAlign: 'center',
          background: 'var(--bg-card)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Gamepad2 size={24} color="var(--accent-primary)" />
            <h2 className="neon-text" style={{ fontSize: '1.2rem' }}>NPCkart</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '40px' }}>
            © 2026 NPCkart Gaming. All rights reserved. Designed for elite gamers.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
