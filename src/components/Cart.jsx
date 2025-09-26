import React from 'react';
import CartItem from './CartItem';

const Cart = ({ cartItems, onCheckout }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
          <div className="cart-total">Total: ${total.toFixed(2)}</div>
          <button onClick={onCheckout}>Checkout</button>
        </>
      )}
    </div>
  );
};

export default Cart;
