export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
  productCount: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

export const featuredProducts: Product[] = [
  {
    id: "1",
    name: "ES83AC Auto Soap Dispenser",
    description: "The ES83AC Auto Soap Dispenser is a cutting-edge hygiene solution designed for touchless operation, ensuring maximum cleanliness and convenience.",
    image: "https://euronics.co.in/wp-content/uploads/2024/04/ES83AC-IMG1-1-jpg.webp",
    category: "Hygiene",
    featured: true,
  },
  {
    id: "2",
    name: "Non-sparking Tools",
    description: "Electrical and Non-Sparking Products are specialized tools and equipment designed to operate safely in explosive or hazardous environments.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    category: "Safety Tools",
    featured: true,
  },
  {
    id: "3",
    name: "FRP Single Side Self Supporting Ladder",
    description: "The FRP Single Side Self Supporting Ladder is lightweight and sturdy, offering stability for safe access in various work environments.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop",
    category: "Ladders",
    featured: true,
  },
  {
    id: "4",
    name: "Metal Detector",
    description: "The Metal Detector quickly finds metal objects with high precision. It's lightweight and easy to use for security and industrial applications.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "Automation",
    featured: true,
  },
  {
    id: "5",
    name: "Mobile Bin",
    description: "A versatile and portable storage solution designed for organizing tools, equipment, and accessories in industrial and commercial settings.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop",
    category: "Waste Management",
    featured: true,
  },
  {
    id: "6",
    name: "FCG Flameproof Lights",
    description: "FCG Flameproof Lights are specialized lighting solutions designed to operate safely in hazardous environments with explosive gases.",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop",
    category: "Lighting",
    featured: true,
  },
];

export const categories: Category[] = [
  {
    id: "mat",
    name: "Industrial Mats",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "Premium floor mats for industrial safety and comfort",
    productCount: 25,
  },
  {
    id: "hygiene",
    name: "Hygiene Products",
    image: "https://euronics.co.in/wp-content/uploads/2024/04/ES83AC-IMG1-1-jpg.webp",
    description: "Touchless dispensers and sanitization solutions",
    productCount: 40,
  },
  {
    id: "fire-safety",
    name: "Fire Safety",
    image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=400&h=300&fit=crop",
    description: "Complete fire protection equipment and systems",
    productCount: 55,
  },
  {
    id: "lockout-tagout",
    name: "Lockout Tagout",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    description: "Safety systems to prevent accidental machine startup",
    productCount: 30,
  },
  {
    id: "ladders",
    name: "Safety Ladders",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop",
    description: "FRP and aluminum ladders for safe access",
    productCount: 20,
  },
  {
    id: "automation",
    name: "Automation",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    description: "Parking barriers, metal detectors, and more",
    productCount: 35,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "This product has completely transformed how we handle our daily operations. The efficiency gains have been remarkable and the quality is outstanding.",
    author: "Sarah Johnson",
    role: "Operations Manager",
    company: "Industrial Solutions Ltd",
  },
  {
    id: "2",
    quote: "The level of customer support is outstanding. Every interaction has been prompt, helpful, and professional. Highly recommended!",
    author: "Michael Chen",
    role: "Safety Director",
    company: "SafeWork Industries",
  },
  {
    id: "3",
    quote: "I've worked with many similar tools, but this one stands out for its intuitive design and powerful features. Excellent value for money.",
    author: "Priya Sharma",
    role: "Facility Manager",
    company: "Tech Park Solutions",
  },
];

export const stats: Stat[] = [
  {
    id: "products",
    value: 500,
    suffix: "+",
    label: "Products",
    icon: "package",
  },
  {
    id: "experience",
    value: 15,
    suffix: "+",
    label: "Years Experience",
    icon: "award",
  },
  {
    id: "clients",
    value: 1000,
    suffix: "+",
    label: "Happy Clients",
    icon: "users",
  },
  {
    id: "support",
    value: 24,
    suffix: "/7",
    label: "Support Available",
    icon: "headphones",
  },
];

export const heroSlides = [
  {
    id: 1,
    title: "Smart Waste Solutions",
    subtitle: "Designed for durability with high-quality materials and innovative craftsmanship to keep your space clean and organized.",
    cta: "Shop Now",
    image: "hero-waste",
  },
  {
    id: 2,
    title: "NAAM Parking Barrier System",
    subtitle: "Secure and efficient access control with a sleek, durable design, perfect for modern parking solutions.",
    cta: "Learn More",
    image: "hero-barrier",
  },
  {
    id: 3,
    title: "Superior Floor Mats",
    subtitle: "Engineered with premium materials and expert craftsmanship to provide maximum durability, comfort, and style for any space.",
    cta: "Explore",
    image: "hero-mat",
  },
];

export const contactInfo = {
  address: "Chennai, Tamil Nadu, India",
  email: "info@naamhseind.com",
  phone: "+91 98765 43210",
  hours: "Mon - Sat: 9:00 AM - 6:00 PM",
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Categories", href: "#categories" },
  { name: "Contact", href: "#contact" },
];
