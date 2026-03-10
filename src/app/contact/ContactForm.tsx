"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to an API
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {isSubmitted && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl">
          ✅ Thank you for your message! We&apos;ll get back to you soon.
        </div>
      )}

      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-brown-dark mb-2"
        >
          Your Name
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-brown-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-pink focus:border-transparent transition-all"
          placeholder="John Doe"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-brown-dark mb-2"
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-brown-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-pink focus:border-transparent transition-all"
          placeholder="john@example.com"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-brown-dark mb-2"
        >
          Your Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-brown-dark placeholder:text-warm-gray/50 focus:outline-none focus:ring-2 focus:ring-pink focus:border-transparent transition-all resize-none"
          placeholder="Tell us what you need..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-pink text-white font-semibold py-3 px-8 rounded-full hover:bg-pink-dark hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
      >
        Send Message
      </button>
    </form>
  );
}
