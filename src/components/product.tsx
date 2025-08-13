"use client";

import { useEffect, useState } from "react";
import ProductModal from "./productModal";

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

export default function Product() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/")
      .then((response) => response.json())
      .then((data) => {
        setAllProducts(data);
        setProducts(data);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  useEffect(() => {
    if (selectedCategory === "all") {
      setProducts(allProducts);
    } else {
      const filtered = allProducts.filter(
        (product) => product.category === selectedCategory
      );
      setProducts(filtered);
    }
  }, [selectedCategory, allProducts]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <div className="px-8">
        <div className="flex justify-end mb-6">
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="px-4 py-2 rounded-md border border-zinc-700 bg-zinc-950 text-white text-sm outline-none focus:ring-2 focus:ring-foreground/20 appearance-none text-center"
          >
            <option value="all">All Categories</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
            <option value="jewelery">Jewelry</option>
            <option value="electronics">Electronics</option>
          </select>
        </div>
      </div>

      <div className="mt-6 px-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        {products?.map((product) => (
          <div
            key={product.id}
            className="group relative cursor-pointer"
            onClick={() => handleProductClick(product)}
          >
            <img
              alt={product.title}
              src={product.image}
              className="aspect-square w-full p-4 rounded-md bg-zinc-600 object-contain group-hover:bg-zinc-300 lg:aspect-auto lg:h-80 transition-all ease-in-out duration-700"
            />
            <div className="mt-4 flex justify-between">
              <div>
                <h3 className="text-sm text-gray-200 group-hover:text-white transition-colors">
                  {product.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500 capitalize">
                  {product.category}
                </p>

                <p className="text-lg font-black text-gray-200">
                  ${product.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={showModal}
        onClose={handleCloseModal}
      />
    </>
  );
}
