"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

type CartItem = Product & { quantity: number };

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [quantity, setQuantity] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (!product) return;
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      const cart: CartItem[] = JSON.parse(storedCart);
      const existingItem = cart.find((item) => item.id === product.id);
      if (existingItem) setQuantity(existingItem.quantity);
    }
  }, [product]);

  useEffect(() => {
    if (!isOpen) {
      setShowMessage(false);
    }
  }, [isOpen]);

  const updateCart = (newCart: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const handleAdd = () => {
    if (!product) return;
    const storedCart = localStorage.getItem("cart");
    let cart: CartItem[] = storedCart ? JSON.parse(storedCart) : [];

    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
      setQuantity(existingItem.quantity);
    } else {
      cart.push({ ...product, quantity: 1 });
      setQuantity(1);
    }

    updateCart(cart);

    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  const handleIncrement = () => {
    if (!product) return;
    const storedCart = localStorage.getItem("cart");
    if (!storedCart) return;
    const cart: CartItem[] = JSON.parse(storedCart);
    const newCart = cart.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setQuantity(quantity + 1);
    updateCart(newCart);
  };

  const handleDecrement = () => {
    if (!product) return;
    const storedCart = localStorage.getItem("cart");
    if (!storedCart) return;

    let cart: CartItem[] = JSON.parse(storedCart);
    const existingItem = cart.find((item) => item.id === product.id);
    if (!existingItem) return;

    if (existingItem.quantity === 1) {
      cart = cart.filter((item) => item.id !== product.id);
      setQuantity(0);
    } else {
      cart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item
      );
      setQuantity(quantity - 1);
    }

    updateCart(cart);
  };

  const renderStars = (rating: number) =>
    [...Array(5)].map((_, i) => (
      <span key={i} className={`text-lg ${i < Math.floor(rating) ? "text-yellow-400" : "text-gray-600"}`}>
        ★
      </span>
    ));

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[90vh] mx-4 bg-zinc-950 rounded-xl shadow-2xl overflow-hidden opacity-90 flex flex-col">

        {/* Framer Motion success message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-2 rounded shadow-lg z-50"
            >
              Product added successfully!
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 p-2 rounded-md text-gray-400 hover:text-white hover:bg-zinc-800 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-full">
            <div className="aspect-square lg:aspect-auto bg-white p-4 lg:p-8 flex items-center justify-center">
              <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
            </div>

            <div className="flex flex-col justify-between p-6 lg:p-8 min-h-full">
              <div className="flex-1">
                <div className="mb-4">
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-2 font-medium">{product.category}</p>
                  <h2 className="text-xl lg:text-2xl font-bold text-white pr-8 leading-tight">{product.title}</h2>
                </div>

                <div className="mb-6">
                  <p className="text-2xl lg:text-3xl font-bold text-white mb-4">${product.price}</p>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center gap-1">{renderStars(product.rating.rate)}</div>
                    <span className="text-sm text-gray-400">{product.rating.rate} ({product.rating.count} reviews)</span>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
                    <p className="text-gray-300 leading-relaxed text-sm">{product.description}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-800 lg:border-t-0 lg:pt-0">
                {quantity === 0 ? (
                  <button
                    onClick={handleAdd}
                    type="button"
                    className="w-full rounded-xl bg-white text-black font-semibold py-3 px-6 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    Add to Cart - ${product.price}
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-3 text-black">
                    <button onClick={handleDecrement} className="bg-white px-3 py-1 rounded cursor-pointer">-</button>
                    <span className="text-white">{quantity}</span>
                    <button onClick={handleIncrement} className="bg-white px-3 py-1 rounded cursor-pointer">+</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
