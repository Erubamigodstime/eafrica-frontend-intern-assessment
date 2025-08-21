"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import ProductModal from "./ProductModal";
import Cart from "./Cart";

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export default function Navbar() {
  const [searchValue, setSearchValue] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/")
      .then((response) => response.json())
      .then((data) => {
        setAllProducts(data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  useEffect(() => {
    if (searchValue.length > 0) {
      const regex = new RegExp(searchValue, "gi");
      let filtered = allProducts.filter((product) => regex.test(product.title));

      // Filter by category if one is selected
      if (selectedCategory) {
        filtered = filtered.filter(
          (product) => product.category === selectedCategory
        );
      }

      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [searchValue, allProducts, selectedCategory]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleSearchFocus = () => {
    setShowSuggestions(true);
  };

  const handleSearchBlur = () => {
    setTimeout(() => setShowSuggestions(false), 200);
  };

  const handleSuggestionClick = async (product: any) => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${product.id}`
      );
      const productDetails = await response.json();

      setSelectedProduct(productDetails);
      setShowModal(true);
      setSearchValue("");
      setSuggestions([]);
      setShowSuggestions(false);
    } catch (error) {
      console.error("Error fetching product details:", error);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleCloseCart = () => {
    setShowCart(false);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`flex items-center justify-between gap-5 px-5 py-4 fixed top-0 w-full z-50 ${
        isScrolled ? "bg-zinc-950" : "bg-transparent"
      } transition-all duration-300`}
    >
      <a href="/">
        <Image src="/NYX-logo.svg" alt="NYX" width={80} height={32} priority />
      </a>

      <div className="flex items-center gap-2 flex-1 max-w-xl relative">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            ref={searchInputRef}
            type="search"
            name="search"
            id="search"
            autoComplete="off"
            value={searchValue}
            onChange={handleSearchChange}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
            placeholder="Search products"
            className="w-full h-12 rounded-xl border border-zinc-700  bg-zinc-950 pl-9 pr-3 text-sm outline-none shadow-sm focus:ring-2 focus:ring-foreground/20 opacity-70 backdrop-blur-xs"
            aria-label="Search products"
          />
        </div>

        <select
          name="category"
          id="category"
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="w-20 h-12 rounded-br-xl rounded-tr-xl border border-zinc-700 bg-zinc-950 px-3 text-sm outline-none focus:ring-2 focus:ring-foreground/20 appearance-none backdrop-blur-xs flex align-center justify-center text-center absolute right-0"
          aria-label="Select category"
        >
          <option value="">All</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
        </select>

        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions absolute top-full left-0 mt-2 w-full bg-zinc-950 opacity-95 backdrop-blur-xs rounded-lg shadow-lg z-10 overflow-hidden">
            <ul className="flex flex-col font-sans font-semibold">
              {suggestions.map((product) => (
                <li
                  key={product.id}
                  className="hover:bg-gray-600 w-full h-full p-3 cursor-pointer text-white text-sm"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSuggestionClick(product)}
                >
                  <div className="truncate">{product.title}</div>
                  <div className="text-xs text-gray-400 capitalize">
                    {product.category}
                  </div>
                </li>
              ))}
              <li className="hover:bg-gray-600 w-full h-full p-3 cursor-pointer text-zinc-400 font-light text-center text-sm">
                Nothing more to see here
              </li>
            </ul>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleCartClick}
        aria-label="Open cart"
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-zinc-950 text-white hover:bg-black/[.03] opacity-70 backdrop-blur-xs  cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h7.72a2 2 0 0 0 2-1.61L21 6H6" />
        </svg>
      </button>

      <ProductModal
        product={selectedProduct}
        isOpen={showModal}
        onClose={handleCloseModal}
      />

      <Cart isOpen={showCart} onClose={handleCloseCart} />
    </nav>
  );
}
