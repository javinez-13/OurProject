import React from 'react';

const CartItem = ({ item }) => {
  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
      <div>
        <h4>{item.title}</h4>
        <p>Quantity: {item.quantity}</p>
        <p>Price: ${item.price}</p>
      </div>
    </div>
  );
};

export default CartItem;
