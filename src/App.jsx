import { useState } from "react";
import Header from "./components/Header.jsx";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('home');

  const products = [
    { 
      id: 1, 
      name: 'MacBook Pro 16"', 
      description: 'Мощный ноутбук для работы с процессором M3 Pro', 
      price: 239999,
      image: '/vite.svg',
      category: 'Ноутбуки'
    },
    { 
      id: 2, 
      name: 'iPhone 15 Pro', 
      description: 'Флагманский смартфон с титановым корпусом', 
      price: 119999,
      image: '/vite.svg',
      category: 'Смартфоны'
    },
    { 
      id: 3, 
      name: 'AirPods Pro 2', 
      description: 'Беспроводные наушники с шумоподавлением', 
      price: 29999,
      image: '/vite.svg',
      category: 'Аудио'
    },
    { 
      id: 4, 
      name: 'Apple Watch Series 9', 
      description: 'Умные часы с расширенными функциями здоровья', 
      price: 49999,
      image: '/vite.svg',
      category: 'Гаджеты'
    },
    { 
      id: 5, 
      name: 'iPad Air M1', 
      description: 'Универсальный планшет для творчества', 
      price: 74999,
      image: '/vite.svg',
      category: 'Планшеты'
    },
    { 
      id: 6, 
      name: 'Mac Studio', 
      description: 'Мощная настольная система для профессионалов', 
      price: 199999,
      image: '/vite.svg',
      category: 'Компьютеры'
    },
  ];

  const addToCart = (product) => {
    console.log('Adding to cart:', product); // Для отладки
    setCart(prevCart => [...prevCart, { 
      ...product, 
      cartId: Date.now() + Math.random() // Уникальный ID
    }]);
  };

  const removeFromCart = (index) => {
    console.log('Removing from cart at index:', index); // Для отладки
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  
  const clearCart = () => {
    setCart([]);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  return (
    <div className="app">
      <Header 
        cartCount={cart.length} 
        currentView={view}
        onViewChange={setView}
      />
      
      <main className="main-content">
        {view === 'home' ? (
          <ProductList products={products} addToCart={addToCart} />
        ) : (
          <Cart 
            cart={cart} 
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            totalPrice={getTotalPrice()}
          />
        )}
      </main>

      <footer className="footer">
        <button
          onClick={() => setView(view === 'home' ? 'cart' : 'home')}
          className="view-toggle-btn"
        >
          {view === 'home' ? (
            <>
              <span>🛒</span>
              Перейти в корзину ({cart.length})
            </>
          ) : (
            <>
              <span>🏠</span>
              Вернуться в каталог
            </>
          )}
        </button>
      </footer>
    </div>
  );
}

export default App;