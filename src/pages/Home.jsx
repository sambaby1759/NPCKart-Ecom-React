import React from 'react';
import { categories, products } from '../data/products';
import { ChevronRight, LayoutGrid, Monitor, MousePointer2, Keyboard, Headphones, Gamepad2, Heart } from 'lucide-react';

const formatPrice = (price) => {
  const discounted = Math.floor(price * 0.9);
  return {
    original: `₹${price.toLocaleString()}`,
    discounted: `₹${discounted.toLocaleString()}`
  };
};

const Hero = () => {
  const customSmoothScroll = (targetY, duration) => {
    const startY = window.pageYOffset;
    const difference = targetY - startY;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percent = Math.min(progress / duration, 1);
      
      // Easing function: easeInOutCubic
      const easing = percent < 0.5 
        ? 4 * percent * percent * percent 
        : 1 - Math.pow(-2 * percent + 2, 3) / 2;

      window.scrollTo(0, startY + difference * easing);

      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const targetY = elementPosition - offset;

      // Slower cinematic scroll (1.5 seconds)
      customSmoothScroll(targetY, 1500);
    }
  };

  return (
    <header style={{
      padding: '100px 5% 60px',
      textAlign: 'center',
      background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
      borderBottom: '1px solid var(--glass-border)'
    }}>
      <h2 className="glitch-reveal" style={{ fontSize: '4.5rem', marginBottom: '20px', lineHeight: 1, fontWeight: 800 }}>
        LEVEL UP YOUR <br />
        <span className="neon-text">GAMING SETUP</span>
      </h2>
      <p className="glitch-reveal" style={{ 
        color: 'var(--text-muted)', 
        fontSize: '1.2rem', 
        maxWidth: '600px', 
        margin: '0 auto 40px',
        animationDelay: '0.2s' 
      }}>
        Premium gaming accessories designed for peak performance and futuristic style.
      </p>
      
      <div className="hero-buttons glitch-reveal" style={{ animationDelay: '0.4s' }}>
        <button className="btn-primary" style={{ padding: '15px 60px', borderRadius: '12px', fontSize: '1.1rem' }}>
          SHOP NOW
        </button>
        <button 
          className="glass" 
          style={{ padding: '12px 40px', borderRadius: '12px', color: 'white', border: '1px solid var(--glass-border)', cursor: 'pointer', fontSize: '0.9rem' }}
          onClick={() => scrollToSection('trending')}
        >
          VIEW TRENDING
        </button>
      </div>

      <div className="category-nav-container glitch-reveal" style={{ animationDelay: '0.6s' }}>
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            className="cat-nav-btn glass" 
            onClick={() => scrollToSection(cat.id)}
            style={{ border: '1px solid var(--glass-border)' }}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </header>
  );
};

const CategoryIcon = ({ id }) => {
  const props = { size: 20, style: { marginRight: '10px', color: 'var(--accent-primary)' } };
  switch(id) {
    case 'trending': return <LayoutGrid {...props} />;
    case 'monitor': return <Monitor {...props} />;
    case 'mouse': return <MousePointer2 {...props} />;
    case 'keyboards': return <Keyboard {...props} />;
    case 'headphones': return <Headphones {...props} />;
    case 'chair': return <Gamepad2 {...props} />;
    default: return <LayoutGrid {...props} />;
  }
};

const CategoryRow = ({ category, onAddToCart, onToggleWishlist, wishlist }) => {
  const categoryProducts = products[category.id] || [];
  
  return (
    <div className="category-section" id={category.id} style={{ scrollMarginTop: '100px' }}>
      <div className="section-header">
        <h3 className="section-title" style={{ display: 'flex', alignItems: 'center' }}>
          <CategoryIcon id={category.id} />
          {category.name}
        </h3>
        <button style={{ background: 'none', border: 'none', color: 'var(--accent-secondary)', cursor: 'pointer', fontWeight: 600 }}>
          View All Products
        </button>
      </div>
      
      <div className="product-row">
        {categoryProducts.map((product) => {
          const isWishlisted = wishlist.some(item => item.id === product.id);
          const prices = formatPrice(product.price);
          return (
            <div key={product.id} className="product-card">
              <button 
                className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWishlist(product);
                }}
              >
                <Heart size={18} fill={isWishlisted ? "#f43f5e" : "none"} />
              </button>
              
              <div style={{ position: 'relative' }}>
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-overlay">
                  <button className="btn-add-cart" onClick={() => onAddToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="product-info">
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '5px', textTransform: 'uppercase' }}>
                  {category.name} <span className="discount-tag">10% OFF</span>
                </p>
                <h4 className="product-name">{product.name}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '15px' }}>
                  <div className="product-price">
                    <span className="price-original">{prices.original}</span>
                    <span style={{ color: 'var(--accent-secondary)', fontWeight: 800 }}>{prices.discounted}</span>
                  </div>
                  <button style={{ 
                    background: 'var(--accent-primary)', 
                    border: 'none', 
                    borderRadius: '50%', 
                    width: '32px', 
                    height: '32px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    cursor: 'pointer',
                    marginBottom: '5px'
                  }}>
                    <ChevronRight size={16} color="white" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        
        <div className="view-more-card">
          <LayoutGrid size={32} />
          <span>View More</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>{category.name}</p>
        </div>
      </div>
    </div>
  );
};

const Home = ({ onAddToCart, onToggleWishlist, wishlist }) => {
  return (
    <div>
      <Hero />
      <main>
        {categories.map((cat) => (
          <CategoryRow key={cat.id} category={cat} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} wishlist={wishlist} />
        ))}
      </main>
    </div>
  );
};

export default Home;
export { formatPrice };
