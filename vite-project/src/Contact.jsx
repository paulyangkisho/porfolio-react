import React, { useState } from "react";
import emailjs from "emailjs-com";
import { Mail, Phone } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "your_service_id",   // 🔹 replace with EmailJS Service ID
        "your_template_id",  // 🔹 replace with EmailJS Template ID
        form,
        "your_public_key"    // 🔹 replace with EmailJS Public Key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          setForm({ name: "", email: "", message: "" });
          setLoading(false);
        },
        (error) => {
          alert("❌ Failed to send message. Try again.");
          console.error(error.text);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="min-h-screen bg-white py-16 px-6 md:px-20">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12">
        Contact Me
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto space-y-5 bg-gray-50 p-6 rounded-xl shadow-md"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
        ></textarea>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {/* Extra Contact Info */}
      <div className="mt-8 text-center space-y-3">
        <p className="flex justify-center items-center space-x-2 text-gray-700">
          <Mail className="w-5 h-5 text-indigo-600" />
          <span>paulyangkisho@gmail.com</span>
        </p>
        <p className="flex justify-center items-center space-x-2 text-gray-700">
          <Phone className="w-5 h-5 text-indigo-600" />
          <span>+91 98765 43210</span>
        </p>
      </div>
    </section>
  );
}

export default Contact;
