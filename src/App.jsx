
import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './SearchBar';
import Cart from './Cart';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch products');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!search) {
      setSuggestions([]);
      return;
    }
    const filtered = products.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase())
    ).slice(0, 5);
    setSuggestions(filtered);
  }, [search, products]);


  const handleAddToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setShowCheckout(true);
    setTimeout(() => {
      setCart([]);
      setShowCheckout(false);
    }, 2000);
  };

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>{error}</div>;

  // Filtered products for main display (show all or by search)
  const displayProducts = search && suggestions.length > 0 ? suggestions : products;

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ color: '#fff' }}>PKZ Store</h1>
      <SearchBar
        value={search}
        onChange={setSearch}
        suggestions={suggestions}
        onSuggestionClick={product => {
          setSearch(product.title);
          setSuggestions([]);
        }}
      />
      <div style={{ width: '100%', maxWidth: 1200, margin: '2rem auto', display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <div className="product-grid">
          {displayProducts.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.thumbnail} alt={product.title} className="product-image" style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto' }} />
              <div className="product-title">{product.title}</div>
              <div className="product-price">${product.price}</div>
              <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
    <div className="cart-container" style={{ height: '96%', background: '#fffbe6', borderRadius: '18px', boxShadow: '0 2px 12px #ffb34744', padding: '1rem 1rem', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '2rem', marginBottom: '2rem' }}>
          <Cart cartItems={cart} onCheckout={handleCheckout} onRemove={handleRemoveFromCart} />
        </div>
      </div>
      {showCheckout && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            background: 'rgba(245,222,179,0.95)',
            padding: '2em 3em',
            borderRadius: '16px',
            color: '#b8860b',
            fontSize: '1.5rem',
            boxShadow: '0 2px 24px #b8860b44',
          }}>
            Checkout successful!<br />
            Your order is placed as <b>Cash on Delivery (COD)</b>.
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
