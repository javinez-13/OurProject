import React, { useEffect, useState } from 'react';

const SearchBar = ({ value, onChange, suggestions, onSuggestionClick, onSubmit }) => {
  const [inputValue, setInputValue] = useState(value);

  // Debounce typing (1.5s delay)
  useEffect(() => {
    const delay = setTimeout(() => {
      onChange(inputValue);
    }, 1500);

    return () => clearTimeout(delay);
  }, [inputValue, onChange]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(inputValue); // instant search
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="search-bar-container"
      style={{ marginBottom: '2rem', position: 'relative', display: 'flex', alignItems: 'center' }}
    >
      <input
        type="text"
        className="search-bar"
        placeholder="Search products..."
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        style={{ flex: 1, paddingRight: '2.5rem' }}
      />

      <span
        className="search-icon"
        style={{
          position: 'absolute',
          right: '4.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '1.3rem',
          color: '#ffb347',
          pointerEvents: 'none',
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
          <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l4.3 4.3a1 1 0 0 1-1.41 1.41l-4.3-4.3zm-5.9-2.32a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
        </svg>
      </span>

      <button
        type="submit"
        style={{
          marginLeft: '0.5rem',
          padding: '0.5rem 1rem',
          background: '#ffb347',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          color: '#fff',
          fontWeight: 'bold',
        }}
      >
        Search
      </button>

      {suggestions.length > 0 && (
        <ul
          style={{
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
          }}
        >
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
    </form>
  );
};

export default SearchBar;
