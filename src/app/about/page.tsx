import Image from "next/image";
import type { Metadata } from "next";
import { SectionHeading, ButtonLink } from "@/components/ui/Common";

export const metadata: Metadata = {
  title: "About Us | Sweet Crumbs Bakery",
  description:
    "Learn about the story behind Sweet Crumbs Bakery — our passion, our mission, and the love we put into every baked good.",
};

const values = [
  {
    emoji: "🌾",
    title: "Quality Ingredients",
    description:
      "We source the finest local and organic ingredients to ensure every bite is exceptional.",
  },
  {
    emoji: "❤️",
    title: "Baked with Love",
    description:
      "Every item is handcrafted with care by our skilled bakers who are passionate about their craft.",
  },
  {
    emoji: "🌍",
    title: "Community First",
    description:
      "We believe in giving back. A portion of our proceeds supports local charities and food banks.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ========== HERO BANNER ========== */}
      <section className="relative h-64 md:h-80 flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=1920&h=600&fit=crop"
            alt="Sweet Crumbs Bakery interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-brown-dark/70" />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            About Us
          </h1>
          <p className="text-cream-dark text-lg">Our Story & Mission</p>
        </div>
      </section>

      {/* ========== OUR STORY ========== */}
      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&h=600&fit=crop"
                alt="Baker preparing fresh bread"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Story */}
            <div>
              <span className="text-pink-dark font-semibold text-sm uppercase tracking-wider">
                Est. 2015
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown-dark mt-2 mb-6">
                From a Small Kitchen to Your Favorite Bakery
              </h2>
              <div className="space-y-4 text-warm-gray leading-relaxed">
                <p>
                  Sweet Crumbs Bakery started in 2015 when founder Maria
                  Gonzalez turned her lifelong passion for baking into a dream
                  come true. What began as a small home kitchen operation —
                  selling bread and pastries at the local farmer&apos;s market —
                  quickly grew as word spread about her incredible recipes.
                </p>
                <p>
                  Today, Sweet Crumbs is a beloved neighborhood bakery serving
                  fresh cakes, pastries, breads, and cookies every day. We
                  still use the same family recipes that Maria learned from
                  her grandmother, combined with modern techniques and the
                  finest ingredients we can find.
                </p>
                <p>
                  Our team of talented bakers arrives before dawn each
                  morning to ensure that everything on our shelves is fresh,
                  warm, and made with love. We believe that great baking is
                  about more than just taste — it&apos;s about creating moments
                  of joy and bringing people together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== MISSION & VALUES ========== */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Mission & Values"
            subtitle="We're driven by a simple mission: to bake happiness into every single item that leaves our kitchen."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-4xl mb-4 block">{value.emoji}</span>
                <h3 className="text-xl font-semibold text-brown-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-warm-gray leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-16 md:py-20 bg-pink-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-brown-dark mb-4">
            Come Visit Us!
          </h2>
          <p className="text-warm-gray text-lg mb-8 max-w-2xl mx-auto">
            We&apos;d love to welcome you to our bakery. Stop by for a warm
            croissant, a slice of cake, or just a friendly chat.
          </p>
          <ButtonLink href="/contact" variant="secondary">
            Get In Touch
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
