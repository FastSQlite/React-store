import React from 'react';

const Cart = ({ cart, removeFromCart, clearCart, totalPrice, onViewChange }) => {
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1 className="section-title">Корзина покупок</h1>
        {cart.length > 0 && (
          <button className="clear-cart-btn" onClick={clearCart}>
            <span>🗑️</span>
            Очистить корзину
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-state">
          <div className="empty-cart-icon">🛒</div>
          <h2>Корзина пуста</h2>
          <p>Добавьте товары из каталога, чтобы сделать заказ</p>
          <div className="cart-actions">
            <button 
              className="continue-shopping-btn"
              onClick={() => onViewChange && onViewChange('home')}
            >
              <span>🛍️</span>
              Перейти в каталог
            </button>
          </div>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-list">
            {cart.map((item, index) => (
              <div key={item.cartId || index} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image || '/vite.svg'} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-description">{item.description}</p>
                  <div className="quantity-controls">
                    <button className="quantity-btn">−</button>
                    <span className="quantity-display">1</span>
                    <button className="quantity-btn">+</button>
                  </div>
                </div>
                <div className="cart-item-price">
                  <span className="price-currency">₽</span>
                  {formatPrice(item.price)}
                </div>
                <button 
                  className="remove-item-btn"
                  onClick={() => removeFromCart(index)}
                  aria-label="Удалить из корзины"
                  title="Удалить из корзины"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="total-section">
              <div className="total-row">
                <span>Товары: {cart.length} шт.</span>
                <span className="total-price">
                  <span className="price-currency">₽</span>
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>
            
            <button className="checkout-btn">
              <span>💳</span>
              Перейти к оформлению
            </button>
            
            <div className="cart-actions">
              <button 
                className="continue-shopping-btn"
                onClick={() => onViewChange && onViewChange('home')}
              >
                <span>←</span>
                Продолжить покупки
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;