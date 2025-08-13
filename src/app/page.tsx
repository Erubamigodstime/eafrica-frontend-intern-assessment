import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import AboutUs from "@/components/aboutUs";
import BestSellers from "@/components/bestSellers";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutUs />
      <BestSellers />
      <Footer />
    </>
  );
}
