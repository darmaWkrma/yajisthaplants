import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah L.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review: "They completely transformed my backyard! The team was professional, creative, and the result exceeded all my expectations. I couldn't be happier.",
  },
  {
    name: "Michael B.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review: "The best landscaping service in town. Their attention to detail is incredible. Our garden has never looked better. Highly recommended!",
  },
];

const TestimonialSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark-green">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Avatar>
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <p className="ml-4 font-semibold">{testimonial.name}</p>
                </div>
                <blockquote className="italic text-gray-600">
                  "{testimonial.review}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;