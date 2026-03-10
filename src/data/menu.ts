export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  category: "cakes" | "pastries" | "breads" | "cookies";
}

export const menuItems: MenuItem[] = [
  // Cakes
  {
    id: 1,
    name: "Classic Chocolate Cake",
    description: "Rich, moist chocolate cake with velvety ganache frosting.",
    price: "₹2,650",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=400&fit=crop",
    category: "cakes",
  },
  {
    id: 2,
    name: "Strawberry Shortcake",
    description: "Light sponge cake layered with fresh strawberries and cream.",
    price: "₹2,300",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=400&fit=crop",
    category: "cakes",
  },
  {
    id: 3,
    name: "Red Velvet Cake",
    description: "Southern-style red velvet with cream cheese frosting.",
    price: "₹2,900",
    image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=600&h=400&fit=crop",
    category: "cakes",
  },
  {
    id: 4,
    name: "Carrot Cake",
    description: "Spiced carrot cake with walnuts and cream cheese icing.",
    price: "₹2,500",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=400&fit=crop",
    category: "cakes",
  },

  // Pastries
  {
    id: 5,
    name: "Butter Croissant",
    description: "Flaky, golden croissant made with real French butter.",
    price: "₹375",
    image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=600&h=400&fit=crop",
    category: "pastries",
  },
  {
    id: 6,
    name: "Chocolate Eclair",
    description: "Choux pastry filled with vanilla cream and chocolate glaze.",
    price: "₹420",
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=600&h=400&fit=crop",
    category: "pastries",
  },
  {
    id: 7,
    name: "Danish Pastry",
    description: "Sweet pastry with custard filling and fruit topping.",
    price: "₹330",
    image: "https://images.unsplash.com/photo-1509365390695-33aee754301f?w=600&h=400&fit=crop",
    category: "pastries",
  },
  {
    id: 8,
    name: "Apple Turnover",
    description: "Crispy puff pastry filled with cinnamon-spiced apples.",
    price: "₹375",
    image: "https://images.unsplash.com/photo-1583338917451-face2751d8d5?w=600&h=400&fit=crop",
    category: "pastries",
  },

  // Breads
  {
    id: 9,
    name: "Sourdough Loaf",
    description: "Artisan sourdough with a crispy crust and tangy flavor.",
    price: "₹660",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&h=400&fit=crop",
    category: "breads",
  },
  {
    id: 10,
    name: "Baguette",
    description: "Traditional French baguette with a golden, crispy exterior.",
    price: "₹420",
    image: "https://images.unsplash.com/photo-1568471173242-461f0a730452?w=600&h=400&fit=crop",
    category: "breads",
  },
  {
    id: 11,
    name: "Cinnamon Raisin Bread",
    description: "Soft bread swirled with cinnamon and plump raisins.",
    price: "₹580",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop",
    category: "breads",
  },
  {
    id: 12,
    name: "Multigrain Bread",
    description: "Hearty bread made with a blend of wholesome grains and seeds.",
    price: "₹620",
    image: "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=600&h=400&fit=crop",
    category: "breads",
  },

  // Cookies
  {
    id: 13,
    name: "Chocolate Chip Cookie",
    description: "Classic cookie loaded with gooey chocolate chips.",
    price: "₹200",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=400&fit=crop",
    category: "cookies",
  },
  {
    id: 14,
    name: "Oatmeal Raisin Cookie",
    description: "Chewy oatmeal cookie with raisins and a hint of cinnamon.",
    price: "₹200",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=600&h=400&fit=crop",
    category: "cookies",
  },
  {
    id: 15,
    name: "Macaron Assortment",
    description: "Delicate French macarons in assorted flavors and colors.",
    price: "₹1,000",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&h=400&fit=crop",
    category: "cookies",
  },
  {
    id: 16,
    name: "Sugar Cookie",
    description: "Buttery sugar cookies with royal icing decoration.",
    price: "₹170",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=400&fit=crop",
    category: "cookies",
  },
];

export const categories = [
  { id: "cakes", name: "Cakes", emoji: "🎂" },
  { id: "pastries", name: "Pastries", emoji: "🥐" },
  { id: "breads", name: "Breads", emoji: "🍞" },
  { id: "cookies", name: "Cookies", emoji: "🍪" },
] as const;
