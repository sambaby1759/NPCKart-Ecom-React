import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShoppingBag, Heart, Home, ShoppingCart, User } from 'lucide-react';

const BottomNav = ({ onOpenCart }) => {
  return (
    <div className="bottom-nav glass">
      <NavLink to="/my-orders" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <ShoppingBag size={22} className="nav-icon" />
        <span className="nav-label">Orders</span>
      </NavLink>
      
      <NavLink to="/wishlist" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Heart size={22} className="nav-icon" />
        <span className="nav-label">Wishlist</span>
      </NavLink>
      
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <Home size={22} className="nav-icon" />
        <span className="nav-label">Home</span>
      </NavLink>
      
      <div className="nav-item" onClick={onOpenCart} style={{ cursor: 'pointer' }}>
        <ShoppingCart size={22} className="nav-icon" />
        <span className="nav-label">Cart</span>
      </div>
      
      <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        <User size={22} className="nav-icon" />
        <span className="nav-label">Profile</span>
      </NavLink>
    </div>
  );
};

export default BottomNav;
