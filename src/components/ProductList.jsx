import React from 'react';
import ProductCard from './ProductCard.jsx';

const ProductList = ({ products, addToCart }) => {
  console.log('ProductList props:', { products, addToCart }); // Для отладки
  
  return (
    <section className="product-list">
      <div className="section-header">
        <h1 className="section-title">Каталог товаров</h1>
        <p className="section-subtitle">Лучшие технологии для вашей продуктивности</p>
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductList;