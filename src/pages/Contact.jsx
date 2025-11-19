import { useEffect, useState } from "react";

export default function Contact() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-600 mb-3">Contact Us</h1>
        <p className="text-blue-800">
          For any inquiries, please fill the form below or email us at{" "}
          <strong>support@shopverse.com</strong>.
        </p>
      </section>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-blue-50 p-6 rounded shadow-sm space-y-4"
      >
        <div>
          <label className="block text-blue-700 font-semibold mb-1">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-blue-700 font-semibold mb-1">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-blue-700 font-semibold mb-1">Message</label>
          <textarea
            placeholder="Your Message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full border px-3 py-2 rounded h-32 focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition font-semibold w-full"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
