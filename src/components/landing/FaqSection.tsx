import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What types of landscaping services do you offer?",
    answer: "We offer a full range of services, including garden design, installation, maintenance, hardscaping (patios, walkways), irrigation systems, and outdoor lighting.",
  },
  {
    question: "How do I start a project with you?",
    answer: "Simply click the 'Book an Appointment' button to schedule a free consultation. We'll discuss your vision, assess your space, and provide a detailed proposal.",
  },
  {
    question: "Do you use eco-friendly practices?",
    answer: "Absolutely. Sustainability is at the core of our work. We prioritize using native plants, water-saving irrigation, and organic materials whenever possible.",
  },
];

const FaqSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark-green">Frequently Asked Questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-semibold">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-gray-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;