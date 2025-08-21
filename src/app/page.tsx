import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import BestSellers from "@/components/BestSellers";
import Footer from "@/components/Footer";

import React from "react";

export default function Home({ Component, pageProps }: any): React.ReactElement {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutUs />
      <BestSellers />
      <Footer />
    </>);
}
