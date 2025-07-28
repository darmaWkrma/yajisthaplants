import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="relative bg-cover bg-center text-white py-48"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542992234-636b46b33051?q=80&w=2070&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative container mx-auto text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Landscape & Gardening
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">
          We design, build, and maintain beautiful, sustainable outdoor spaces that you'll love for years to come.
        </p>
        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="bg-brand-yellow text-brand-dark-green font-bold hover:bg-brand-yellow/90 transition-transform hover:scale-105"
          >
            <Link to="/contact">Book an Appointment</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;