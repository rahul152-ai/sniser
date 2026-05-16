import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import StepsBar from "@/components/StepsBar";
import HowItWorks from "@/components/HowItWorks";
import TapIntoNetwork from "@/components/TapIntoNetwork";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <StepsBar />
      <HowItWorks />
      <TapIntoNetwork />
      <Footer />
    </main>
  );
}
