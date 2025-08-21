"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface CartItem extends Product {
  quantity: number;
}

function renderStars(rating: number) {
  return Array.from({ length: 5 }, (_, i) => (
    <span
      key={i}
      className={`text-lg ${i < Math.floor(rating) ? "text-yellow-400" : "text-gray-600"}`}
    >
      ★
    </span>
  ));
}

export default function ProductDetailClient() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get("productId");

  useEffect(() => {
    if (!productId) {
      setError(true);
      setLoading(false);
      return;
    }

    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);

        // Initialize quantity from cart
        const storedCart = localStorage.getItem("cart");
        if (storedCart) {
          const cart: CartItem[] = JSON.parse(storedCart);
          const existingItem = cart.find((item) => item.id === data.id);
          if (existingItem) setQuantity(existingItem.quantity);
        }
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
        setError(true);
        setLoading(false);
      });
  }, [productId]);

  const handleBackClick = () => {
    router.back();
  };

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

  if (loading) {
    return (
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="aspect-square bg-gray-200 animate-pulse rounded-xl"></div>
            <div className="flex flex-col space-y-6">
              <div className="h-8 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-12 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-6 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-gray-400 mb-6">The requested product could not be found.</p>
          <button
            onClick={handleBackClick}
            className="rounded-xl bg-white text-black font-semibold py-3 px-6 hover:bg-gray-100 transition-colors"
          >
            ← Back to Products
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 container mx-auto px-4 py-8 relative">
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-2 rounded shadow-lg z-50"
          >
            Product added successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="aspect-square bg-white p-8 rounded-xl flex items-center justify-center">
            <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain" />
          </div>

          {/* Product Details */}
          <div className="flex flex-col space-y-6">
            <div>
              <p className="text-sm text-gray-400 uppercase tracking-wider mb-2 font-medium">{product.category}</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight">{product.title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">{renderStars(product.rating.rate)}</div>
              <span className="text-gray-400">{product.rating.rate} ({product.rating.count} reviews)</span>
            </div>

            <div className="text-4xl font-bold text-white">${product.price}</div>

            <div className="prose prose-gray max-w-none">
              <h3 className="text-xl font-semibold text-white mb-4">Description</h3>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            <div className="space-y-4 pt-6 border-t border-zinc-800">
              {quantity === 0 ? (
                <button
                  onClick={handleAdd}
                  type="button"
                  className="w-full rounded-xl bg-white text-black font-semibold py-4 px-8 hover:bg-gray-100 transition-colors text-lg cursor-pointer"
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

              <button
                type="button"
                onClick={handleBackClick}
                className="w-full rounded-xl border border-zinc-700 text-white font-semibold py-4 px-8 hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                ← Back to Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
