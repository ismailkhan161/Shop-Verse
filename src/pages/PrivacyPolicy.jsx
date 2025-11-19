import { useEffect } from "react";

export default function PrivacyPolicy() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
      
      {/* Header */}
      <section className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">Privacy Policy</h1>
        <p className="text-blue-800 text-lg">
          Your privacy is important to us. We are committed to protecting your personal information.
        </p>
      </section>

      {/* Data Collection */}
      <section className="bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">Information We Collect</h2>
        <p className="text-blue-800 text-sm md:text-base leading-relaxed">
          We collect personal information such as your name, email address, and payment details to provide our services efficiently. This information is kept secure and confidential.
        </p>
      </section>

      {/* Usage */}
      <section className="bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">How We Use Information</h2>
        <p className="text-blue-800 text-sm md:text-base leading-relaxed">
          Your information is used to process orders, provide customer support, and improve your shopping experience. We never sell your data to third parties.
        </p>
      </section>

      {/* Security */}
      <section className="bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">Security</h2>
        <p className="text-blue-800 text-sm md:text-base leading-relaxed">
          We implement strong security measures to protect your personal information from unauthorized access, alteration, or disclosure.
        </p>
      </section>

      {/* Contact */}
      <section className="bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2">Contact Us</h2>
        <p className="text-blue-800 text-sm md:text-base leading-relaxed">
          If you have any questions about our Privacy Policy, please contact us at <strong>support@shopverse.com</strong>.
        </p>
      </section>
      
    </div>
  );
}
