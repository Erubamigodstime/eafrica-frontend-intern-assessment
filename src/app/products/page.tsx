import Navbar from "@/components/navbar";
import Product from "@/components/product";

export const metadata = {
  title: "Products | NYX",
  description: "Explore our exclusive range of products at NYX.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-20">
      <div className="static">
        <Navbar />
      </div>
      <Product />
    </div>
  );
}
