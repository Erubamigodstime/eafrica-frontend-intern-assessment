"use client";

import { useEffect, useState } from "react";

export default function BestSellers() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.slice(0, 4));
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div className="mb-10 p">
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="flex justify-between items-center gap-6">
          <h2 className="text-5xl tracking-tight text-white font-heading">
            Our Best Sellers
          </h2>
          <a
            href="/products"
            className="border-0 text-zinc-100 font-sans font-bold"
          >
            See more
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products?.map((product) => (
            <div key={product.id} className="group relative">
              <img
                alt={product.imageAlt}
                src={product.image}
                className="aspect-square w-full p-4 rounded-md bg-zinc-600 object-contain group-hover:opacity-75 lg:aspect-auto lg:h-80"
              />
              <div className="mt-4 flex justify-between">
                {/* Title */}
                <div>
                  <h3 className="text-sm text-gray-200">
                    <a href={product.href}>
                      <span aria-hidden="true" className="absolute inset-0" />
                      {product.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 capitalize">
                    {product.category}
                  </p>

                  <p className="text-lg font-black text-gray-200">
                    ₦{product.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
