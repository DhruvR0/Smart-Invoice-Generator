import React from 'react';
import { useProductSearch } from '../hooks/useProductSearch';

const quickFilters = ['smartphones', 'laptops', 'fragrances', 'groceries'];

const ProductSearch = ({ onSelectProduct }) => {
  const {
    searchQuery,
    products,
    isLoading,
    showSuggestions,
    searchRef,
    handleInputChange,
    handleSelectProduct,
    handleInputBlur,
    handleInputFocus,
  } = useProductSearch(onSelectProduct);

  return (
    <div className="relative space-y-4">
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.25 5.25a7.5 7.5 0 0011.4 11.4z"
            />
          </svg>
        </span>
        <input
          ref={searchRef}
          type="text"
          value={searchQuery}
          onChange={(e) => handleInputChange(e.target.value)}
          onBlur={handleInputBlur}
          onFocus={handleInputFocus}
          placeholder="Search by product, category, or keyword..."
          className="input-field input-field--dark pl-12 pr-12"
        />
        {isLoading && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-200">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-200" />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {quickFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => handleInputChange(filter)}
            className="px-4 py-1.5 rounded-full border border-white/30 bg-white/10 text-sm font-medium text-white/80 hover:bg-white/20 transition-colors"
          >
            #{filter}
          </button>
        ))}
      </div>

      {showSuggestions && products.length > 0 && (
        <div className="product-suggestions absolute z-50 w-full mt-2 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl max-h-96 overflow-y-auto">
          {products.map((product) => (
            <div
              key={product.id}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSelectProduct(product)}
              className="px-5 py-4 hover:bg-white/5 cursor-pointer border-b border-white/5 last:border-b-0 transition-colors"
            >
              <div className="flex items-center gap-4">
                {product.thumbnail && (
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-14 h-14 object-cover rounded-xl border border-white/10"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-white">{product.title}</p>
                    <span className="text-primary-200 font-semibold">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-white/70 capitalize">
                    {product.brand || 'Featured'} • {product.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showSuggestions && !isLoading && products.length === 0 && searchQuery && (
        <div className="product-suggestions absolute z-50 w-full mt-2 bg-slate-900/95 border border-white/10 rounded-2xl shadow-2xl p-5 text-center text-white/70">
          No products found for “{searchQuery}”.
        </div>
      )}
    </div>
  );
};

export default ProductSearch;

