import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-black/10 py-12 mt-10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Image
              src="/NYX-logo.svg"
              alt="NYX"
              width={100}
              height={32}
              className="mb-4"
            />
            <p className="text-gray-100 text-sm leading-relaxed max-w-md">
              Your premium destination for quality fashion, electronics, and
              jewelry. Spend like no one's watching.
            </p>
          </div>

          <div>
            <h3 className="font-black font-sans text-gray-100 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-gray-600 hover:text-gray-100 text-sm transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="text-gray-600 hover:text-gray-100 text-sm transition-colors"
                >
                  Products
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-black font-sans text-gray-100 mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/products?category=men's clothing"
                  className="text-gray-600 hover:text-gray-100 text-sm transition-colors"
                >
                  Men's Clothing
                </a>
              </li>
              <li>
                <a
                  href="/products?category=women's clothing"
                  className="text-gray-600 hover:text-gray-100 text-sm transition-colors"
                >
                  Women's Clothing
                </a>
              </li>
              <li>
                <a
                  href="/products?category=jewelery"
                  className="text-gray-600 hover:text-gray-100 text-sm transition-colors"
                >
                  Jewelry
                </a>
              </li>
              <li>
                <a
                  href="/products?category=electronics"
                  className="text-gray-600 hover:text-gray-100 text-sm transition-colors"
                >
                  Electronics
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-black/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} NYX Store. All rights reserved.
          </p>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="sr-only">Twitter</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.014 5.367 18.648.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447c0-1.297.49-2.448 1.418-3.323.928-.875 2.026-1.315 3.323-1.315 1.297 0 2.395.44 3.323 1.315.928.875 1.418 2.026 1.418 3.323 0 1.297-.49 2.448-1.418 3.244-.928.796-2.026 1.297-3.323 1.297zm7.83-9.404c-.315 0-.612-.122-.834-.344a1.173 1.173 0 01-.344-.834c0-.315.122-.612.344-.834.222-.222.519-.344.834-.344s.612.122.834.344c.222.222.344.519.344.834 0 .315-.122.612-.344.834a1.173 1.173 0 01-.834.344z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
