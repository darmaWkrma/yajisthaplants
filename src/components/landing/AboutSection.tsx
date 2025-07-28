import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Target } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1587334274328-64186a80a93d?q=80&w=1974&auto=format&fit=crop"
            alt="Gardener"
            className="rounded-lg shadow-xl object-cover w-full h-full"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark-green">
            The Story Behind Our Landscaping Excellence
          </h2>
          <p className="mt-4 text-gray-600">
            Founded with a passion for nature and design, our company has grown from a small local team to a leading landscaping service. We believe every outdoor space has the potential to be a sanctuary, and our mission is to bring that vision to life with creativity, expertise, and sustainable practices.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <Target className="w-8 h-8 text-primary" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                To create beautiful and sustainable landscapes that enrich lives and connect people with nature.
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex-row items-center gap-4">
                <Eye className="w-8 h-8 text-primary" />
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                To be the most trusted and innovative landscaping partner, renowned for our design and quality.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;