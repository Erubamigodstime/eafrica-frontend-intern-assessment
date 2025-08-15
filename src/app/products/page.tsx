import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Product from "@/components/product";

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
