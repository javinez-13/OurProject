import React from 'react';

const Cart = ({ cartItems, onCheckout, onRemove }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{
      background: 'rgba(44,83,100,0.7)',
      borderRadius: '16px',
      padding: '1.5em',
      marginTop: '2em',
      color: '#fff',
      boxShadow: '0 2px 12px #00fff7a0',
      maxWidth: '350px',
      marginLeft: 'auto',
      marginRight: 'auto',
    }}>
      <h2 style={{ color: '#00fff7', marginBottom: '1em' }}>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cartItems.map(item => (
              <li key={item.id} style={{ marginBottom: '1em', borderBottom: '1px solid #00fff7', paddingBottom: '0.5em' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <img src={item.thumbnail} alt={item.title} style={{ width: 40, height: 40, borderRadius: 8, marginRight: 12, border: '1px solid #00fff7' }} />
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <strong>{item.title}</strong>
                    <div>Qty: {item.quantity}</div>
                    <div>${item.price} each</div>
                  </div>
                  <button onClick={() => onRemove(item.id)} style={{ marginLeft: 8, background: '#ff0055', color: '#fff', border: 'none', borderRadius: 6, padding: '0.3em 0.7em', cursor: 'pointer' }}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ margin: '1em 0', fontWeight: 'bold' }}>Total: ${total.toFixed(2)}</div>
          <button onClick={onCheckout} style={{ width: '100%' }}>Checkout (COD)</button>
        </>
      )}
    </div>
  );
};

export default Cart;
