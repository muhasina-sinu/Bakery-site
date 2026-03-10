import Image from "next/image";
import { ButtonLink, SectionHeading } from "@/components/ui/Common";
import ProductCard from "@/components/ui/ProductCard";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { featuredProducts } from "@/data/featured";
import { testimonials } from "@/data/testimonials";

export default function Home() {
  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-[85vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1920&h=1080&fit=crop"
            alt="Fresh baked goods from Sweet Crumbs Bakery"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brown-dark/80 to-brown-dark/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-pink/90 text-white rounded-full text-sm font-semibold mb-6">
              🧁 Welcome to Sweet Crumbs
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Freshly Baked{" "}
              <span className="text-pink">Happiness</span> Every Day
            </h1>
            <p className="text-lg text-cream-dark leading-relaxed mb-8 max-w-lg">
              From golden croissants to decadent cakes, every item is crafted
              with love, quality ingredients, and a passion for baking
              perfection.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href="/menu" variant="primary">
                View Our Menu
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline" className="border-white text-white hover:bg-white hover:text-brown-dark">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FEATURED PRODUCTS ========== */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Favorites"
            subtitle="Discover our most loved baked goods, made fresh daily with premium ingredients."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT PREVIEW ========== */}
      <section className="py-16 md:py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-80 md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=800&h=600&fit=crop"
                alt="Inside Sweet Crumbs Bakery"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Text */}
            <div>
              <span className="text-pink-dark font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-brown-dark mt-2 mb-6">
                Baking With Love Since 2015
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Sweet Crumbs Bakery was born from a simple dream — to bring
                the warmth and joy of homemade baking to our community. What
                started as a small kitchen experiment has grown into a beloved
                neighborhood bakery.
              </p>
              <p className="text-warm-gray leading-relaxed mb-8">
                Every morning, our bakers arrive before dawn to prepare fresh
                breads, delicate pastries, and beautiful cakes using
                time-honored recipes and the finest ingredients.
              </p>
              <ButtonLink href="/about" variant="secondary">
                Read Our Story
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-16 md:py-24 bg-pink-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Don't just take our word for it — hear from the people who love our baked goods."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                role={testimonial.role}
                text={testimonial.text}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========== CALL TO ACTION ========== */}
      <section className="py-16 md:py-24 bg-brown-dark relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-brown-light/20 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink/10 rounded-full translate-x-1/3 translate-y-1/3" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-4xl mb-4 block">🎂</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Order Your Favorite Treats Today
          </h2>
          <p className="text-cream-dark text-lg mb-8 max-w-2xl mx-auto">
            Whether it&apos;s a birthday cake, a box of cookies, or your morning
            croissant — we&apos;re here to make your day sweeter.
          </p>
          <ButtonLink href="/contact" variant="primary">
            Contact Us
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
