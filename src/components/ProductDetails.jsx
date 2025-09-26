import React from 'react';

const ProductDetails = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="product-details-modal">
      <button onClick={onClose}>Close</button>
      <img src={product.thumbnail} alt={product.title} className="details-image" />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Brand: {product.brand}</p>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating}</p>
      <p>Stock: {product.stock}</p>
      <p>Discount: {product.discountPercentage}%</p>
      <button onClick={() => onAddToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductDetails;
