import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Product from "@/components/Product";

export const metadata = {
  title: "Products | NYX",
  description: "Explore our exclusive range of products at NYX.",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col pt-[100px]">
      <div className="static">
        <Navbar />
      </div>
      <Product initialProducts={[]} />
      <Footer />
    </div>
  );
}
