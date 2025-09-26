import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onProductClick }) => {
  if (!products || products.length === 0) return <div>No products found.</div>;

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
      ))}
    </div>
  );
};

export default ProductList;
