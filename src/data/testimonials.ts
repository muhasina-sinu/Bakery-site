export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Regular Customer",
    text: "Sweet Crumbs has the most amazing croissants I've ever tasted! The pastry is perfectly flaky and buttery. I visit every Saturday morning without fail.",
    rating: 5,
  },
  {
    id: 2,
    name: "James Rodriguez",
    role: "Food Blogger",
    text: "As a food blogger, I've tried bakeries all over the city. Sweet Crumbs stands out with their attention to detail and use of quality ingredients. A true gem!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Wedding Client",
    text: "They made the most beautiful wedding cake for our special day. Not only was it gorgeous, but every guest commented on how delicious it was. Highly recommend!",
    rating: 5,
  },
];
