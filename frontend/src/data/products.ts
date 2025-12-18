import mainiamage from "@/images/event/mainimage.jpeg"
import event2 from "@/images/event/event2.jpeg"
import event3 from "@/images/event/event3.jpeg"
import event4 from "@/images/event/event4.jpeg"
import event5 from "@/images/event/event5.jpeg"
import blood1 from "@/images/blood/blood1.jpeg"
import blood2 from "@/images/blood/blood2.jpeg"
import blood3 from "@/images/blood/blood3.jpeg"



export type Category = {
  id: string | number;
  name: string;

  description?: string | null;
  image?: string | null;
  imageUrl?: string | null;
  productCount?: number;
};


export type Product = {
  id: number;
  name: string;
  slug: string;

  price?: number | string | null;

  shortDescription?: string | null;
  fullDescription?: string | null;

  imageUrl?: string | null;

  category?: Category | string | null;

  featured?: boolean;
  stock?: number;

  createdAt?: string;
};


export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  date: string;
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

export interface DonationEvent {
  id: string | number;
  description?: string | null;
  image?: string | null;
  imageUrl?: string | null;
  date?: string | null;
  location?: string | null;
  donors?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface Program {
  id: string | number;
  title: string;
  description?: string | null;
  image?: string | null;
  imageUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export type Admin = {
  id: number | string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
};

export interface EventsImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  date: string;
}




export const eventsImages: EventsImage[] = [
  {
    id: 1,
    src: mainiamage,
    alt: "Industrial Safety Equipment",
    title: "Safety First",
    description: "State-of-the-art safety equipment for industrial use",
    date: "March 2024",
  },
  {
    id: 2,
    src: event2,
    alt: "Training Session",
    title: "Professional Training",
    description: "Expert-led training sessions for industrial safety",
    date: "February 2024",
  },
  {
    id: 3,
    src: event3,
    alt: "Product Display",
    title: "Quality Products",
    description: "Premium quality industrial safety products",
    date: "January 2024",
  },
  {
    id: 4,
    src: event4,
    alt: "Team Meeting",
    title: "Collaborative Approach",
    description: "Team discussions for better solutions",
    date: "December 2023",
  },
  {
    id: 5,
    src: event5,
    alt: "Warehouse",
    title: "State-of-art Facility",
    description: "Modern warehouse facility for efficient operations",
    date: "November 2023",
  },
];

export const donationEvents = [
  {
    id: 1,
    date: "March 15, 2024",
    location: "Shanthi Social Services",
    donors: 45,
    image: blood1,
    description: "Annual Blood Donation Camp",
  },
  {
    id: 2,
    date: "December 10, 2023",
    location: "Royal Care Hospital",
    donors: 32,
    image: blood2,
    description: "Emergency Blood Drive",
  },
  {
    id: 3,
    date: "August 20, 2023",
    location: "Marathon",
    donors: 20,
    image: blood3,
    description: "Marathon",
  },
];


export const programs = [
  {
    id: 1,
    title: "Warehouse Inauguration",
    description:
      "Celebrating the opening of our new warehouse—expanding distribution, logistics, and efficiency to better serve our clients.",
    image:
      "https://naamhseind.com/My-Naam-Webiste/static/media/warehouse.2a66d20b078e2a43adc8.jpeg",
  },
  {
    id: 2,
    title: "Ergonomics Program",
    description:
      "A program designed around improving workplace posture, reducing strain, and promoting safer workspaces with tailored assessments.",
    image:
      "https://naamhseind.com/My-Naam-Webiste/static/media/group.59130be5ae2e9de4af0b.jpeg",
  },
  {
    id: 3,
    title: "Ergonomics Training Session",
    description:
      "Hands-on training session providing real-world corrections and practical ergonomics setup at industrial workstations.",
    image:
      "https://naamhseind.com/My-Naam-Webiste/static/media/event11.5c3d1e585e128db24ea0.jpeg",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "This product has completely transformed how we handle our daily operations. The efficiency gains have been remarkable and the quality is outstanding.",
    author: "Sarah Johnson",
    role: "Operations Manager",
    company: "Industrial Solutions Ltd",
  },
  {
    id: "2",
    quote:
      "The level of customer support is outstanding. Every interaction has been prompt, helpful, and professional. Highly recommended!",
    author: "Michael Chen",
    role: "Safety Director",
    company: "SafeWork Industries",
  },
  {
    id: "3",
    quote:
      "I've worked with many similar tools, but this one stands out for its intuitive design and powerful features. Excellent value for money.",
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
    subtitle:
      "Designed for durability with high-quality materials and innovative craftsmanship to keep your space clean and organized.",
    cta: "Shop Now",
    image: "hero-waste",
  },
  {
    id: 2,
    title: "NAAM Parking Barrier System",
    subtitle:
      "Secure and efficient access control with a sleek, durable design, perfect for modern parking solutions.",
    cta: "Learn More",
    image: "hero-barrier",
  },
  {
    id: 3,
    title: "Superior Floor Mats",
    subtitle:
      "Engineered with premium materials and expert craftsmanship to provide maximum durability, comfort, and style for any space.",
    cta: "Explore",
    image: "hero-mat",
  },
];



export const contactInfo = {
  address:
    "2/268 A, Annai Vellankanni Nagar, 3rd Street East, Saravanampatty Post, Vilankurichi Road, Coimbatore - 641 035.",
  emails: [
    "naamuser21@gmail.com",
    "naamuser21@naamhseind.com",
    "sales@naamhseind.com",
  ],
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
