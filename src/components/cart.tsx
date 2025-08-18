"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface CartItem {
  id: number;
  userId: number;
  date: string;
  products: Array<{
    productId: number;
    quantity: number;
  }>;
}

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

interface CartComponentProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartComponentProps) {
  const [cartData, setCartData] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();


  useEffect(() => {
    if (isOpen) {
      Promise.all([
        fetch("https://fakestoreapi.com/carts").then((res) => res.json()),
        fetch("https://fakestoreapi.com/products").then((res) => res.json()),
      ])
        .then(([cartsData, productsData]) => {
          setCartData(cartsData.slice(0, 1));
          setProducts(productsData);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching cart data:", error);
          setLoading(false);
        });
    }
  }, [isOpen]);

  const getCartItems = () => {
    if (!cartData.length || !products.length) return [];

    const cart = cartData[0];
    return cart.products
      .map((cartProduct) => {
        const product = products.find((p) => p.id === cartProduct.productId);
        return {
          ...product,
          quantity: cartProduct.quantity,
        };
      })
      .filter(Boolean);
  };

  const cartItems = getCartItems();
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item?.price || 0) * (item?.quantity || 0),
    0
  );

  if (!isOpen) return null;

  const handleRemove = async (productId: number) => {
    if (!cartData.length) return;

    const cart = cartData[0];
    const updatedProducts = cart.products.filter(
      (p) => p.productId !== productId
    );

    const updatedCart = { ...cart, products: updatedProducts };
    setCartData([updatedCart]);
  }
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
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
                className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <span className="sr-only">Close cart</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex space-x-4 animate-pulse">
                      <div className="w-20 h-20 bg-zinc-800 rounded-md"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
                        <div className="h-3 bg-zinc-800 rounded w-1/2"></div>
                        <div className="h-4 bg-zinc-800 rounded w-1/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : cartItems.length > 0 ? (
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <div
                      key={`${item?.id}-${index}`}
                      className="flex space-x-4"
                    >
                      <div className="w-20 h-20 bg-white rounded-md p-2 flex-shrink-0">
                        <img
                          src={item?.image}
                          alt={item?.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-white line-clamp-2">
                            {item?.title}
                          </h3>
                          <p className="text-xs text-gray-400 capitalize mt-1">
                            {item?.category}
                          </p>
                        </div>
                        <div className="flex items-end justify-between">
                          <p className="text-sm text-gray-400">
                            Qty {item?.quantity}
                          </p>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-white">
                              $
                              {(
                                (item?.price || 0) * (item?.quantity || 0)
                              ).toFixed(2)}
                            </p>
                            <button
                              onClick={() => handleRemove(item?.id!)}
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
                  <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                    <svg
                      className="w-8 h-8 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5-2.5M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z"
                      />
                    </svg>
                  </div>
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
                <p className="text-sm text-gray-400 mb-6">
                  Shipping and taxes calculated at checkout.
                </p>
                <button
                  onClick={() => router.push("/checkout")}
                  className="w-full bg-white text-black font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors mb-4">
                  Checkout
                </button>
                <div className="text-center">
                  <button
                    onClick={onClose}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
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
