"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/Common";
import ProductCard from "@/components/ui/ProductCard";
import { menuItems, categories } from "@/data/menu";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* ========== HERO BANNER ========== */}
      <section className="relative h-64 md:h-80 flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&h=600&fit=crop"
            alt="Assorted bakery items"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-brown-dark/70" />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Our Menu
          </h1>
          <p className="text-cream-dark text-lg">
            Freshly baked, always delicious
          </p>
        </div>
      </section>

      {/* ========== MENU SECTION ========== */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Browse Our Selection"
            subtitle="From artisan cakes to fresh breads, find your perfect treat."
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-brown text-white shadow-md"
                  : "bg-white text-warm-gray hover:bg-cream-dark"
              }`}
            >
              All Items
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-brown text-white shadow-md"
                    : "bg-white text-warm-gray hover:bg-cream-dark"
                }`}
              >
                {category.emoji} {category.name}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredItems.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                description={item.description}
                image={item.image}
                price={item.price}
              />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-warm-gray text-lg">
                No items found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
