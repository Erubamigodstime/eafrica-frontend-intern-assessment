import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen pt-[100px]">
      <div className="static">
        <Navbar />
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-6xl font-bold text-white mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-white mb-4">
            Product Not Found
          </h2>
          <p className="text-gray-400 mb-8">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="rounded-xl bg-white text-black font-semibold py-3 px-6 hover:bg-gray-100 transition-colors mr-4"
          >
            Go Back
          </button>
          <a
            href="/products"
            className="rounded-xl border border-zinc-700 text-white font-semibold py-3 px-6 hover:bg-zinc-800 transition-colors inline-block"
          >
            View All Products
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
