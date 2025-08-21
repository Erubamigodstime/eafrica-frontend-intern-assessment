// components/Cart.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

// Types
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}
interface CartItem extends Product {
  quantity: number;
}
interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

// ✅ Helper function to add items to cart from anywhere
export function addToCart(product: Product, qty: number = 1) {
  try {
    const stored = localStorage.getItem("cart");
    let cart: CartItem[] = stored ? JSON.parse(stored) : [];

    const existing = cart.find((p) => p.id === product.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ ...product, quantity: qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (err) {
    console.error("Failed to add to cart", err);
  }
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // ✅ Load cart when opened
  useEffect(() => {
    if (!isOpen) return;
    try {
      const stored = localStorage.getItem("cart");
      setCartItems(stored ? JSON.parse(stored) : []);
    } catch (err) {
      console.error("Failed to load cart", err);
    }
  }, [isOpen]);

  // ✅ Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Subtotal
  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  // Handlers
  const handleRemove = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleQuantityChange = (id: number, nextQty: number) => {
    const qty = Math.max(1, nextQty);
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleClear = () => setCartItems([]);

  const goToCheckout = () => {
    try {
      localStorage.setItem("checkoutCart", JSON.stringify(cartItems));
      localStorage.setItem("checkoutSubtotal", String(subtotal));
    } catch { }
    onClose();
    router.push("/checkout");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform transition-transform">
          <div className="flex h-full flex-col bg-zinc-950 shadow-xl">
            {/* Header */}
            <div className="flex items-start justify-between px-4 py-6 sm:px-6 border-b border-zinc-800">
              <h2 className="text-lg font-semibold text-white">Shopping Cart</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              {cartItems.length > 0 ? (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex space-x-4">
                      <div className="w-20 h-20 bg-white rounded-md p-2 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-white line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="text-xs text-gray-400 capitalize mt-1">
                            {item.category}
                          </p>
                        </div>

                        <div className="flex items-end justify-between">
                          {/* Qty controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity - 1)
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md bg-zinc-800 text-white disabled:opacity-50 cursor-pointer"
                              disabled={item.quantity <= 1}
                            >
                              –
                            </button>
                            <span className="min-w-[2ch] text-white text-sm text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity + 1)
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md bg-zinc-800 text-white cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-semibold text-white">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                              onClick={() => handleRemove(item.id)}
                              className="text-xs text-red-400 hover:text-red-300 transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <h3 className="text-white font-medium mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-400 text-sm">
                    Add some items to get started
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-zinc-800 px-4 py-6 sm:px-6">
                <div className="flex justify-between text-base font-semibold text-white mb-4">
                  <p>Subtotal</p>
                  <p>${subtotal.toFixed(2)}</p>
                </div>

                <div className="flex gap-3 mb-4">
                  <button
                    onClick={handleClear}
                    className="w-1/2 bg-zinc-800 text-white font-semibold py-3 px-6 rounded-xl hover:bg-zinc-700 transition-colors cursor-pointer"
                  >
                    Clear Cart
                  </button>
                  <button
                    onClick={goToCheckout}
                    className="w-1/2 bg-white text-black font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    Checkout
                  </button>
                </div>

                <div className="text-center">
                  <button
                    onClick={onClose}
                    className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    Continue Shopping →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
