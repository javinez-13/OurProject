import React from 'react';


const SearchBar = ({ value, onChange, suggestions, onSuggestionClick }) => (
  <div className="search-bar-container" style={{ marginBottom: '2rem' }}>
    <input
      type="text"
      className="search-bar"
      placeholder="Search products..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
    <span className="search-icon" style={{ position: 'absolute', right: '1em', top: '50%', transform: 'translateY(-50%)', fontSize: '1.3rem', color: '#ffb347', pointerEvents: 'none' }}>
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
        <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l4.3 4.3a1 1 0 0 1-1.41 1.41l-4.3-4.3zm-5.9-2.32a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
      </svg>
    </span>
    {suggestions.length > 0 && (
      <ul style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: '110%',
        background: '#fffbe6',
        borderRadius: '8px',
        boxShadow: '0 2px 12px #ffb34744',
        zIndex: 10,
        listStyle: 'none',
        margin: 0,
        padding: '0.5em 0',
        color: '#222',
      }}>
        {suggestions.map(product => (
          <li
            key={product.id}
            style={{ padding: '0.5em 1em', cursor: 'pointer' }}
            onClick={() => onSuggestionClick(product)}
          >
            {product.title}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default SearchBar;
