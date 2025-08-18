// components/Cart.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

interface ApiCartItem {
  productId: number;
  quantity: number;
}
interface ApiCart {
  id: number;
  userId: number;
  date: string;
  products: ApiCartItem[];
}
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}
interface MergedCartItem extends Product {
  quantity: number;
}
interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const router = useRouter();
  const [cartData, setCartData] = useState<ApiCart | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  //fetch on open
  useEffect(() => {
    if (!isOpen) return;

    const ac = new AbortController();
    const run = async () => {
      try {
        setLoading(true);
        setError(null);

        const [cartRes, productsRes] = await Promise.all([
          fetch("https://fakestoreapi.com/carts/1", { signal: ac.signal }),
          fetch("https://fakestoreapi.com/products", { signal: ac.signal }),
        ]);

        if (!cartRes.ok || !productsRes.ok) {
          throw new Error("Failed to fetch cart/products");
        }

        const cartJson: ApiCart = await cartRes.json();
        const productsJson: Product[] = await productsRes.json();

        setCartData(cartJson);
        setProducts(productsJson);
      } catch (e: any) {
        if (e.name !== "AbortError") {
          setError(e?.message ?? "Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    run();
    return () => ac.abort();
  }, [isOpen]);

  // Merge cart items with product details
  const cartItems: MergedCartItem[] = useMemo(() => {
    if (!cartData?.products?.length || !products.length) return [];
    return cartData.products
      .map((cp) => {
        const prod = products.find((p) => p.id === cp.productId);
        if (!prod) return null;
        return { ...prod, quantity: cp.quantity };
      })
      .filter(Boolean) as MergedCartItem[];
  }, [cartData, products]);

  // Subtotal
  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  // Handlers
  const handleRemove = (productId: number) => {
    if (!cartData) return;
    const updated = {
      ...cartData,
      products: cartData.products.filter((p) => p.productId !== productId),
    };
    setCartData(updated);
  };

  const handleQuantityChange = (productId: number, nextQty: number) => {
    if (!cartData) return;
    const qty = Math.max(1, nextQty);
    const updated = {
      ...cartData,
      products: cartData.products.map((p) =>
        p.productId === productId ? { ...p, quantity: qty } : p
      ),
    };
    setCartData(updated);
  };

  const handleClear = () => {
    if (!cartData) return;
    setCartData({ ...cartData, products: [] });
  };

  const goToCheckout = () => {
    try {
      localStorage.setItem("checkoutCart", JSON.stringify(cartItems));
      localStorage.setItem("checkoutSubtotal", String(subtotal));
    } catch {}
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
                className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <span className="sr-only">Close cart</span>
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex space-x-4 animate-pulse">
                      <div className="w-20 h-20 bg-zinc-800 rounded-md" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-zinc-800 rounded w-3/4" />
                        <div className="h-3 bg-zinc-800 rounded w-1/2" />
                        <div className="h-4 bg-zinc-800 rounded w-1/4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                <p className="text-red-400">{error}</p>
              ) : cartItems.length > 0 ? (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex space-x-4">
                      <div className="w-20 h-20 bg-white rounded-md p-2 flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-white line-clamp-2">{item.title}</h3>
                          <p className="text-xs text-gray-400 capitalize mt-1">{item.category}</p>
                        </div>

                        <div className="flex items-end justify-between">
                          {/* Qty controls */}
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-md bg-zinc-800 text-white disabled:opacity-50"
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                            >
                              –
                            </button>
                            <span className="min-w-[2ch] text-white text-sm text-center">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-md bg-zinc-800 text-white"
                              aria-label="Increase quantity"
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
                  <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5-2.5M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                  </div>
                  <h3 className="text-white font-medium mb-2">Your cart is empty</h3>
                  <p className="text-gray-400 text-sm">Add some items to get started</p>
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
                    className="w-1/2 bg-zinc-800 text-white font-semibold py-3 px-6 rounded-xl hover:bg-zinc-700 transition-colors"
                  >
                    Clear Cart
                  </button>
                  <button
                    onClick={goToCheckout}
                    className="w-1/2 bg-white text-black font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    Checkout
                  </button>
                </div>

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
