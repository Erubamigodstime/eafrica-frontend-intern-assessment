"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import OrderSummary from "@/components/OrderSummary";

interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
}

interface CartProduct {
    productId: number;
    quantity: number;
}

export default function OrderSummaryPage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [products, setProducts] = useState<Product[]>([]);
    const [cartProducts, setCartProducts] = useState<CartProduct[]>([]);
    const [loading, setLoading] = useState(true);

    const fullName = searchParams.get("fullName") ?? "";

    const addressParts = [
        searchParams.get("address"),
        searchParams.get("city"),
        searchParams.get("country"),
    ].filter(Boolean);

    const address = addressParts.join(", ");

    useEffect(() => {
        const fetchCartAndProducts = async () => {
            try {
                const cartRes = await fetch("https://fakestoreapi.com/carts/1");
                const cartData = await cartRes.json();
                setCartProducts(cartData.products);

                const productsRes = await fetch("https://fakestoreapi.com/products");
                const productsData = await productsRes.json();
                setProducts(productsData);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchCartAndProducts();
    }, []);

    const mergedProducts = cartProducts
        .map((cp) => {
            const product = products.find((p) => p.id === cp.productId);
            return product ? { ...product, quantity: cp.quantity } : null;
        })
        .filter(Boolean) as any[];

    const total = mergedProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleConfirm = () => {
        const orderNumber = Date.now();
        const query = new URLSearchParams({
            orderNumber: orderNumber.toString(),
            fullName,
            address,
            total: total.toString(),
            products: JSON.stringify(mergedProducts),
        }).toString();
        router.push(`/order-confirmation?${query}`);
    };


    if (loading) return <div className="text-center text-white mt-10">Loading...</div>;

    return (
        <OrderSummary
            fullName={fullName}
            address={address}
            products={mergedProducts}
            total={total}
            onConfirm={handleConfirm}
        />
    );
}
