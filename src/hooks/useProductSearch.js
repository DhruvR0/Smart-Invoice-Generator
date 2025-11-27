import { useState, useEffect, useRef } from 'react';

export const useProductSearch = (onSelectProduct) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [defaultProducts, setDefaultProducts] = useState([]);
  const debounceRef = useRef(null);
  const searchRef = useRef(null);

  const loadDefaultProducts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/products?limit=20');
      const data = await response.json();
      const list = data.products || [];
      setProducts(list);
      setDefaultProducts(list);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Error fetching default products:', error);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Clear previous debounce
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (!searchQuery.trim()) {
      setProducts([]);
      setShowSuggestions(false);
      return;
    }

    // Debounce API calls
    debounceRef.current = setTimeout(async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(searchQuery)}`
        );
        const data = await response.json();
        setProducts(data.products || []);
        setShowSuggestions(true);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [searchQuery]);

  const handleSelectProduct = (product) => {
    setSearchQuery('');
    setShowSuggestions(false);
    setProducts([]);
    onSelectProduct(product);
  };

  const handleInputChange = (value) => {
    setSearchQuery(value);
    if (!value.trim()) {
      if (defaultProducts.length > 0) {
        setProducts(defaultProducts);
        setShowSuggestions(true);
      } else {
        loadDefaultProducts();
      }
    }
  };

  const handleInputBlur = (e) => {
    // Delay hiding suggestions to allow for clicks on dropdown items
    setTimeout(() => {
      // Check if focus moved to a dropdown item
      if (!e.relatedTarget || !e.relatedTarget.closest('.product-suggestions')) {
        setShowSuggestions(false);
      }
    }, 200);
  };

  const handleInputFocus = () => {
    if (!searchQuery.trim()) {
      if (defaultProducts.length > 0) {
        setProducts(defaultProducts);
        setShowSuggestions(true);
      } else {
        loadDefaultProducts();
      }
      return;
    }
    setShowSuggestions(true);
  };

  return {
    searchQuery,
    products,
    isLoading,
    showSuggestions,
    searchRef,
    handleInputChange,
    handleSelectProduct,
    handleInputBlur,
    handleInputFocus,
    setShowSuggestions,
  };
};

