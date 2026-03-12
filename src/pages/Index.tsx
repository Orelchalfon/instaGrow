import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DFYBanner from "@/components/DFYBanner";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import Settings from "@/components/Settings";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Features />
      <DFYBanner />
      <Pricing />
      <Footer />
      <Settings />
    </div>
  );
};

export default Index;
