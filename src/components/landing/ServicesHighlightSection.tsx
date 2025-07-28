import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Sun, Wind } from "lucide-react";

const services = [
  {
    icon: Leaf,
    title: "Transforming Gardens",
    description: "From concept to creation, we craft stunning garden designs tailored to your vision and lifestyle.",
  },
  {
    icon: Sun,
    title: "Outdoor Spaces",
    description: "We create functional and beautiful outdoor living areas, including patios, walkways, and lighting.",
  },
  {
    icon: Wind,
    title: "Eco-Friendly Practices",
    description: "Our commitment to sustainability means using native plants and water-wise solutions.",
  },
];

const ServicesHighlightSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark-green">Our Core Services</h2>
          <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of services to meet all your landscaping needs.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesHighlightSection;