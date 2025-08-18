"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import OrderSummary from "@/components/OrderSummary";

interface ProductItem {
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [products, setProducts] = useState<ProductItem[]>([]);

useEffect(() => {
  setOrderNumber(searchParams.get("orderNumber"));
  setFullName(searchParams.get("fullName"));

  const addressParts = [
    searchParams.get("address"),
    searchParams.get("city"),
    searchParams.get("country"),
  ].filter(Boolean);

  setAddress(addressParts.join(", "));
  setTotal(Number(searchParams.get("total") ?? 0));

  const productsParam = searchParams.get("products");
  if (productsParam) {
    try {
      setProducts(JSON.parse(productsParam));
    } catch (e) {
      console.error("Failed to parse products", e);
    }
  }
}, [searchParams]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-950">
      <h1 className="text-2xl font-bold mb-6 text-center text-white">
        🎉 Thank you for your order{fullName ? `, ${fullName}` : ""}!
      </h1>

      <OrderSummary
        fullName={fullName ?? ""}
        address={address ?? ""}
        products={products}
        total={total}
      />

      <div className="mt-6 text-center text-white">
        <p className="text-lg font-medium">
          Your order number is:{" "}
          <span className="font-bold text-green-600">{orderNumber ?? "Loading..."}</span>
        </p>
        <p className="text-sm text-gray-400 mt-2">
          You’ll receive an email confirmation with your order details shortly.
        </p>
      </div>
    </div>
  );
}
