import Image from "next/image";
import { SectionHeading } from "@/components/ui/Common";
import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Sweet Crumbs Bakery",
  description:
    "Get in touch with Sweet Crumbs Bakery. Visit us, call us, or send us a message. We'd love to hear from you!",
};

const contactInfo = [
  {
    icon: "📍",
    title: "Visit Us",
    details: ["123 Baker Street", "Sweetville, CA 90210"],
  },
  {
    icon: "📞",
    title: "Call Us",
    details: ["(555) 123-4567", "Mon–Sat: 7am – 7pm"],
  },
  {
    icon: "✉️",
    title: "Email Us",
    details: ["hello@sweetcrumbs.com", "We reply within 24 hours"],
  },
];

const openingHours = [
  { day: "Monday – Friday", hours: "7:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 6:00 PM" },
  { day: "Sunday", hours: "9:00 AM – 3:00 PM" },
];

export default function ContactPage() {
  return (
    <>
      {/* ========== HERO BANNER ========== */}
      <section className="relative h-64 md:h-80 flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=1920&h=600&fit=crop"
            alt="Sweet Crumbs Bakery storefront"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-brown-dark/70" />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Contact Us
          </h1>
          <p className="text-cream-dark text-lg">We&apos;d love to hear from you</p>
        </div>
      </section>

      {/* ========== CONTACT INFO CARDS ========== */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-4xl mb-4 block">{info.icon}</span>
                <h3 className="text-xl font-semibold text-brown-dark mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-warm-gray">
                    {detail}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* ========== FORM & MAP ========== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <SectionHeading title="Send Us a Message" />
              <ContactForm />
            </div>

            {/* Map & Hours */}
            <div>
              <SectionHeading title="Find Us" />

              {/* Google Maps Placeholder */}
              <div className="rounded-2xl overflow-hidden shadow-md mb-8 h-64 bg-cream-dark flex items-center justify-center">
                <div className="text-center text-warm-gray">
                  <span className="text-4xl block mb-2">🗺️</span>
                  <p className="font-medium">Google Maps</p>
                  <p className="text-sm">
                    123 Baker Street, Sweetville, CA 90210
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-brown-dark mb-4 flex items-center gap-2">
                  🕐 Opening Hours
                </h3>
                <div className="space-y-3">
                  {openingHours.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-cream last:border-0"
                    >
                      <span className="text-warm-gray font-medium">
                        {item.day}
                      </span>
                      <span className="text-brown-dark font-semibold">
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
