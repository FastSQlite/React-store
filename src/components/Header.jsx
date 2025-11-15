import React from 'react';

const Header = ({ cartCount, currentView, onViewChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">🛍️</div>
          <span>TechStore</span>
        </div>
        
        <nav className="header-nav">
          <button 
            className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => onViewChange('home')}
          >
            <span className="nav-icon">📱</span>
            Каталог
          </button>
          
          <button 
            className={`nav-btn ${currentView === 'cart' ? 'active' : ''}`}
            onClick={() => onViewChange('cart')}
          >
            <span className="nav-icon">🛒</span>
            Корзина
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;