import { useEffect } from "react";

export default function About() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
          About ShopVerse
        </h1>
        <p className="text-lg md:text-xl text-blue-800">
          Your trusted e-commerce platform for quality products and seamless shopping experience.
        </p>
      </section>

      {/* Our Mission */}
      <section className="mb-12 bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">Our Mission</h2>
        <p className="text-blue-800 text-sm md:text-base leading-relaxed">
          At ShopVerse, our mission is to provide customers with a wide range of products at the best prices, with excellent service and a smooth shopping experience. We aim to make online shopping easy, reliable, and enjoyable.
        </p>
      </section>

      {/* Our Vision */}
      <section className="mb-12 bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">Our Vision</h2>
        <p className="text-blue-800 text-sm md:text-base leading-relaxed">
          Our vision is to become the most trusted online marketplace where customers can find the products they love, while we maintain transparency, quality, and innovation at the core of our operations.
        </p>
      </section>

      {/* Our Values */}
      <section className="bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-3">Our Values</h2>
        <ul className="list-disc list-inside text-blue-800 text-sm md:text-base space-y-1">
          <li>Customer First: Prioritizing customer satisfaction above all.</li>
          <li>Quality: Providing high-quality products consistently.</li>
          <li>Innovation: Continuously improving our platform and services.</li>
          <li>Integrity: Transparent and honest in all our dealings.</li>
        </ul>
      </section>
    </div>
  );
}
