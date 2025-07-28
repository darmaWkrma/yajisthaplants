import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";

const VideoSection = () => {
  return (
    <section className="py-24 bg-brand-dark-green text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          See Our Craftsmanship in Action
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-300">
          Watch how we transform ordinary spaces into breathtaking landscapes.
        </p>
        <div className="mt-8 relative max-w-4xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1558303522-d64a22553a8a?q=80&w=2070&auto=format&fit=crop"
            alt="Drone view of a garden"
            className="rounded-lg shadow-2xl w-full"
          />
          <div className="absolute inset-0 bg-black/30 rounded-lg flex items-center justify-center">
            <Button variant="ghost" size="lg" className="text-white hover:bg-white/20 h-24 w-24 rounded-full">
              <PlayCircle className="w-20 h-20" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;