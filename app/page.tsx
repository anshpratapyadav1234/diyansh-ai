import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/features/Hero";
import Features from "@/components/features/Features";

import Steps from "@/components/features/Steps";
import Destinations from "@/components/features/Destinations";
import Pricing from "@/components/features/Pricing";
import Footer from "@/components/layout/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Steps />
      <Destinations />
      <Pricing />
       <Footer />
    </>
  );
}