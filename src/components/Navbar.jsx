import React from 'react';
import { ShoppingCart, Search, User, Gamepad2, LogOut, Package, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartCount, onOpenCart, isLoggedIn, user, onLogout, onOpenAuth }) => (
  <nav className="glass" style={{
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 5%',
    borderBottom: '1px solid var(--glass-border)'
  }}>
    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
      <Gamepad2 size={32} color="var(--accent-primary)" />
      <h1 className="neon-text" style={{ fontSize: '1.5rem' }}>NPCkart</h1>
    </Link>
    
    <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '0.9rem' }}>Shop</Link>
      
      <div style={{ display: 'flex', gap: '20px', marginLeft: '20px', alignItems: 'center' }}>
        <Search size={20} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
        
        {isLoggedIn && user ? (
          <div className="profile-container" style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              background: 'var(--accent-primary)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.8rem'
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: '0.9rem', color: 'white' }}>{user.name}</span>
            <ChevronDown size={14} color="var(--text-muted)" />
            
            <div className="profile-dropdown glass">
              <Link to="/my-orders" style={{ textDecoration: 'none' }}>
                <div className="dropdown-item">
                  <Package size={16} />
                  <span>My Orders</span>
                </div>
              </Link>
              <div className="dropdown-item" onClick={onLogout} style={{ color: '#ef4444' }}>
                <LogOut size={16} />
                <span>Logout</span>
              </div>
            </div>
          </div>
        ) : (
          <button 
            className="glass" 
            style={{ 
              padding: '8px 20px', 
              borderRadius: '20px', 
              color: 'white', 
              border: '1px solid var(--glass-border)', 
              cursor: 'pointer',
              fontSize: '0.9rem',
              fontWeight: 600
            }}
            onClick={onOpenAuth}
          >
            Login / Signup
          </button>
        )}

        <div style={{ position: 'relative' }} onClick={onOpenCart}>
          <ShoppingCart size={20} style={{ cursor: 'pointer', color: 'var(--text-muted)' }} />
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: 'var(--accent-primary)',
              fontSize: '10px',
              padding: '2px 5px',
              borderRadius: '10px',
              color: 'white'
            }}>{cartCount}</span>
          )}
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;
