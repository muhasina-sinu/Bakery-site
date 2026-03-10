export interface FeaturedProduct {
  id: number;
  name: string;
  description: string;
  image: string;
}

export const featuredProducts: FeaturedProduct[] = [
  {
    id: 1,
    name: "Artisan Cake",
    description: "Handcrafted cakes made with the finest ingredients for every celebration.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Butter Croissant",
    description: "Flaky, golden layers of buttery pastry baked fresh every morning.",
    image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Glazed Donut",
    description: "Soft, fluffy donuts with a perfectly sweet glaze that melts in your mouth.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Cupcake",
    description: "Delightful cupcakes topped with swirls of creamy frosting.",
    image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&h=400&fit=crop",
  },
];
