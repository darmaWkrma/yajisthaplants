const ClientTrustSection = () => {
  const logos = ["FORBES", "TechCrunch", "WIRED", "The Verge", "Bloomberg"];

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto text-center">
        <p className="text-sm font-semibold text-gray-600 tracking-wider uppercase">
          Trusted by 25,000+ world-class brands
        </p>
        <div className="mt-6 flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4">
          {logos.map((logo) => (
            <span key={logo} className="text-2xl font-bold text-gray-400">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientTrustSection;