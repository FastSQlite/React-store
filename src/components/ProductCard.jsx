import React from 'react';

const ProductCard = ({ product, addToCart }) => {
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const handleAddToCart = () => {
    console.log('ProductCard clicked:', product); // Для отладки
    if (addToCart) {
      addToCart(product);
    } else {
      console.error('addToCart function is not defined');
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image || '/vite.svg'} alt={product.name} />
        <div className="product-badge">Новинка</div>
      </div>
      
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-footer">
          <div className="product-price">
            <span className="price-currency">₽</span>
            {formatPrice(product.price)}
          </div>
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            <span>+</span>
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;