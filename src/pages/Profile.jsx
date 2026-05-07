import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Settings, LogOut, ChevronRight, User as UserIcon } from 'lucide-react';

const Profile = ({ isLoggedIn, user, onLogout, onOpenAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="profile-page animate-fade">
      <div className="user-card glass">
        <div className="avatar-large">
          {isLoggedIn && user ? user.name.charAt(0).toUpperCase() : <UserIcon size={40} />}
        </div>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>
          {isLoggedIn && user ? user.name : 'Guest User'}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '25px' }}>
          {isLoggedIn && user ? user.email : 'Login to sync your loot'}
        </p>
        
        {!isLoggedIn && (
          <button className="btn-primary" style={{ padding: '12px 40px' }} onClick={onOpenAuth}>
            LOGIN / SIGNUP
          </button>
        )}
      </div>

      <div className="option-list">
        <Link to="/my-orders" className="option-item glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <ShoppingBag size={20} color="var(--accent-primary)" />
            <span>My Orders</span>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </Link>

        <Link to="/wishlist" className="option-item glass">
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Heart size={20} color="#f43f5e" />
            <span>Wishlist</span>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </Link>

        <div className="option-item glass" style={{ cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Settings size={20} color="var(--accent-secondary)" />
            <span>Settings</span>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </div>

        {isLoggedIn && (
          <div className="option-item glass" style={{ cursor: 'pointer', marginTop: '10px' }} onClick={handleLogout}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <LogOut size={20} color="#ef4444" />
              <span style={{ color: '#ef4444' }}>Logout</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
