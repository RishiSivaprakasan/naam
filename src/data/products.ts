export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  featured?: boolean;
  price?: string;
  specifications?: string[];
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

export const allProducts: Product[] = [
  {
    id: "1",
    name: "ES83AC Auto Soap Dispenser",
    description: "The ES83AC Auto Soap Dispenser is a cutting-edge hygiene solution designed for touchless operation, ensuring maximum cleanliness and convenience.",
    image: "https://euronics.co.in/wp-content/uploads/2024/04/ES83AC-IMG1-1-jpg.webp",
    category: "Hygiene",
    featured: true,
    price: "Contact for Price",
    specifications: ["Touchless operation", "1000ml capacity", "Battery operated", "Adjustable dosage"],
  },
  {
    id: "2",
    name: "Non-sparking Tools Set",
    description: "Electrical and Non-Sparking Products are specialized tools and equipment designed to operate safely in explosive or hazardous environments.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    category: "Safety Tools",
    featured: true,
    price: "Contact for Price",
    specifications: ["Beryllium copper alloy", "Spark-resistant", "ATEX certified", "Complete set"],
  },
  {
    id: "3",
    name: "FRP Single Side Self Supporting Ladder",
    description: "The FRP Single Side Self Supporting Ladder is lightweight and sturdy, offering stability for safe access in various work environments.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop",
    category: "Ladders",
    featured: true,
    price: "Contact for Price",
    specifications: ["Fiberglass construction", "Non-conductive", "Anti-slip steps", "Multiple heights available"],
  },
  {
    id: "4",
    name: "Metal Detector MD-500",
    description: "The Metal Detector quickly finds metal objects with high precision. It's lightweight and easy to use for security and industrial applications.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "Automation",
    featured: true,
    price: "Contact for Price",
    specifications: ["High sensitivity", "Audio & visual alerts", "Rechargeable battery", "Adjustable sensitivity"],
  },
  {
    id: "5",
    name: "Mobile Bin 120L",
    description: "A versatile and portable storage solution designed for organizing tools, equipment, and accessories in industrial and commercial settings.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop",
    category: "Waste Management",
    featured: true,
    price: "Contact for Price",
    specifications: ["120L capacity", "Heavy-duty wheels", "UV resistant", "Easy to clean"],
  },
  {
    id: "6",
    name: "FCG Flameproof Lights",
    description: "FCG Flameproof Lights are specialized lighting solutions designed to operate safely in hazardous environments with explosive gases.",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop",
    category: "Lighting",
    featured: true,
    price: "Contact for Price",
    specifications: ["Zone 1 & 2 certified", "LED technology", "IP66 rated", "Corrosion resistant"],
  },
  {
    id: "7",
    name: "Anti-Fatigue Mat Premium",
    description: "Premium anti-fatigue mat designed to reduce stress on workers' feet, legs, and back during prolonged standing.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    category: "Mats",
    price: "Contact for Price",
    specifications: ["Ergonomic design", "Oil resistant", "Anti-slip surface", "Multiple sizes"],
  },
  {
    id: "8",
    name: "Fire Extinguisher ABC Type",
    description: "Multi-purpose dry chemical fire extinguisher suitable for Class A, B, and C fires in industrial and commercial settings.",
    image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=400&h=300&fit=crop",
    category: "Fire Safety",
    price: "Contact for Price",
    specifications: ["ABC rated", "ISI marked", "Easy operation", "Wall mount included"],
  },
  {
    id: "9",
    name: "Lockout Tagout Station",
    description: "Complete lockout tagout station with all essential devices for safe equipment isolation during maintenance.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    category: "Lockout Tagout",
    price: "Contact for Price",
    specifications: ["Wall mounted", "Includes padlocks", "Multiple hasps", "Tag holders"],
  },
  {
    id: "10",
    name: "Parking Barrier System",
    description: "Automatic parking barrier system with remote control for secure access management in parking facilities.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    category: "Automation",
    price: "Contact for Price",
    specifications: ["Remote control", "Auto-close feature", "Solar option", "Heavy duty"],
  },
  {
    id: "11",
    name: "Industrial Hand Sanitizer Dispenser",
    description: "Heavy-duty automatic hand sanitizer dispenser for high-traffic industrial and commercial areas.",
    image: "https://euronics.co.in/wp-content/uploads/2024/04/ES83AC-IMG1-1-jpg.webp",
    category: "Hygiene",
    price: "Contact for Price",
    specifications: ["Touchless sensor", "Large capacity", "Drip tray included", "ABS construction"],
  },
  {
    id: "12",
    name: "FRP Extension Ladder",
    description: "Fiberglass reinforced plastic extension ladder for electrical and industrial applications requiring non-conductivity.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop",
    category: "Ladders",
    price: "Contact for Price",
    specifications: ["Non-conductive", "Heavy duty rungs", "Rope & pulley system", "Multiple lengths"],
  },
];

export const featuredProducts = allProducts.filter(p => p.featured);

export const categories: Category[] = [
  {
    id: "mats",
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
  {
    id: "safety-tools",
    name: "Safety Tools",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    description: "Non-sparking and electrical safety tools",
    productCount: 45,
  },
  {
    id: "lighting",
    name: "Lighting",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop",
    description: "Flameproof and industrial lighting solutions",
    productCount: 30,
  },
  {
    id: "waste-management",
    name: "Waste Management",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop",
    description: "Bins and waste disposal solutions",
    productCount: 35,
  },
  {
    id: "traffic-safety",
    name: "Traffic Safety Products",
    image: "https://images.unsplash.com/photo-1566159196927-0c27b8c63e4d?w=400&h=300&fit=crop",
    description: "Speed bumps, mirrors, delineators, and dock bumpers.",
    productCount: allProducts.filter((p) => p.category === "Traffic Safety Products").length,
  },
  {
    id: "first-aid",
    name: "First Aid Center",
    image: "https://images.unsplash.com/photo-1579753736502-0e98031e428c?w=400&h=300&fit=crop",
    description: "Wheelchairs, examination tables, and medical supplies.",
    productCount: allProducts.filter((p) => p.category === "First Aid Center").length,
  },
  {
    id: "eye-wash-shower",
    name: "SS Eye Wash Shower",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
    description: "Emergency eye wash and shower stations.",
    productCount: allProducts.filter((p) => p.category === "SS Eye Wash Shower").length,
  },
  {
    id: "gas-detector",
    name: "Online Gas Detector",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a2aa?w=400&h=300&fit=crop",
    description: "Fixed and portable gas detection systems.",
    productCount: allProducts.filter((p) => p.category === "Online Gas Detector").length,
  },
  {
    id: "industrial-fans",
    name: "Industrial Fan Wireness",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "High-efficiency industrial fans and safety covers.",
    productCount: allProducts.filter((p) => p.category === "Industrial Fan Wireness").length,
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
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Categories", href: "/categories" },
  { name: "Contact", href: "/contact" },
];
