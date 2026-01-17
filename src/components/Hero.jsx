export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 text-center">
      
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
        Support Health.
        <br />
        <span className="text-[#F9736B]">Empower Community.</span>
      </h2>

      {/* Description */}
      <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-base sm:text-lg">
        A simple healthcare support platform connecting patients with
        caring volunteers through smart automation and quick assistance.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button className="bg-[#F9736B] hover:bg-[#f85f55] transition text-white px-8 py-3 rounded-full text-sm font-medium">
          Get Support
        </button>

        <button className="border border-[#F9736B] text-[#F9736B] hover:bg-[#F9736B] hover:text-white transition px-8 py-3 rounded-full text-sm font-medium">
          Become a Volunteer
        </button>
      </div>

    </section>
  );
}
