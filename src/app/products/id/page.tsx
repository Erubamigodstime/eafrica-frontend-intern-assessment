import { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ProductDetailClient from "./ProductDetailClient";

export const metadata: Metadata = {
  title: "Product Details | NYX",
  description: "View detailed information about our products.",
};

export default function ProductDetailPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[100px]">
      <div className="static">
        <Navbar />
      </div>
      <Suspense fallback={
        <div className="flex justify-center items-center h-64">
          <div className="text-white">Loading product details...</div>
        </div>
      }>
        <ProductDetailClient />
      </Suspense>
      <Footer />
    </div>
  );
}
