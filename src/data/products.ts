import mainiamage from "@/images/event/mainimage.jpeg";
import event2 from "@/images/event/event2.jpeg";
import event3 from "@/images/event/event3.jpeg";
import event4 from "@/images/event/event4.jpeg";
import event5 from "@/images/event/event5.jpeg";
import blood1 from "@/images/blood/blood1.jpeg";
import blood2 from "@/images/blood/blood2.jpeg";
import blood3 from "@/images/blood/blood3.jpeg";

import mat1 from "@/images/products/mat/mat1.jpg";
import mat2 from "@/images/products/mat/mat2.jfif";
import mat3 from "@/images/products/mat/mat3.jpg";
import mat4 from "@/images/products/mat/mat4.jpg";
import mat5 from "@/images/products/mat/mat5.webp";
import mat6 from "@/images/products/mat/mat6.jpg";

import hyg1 from "@/images/products/hyg/hyg1.webp";
import hyg2 from "@/images/products/hyg/hyg2.jpg";
import hyg3 from "@/images/products/hyg/hyg3.webp";
import hyg4 from "@/images/products/hyg/hyg4.webp";

import safety1 from "@/images/products/safety/safety1.png";
import safety2 from "@/images/products/safety/safety2.jpg";
import safety3 from "@/images/products/safety/safety3.jpg";

import lock1 from "@/images/products/lock/lock1.webp";
import lock2 from "@/images/products/lock/lock2.webp";

import mobileBin from "@/images/products/dust/dust1.webp";
import dust2 from "@/images/products/dust/dust2.png";
import dust3 from "@/images/products/dust/dust3.jpg";

import auto1 from "@/images/products/auto/auto1.jpg";
import auto2 from "@/images/products/auto/auto2.avif";
import auto3 from "@/images/products/auto/auto3.jpg";

import lad1 from "@/images/products/lad/lad1.jpg";
import lad2 from "@/images/products/lad/lad2.png";

import aid1 from "@/images/products/aid/aid1.png";
import aid2 from "@/images/products/aid/aid2.png";
import aid3 from "@/images/products/aid/aid3.jfif";

import light1 from "@/images/products/light/light1.jpg";
import light2 from "@/images/products/light/light2.jfif";

import tool1 from "@/images/products/tool/tool1.avif";
import tool2 from "@/images/products/tool/tool2.jpg";

import ss1 from "@/images/products/ss/ss1.jpg";
import ss2 from "@/images/products/ss/ss2.jpg";
import ss3 from "@/images/products/ss/ss3.jpg";
import ss4 from "@/images/products/ss/ss4.jpg";

import eye1 from "@/images/products/eye/eye1.webp";
import eye2 from "@/images/products/eye/eye2.jfif";
import eye3 from "@/images/products/eye/eye3.jfif";
import eye4 from "@/images/products/eye/eye4.jfif";

import gas1 from "@/images/products/gas/gas1.webp";
import PG100S from "@/images/products/gas/gas2.avif";

import fan1 from "@/images/products/fan/indusfan.jpeg";
import fan4 from "@/images/products/fan/fan4.jpg";

import rubberbump from "@/images/products/traffic/rubberbump.jfif";
import mirror from "@/images/products/traffic/mirror.webp";
import cable from "@/images/products/traffic/cable.webp";
import wall from "@/images/products/traffic/wall.jfif";
import flapdel from "@/images/products/traffic/flapdel.jfif";
import vest from "@/images/products/traffic/vest.webp";
import bumpers from "@/images/products/traffic/bumpers.webp";
import dtype from "@/images/products/traffic/dtype.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  featured?: boolean;
  price?: number;
  specifications?: string[];
  rating?: number;
  features?: string[];
  fullDescription?: string;
  additionalDetails?: string[];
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

const productsData: Product[] = [
  {
    id: "1",
    name: "NAAM-DL-Ramp MAT",
    price: 1499.99,
    description:
      "Ramp Mats are Anti-slip rubber mats with a raised circular surface.",
    image: mat1,
    category: "Industrial Mats",
    rating: 4.6,
    features: ["DRH 110 J", "90 x 150 cm", "16 mm"],
    fullDescription: `
        The NAAM-DL-Ramp MAT is a durable and anti-slip mat designed for enhanced safety and stability. Its raised circular surface provides excellent traction, reducing the risk of slips and falls in both residential and commercial settings.
        
        Key Specifications:
        - Dimensions: 90 x 150 cm
        - Thickness: 16 mm
        - Surface: Raised circular anti-slip design
        - Material: Heavy-duty rubber
      `,
    additionalDetails: [
      "Material: Heavy-Duty Rubber",
      "Dimensions: 90 x 150 cm",
      "Thickness: 16 mm",
      "Surface: Raised circular anti-slip design",
      "Warranty: 1 Year Limited",
    ],
    featured: true,
  },
  {
    id: "2",
    name: "NAAM-DL-Scraper Mat",
    price: 1499.99,
    description:
      "Scraper Entrance Mats are designed to stop mud and larger particles of dirt from being tracked inside.",
    image: mat2,
    category: "Industrial Mats",
    rating: 4.6,
    features: ["DRS 684 J", "87 x 154 cm", "9 mm"],
    fullDescription: `
        The NAAM-DL-Scraper Mat effectively traps dirt, mud, and debris, ensuring clean and tidy interiors. Its rugged construction makes it ideal for entryways, high-traffic areas, and outdoor entrances.
        
        Key Specifications:
        - Dimensions: 87 x 154 cm
        - Thickness: 9 mm
        - Function: Dirt-scraping surface
        - Material: Durable rubber
      `,
    additionalDetails: [
      "Material: Heavy-Duty Rubber",
      "Dimensions: 87 x 154 cm",
      "Thickness: 9 mm",
      "Surface: Scraper design for dirt and debris removal",
      "Warranty: 1 Year Limited",
    ],
    featured: true,
  },
  {
    id: "3",
    name: "NAAM-DL-Ridge Scraper Mat",
    price: 1499.99,
    description:
      "Scraper Entrance Mats are designed to stop mud and larger particles of dirt from being tracked inside. Easy to clean with a hose or brush.",
    image: mat3,
    category: "Industrial Mats",
    rating: 4.6,
    features: ["DRS 631 C", "90 x 150 cm", "8 mm"],
    fullDescription: `
        The NAAM-DL-Ridge Scraper Mat features a ridge-like design to trap and remove mud, dirt, and debris from footwear. It is easy to clean and maintain, making it ideal for commercial and residential entryways.
        
        Key Specifications:
        - Dimensions: 90 x 150 cm
        - Thickness: 8 mm
        - Function: Ridge scraper design for enhanced dirt removal
        - Material: Sturdy rubber construction
      `,
    additionalDetails: [
      "Material: Heavy-Duty Rubber",
      "Dimensions: 90 x 150 cm",
      "Thickness: 8 mm",
      "Design: Ridge scraper design for dirt and debris removal",
      "Warranty: 1 Year Limited",
    ],
    featured: true,
  },
  {
    id: "4",
    name: "NAAM-DL-Tiny Octagon Mat",
    price: 1499.99,
    description:
      "Excellent scraper qualities coupled with superior anti-slip properties, suitable for high foot traffic areas and wet surfaces.",
    image: mat4,
    category: "Industrial Mats",
    rating: 4.6,
    features: ["DRH 124 B", "100 x 150 cm", "13 mm"],
    fullDescription: `
        The NAAM-DL-Tiny Octagon Mat offers superior anti-slip properties and efficient scraping action. Its octagonal pattern and rugged design make it a perfect choice for high-traffic and wet areas.
        
        Key Specifications:
        - Dimensions: 100 x 150 cm
        - Thickness: 13 mm
        - Function: Anti-slip and scraper design
        - Material: High-quality rubber
      `,
    additionalDetails: [
      "Material: Heavy-Duty Rubber",
      "Dimensions: 100 x 150 cm",
      "Thickness: 13 mm",
      "Pattern: Octagonal anti-slip design",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "5",
    name: "NAAM-DL-Waves Mat",
    price: 1499.99,
    description:
      "The Rubber Waves Mat is ideal for workstations, kitchens, and areas prone to oil and debris. It features slots for debris to fall through, ensuring a clean workspace.",
    image: mat5,
    category: "Industrial Mats",
    rating: 4.6,
    features: ["DRH 123", "90 x 150 cm", "12 mm"],
    fullDescription: `
        The NAAM-DL-Waves Mat is a heavy-duty industrial mat with a wave design to trap debris and enhance comfort. Its slip-resistant surface is ideal for factory floors, kitchens, and oily workspaces.
        
        Key Specifications:
        - Dimensions: 90 x 150 cm
        - Thickness: 12 mm
        - Design: Wave pattern with slots for debris
        - Material: Tough rubber construction
      `,
    additionalDetails: [
      "Material: Heavy-Duty Rubber",
      "Dimensions: 90 x 150 cm",
      "Thickness: 12 mm",
      "Design: Wave pattern for enhanced debris management",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "6",
    name: "NAAM-DL-Bubble Roll Mat",
    price: 1499.99,
    description:
      "Bubble Roll Mats are comfortable anti-fatigue mats with a cushioned surface, ideal for reducing strain during long standing hours.",
    image: mat6,
    category: "Industrial Mats",
    rating: 4.6,
    features: ["DRH 785 G", "90 x 120 cm", "12 mm"],
    fullDescription: `
        The NAAM-DL-Bubble Roll Mat is designed for maximum comfort and support, especially for areas where prolonged standing is required. Its cushioned bubble surface relieves strain on feet, legs, and back, making it perfect for workplaces, kitchens, and industrial settings.
        
        Key Specifications:
        - Dimensions: 90 x 120 cm
        - Thickness: 12 mm
        - Function: Anti-fatigue and cushioned support
        - Material: Heavy-duty rubber with a bubble surface
      `,
    additionalDetails: [
      "Material: Heavy-Duty Rubber",
      "Dimensions: 90 x 120 cm",
      "Thickness: 12 mm",
      "Surface: Cushioned bubble design for anti-fatigue support",
      "Warranty: 1 Year Limited",
    ],
    featured: true,
  },
  {
    id: "7",
    name: "ES83AC Auto Soap Dispenser",
    price: 1999.99,
    description:
      "The ES83AC Auto Soap Dispenser ensures touch-free, hygienic soap dispensing with a sleek, modern design.",
    image: hyg1,
    category: "Hygiene Products",
    rating: 4.7,
    features: ["Touch-free use", "Modern look", "Easy to refill", "Battery powered"],
    fullDescription: `
        The ES83AC Auto Soap Dispenser is a cutting-edge hygiene solution designed for modern homes and businesses. 
        Its advanced touch-free mechanism ensures maximum cleanliness and minimal cross-contamination. 
        The sleek, contemporary design complements any bathroom or kitchen décor.

        Key Specifications:
        - Sensor-activated dispensing
        - Compact and elegant design
        - Runs on standard batteries
        - Adjustable soap volume control
        - Easy to clean and maintain
      `,
    additionalDetails: [
      "Battery Type: 4x AA Batteries (Not Included)",
      "Dispensing Mechanism: Infrared Sensor",
      "Material: High-Quality ABS Plastic",
      "Color Options: Silver/White",
      "Warranty: 1 Year Limited",
    ],
    featured: true,
  },
  {
    id: "8",
    name: "ESM3 Shoe Shining Machiner",
    price: 1999.99,
    description:
      "The ESM3 provides a quick, automatic shine with soft brushes. Its compact design makes it easy to use anywhere.",
    image: hyg2,
    category: "Hygiene Products",
    rating: 4.7,
    features: ["Automatic shine", "Soft brushes", "Compact design", "Easy to use"],
    fullDescription: `
          The ESM3 Shoe Shining Machiner is a revolutionary device designed to provide professional-level shoe polishing with minimal effort. 
          Perfect for home, office, or professional settings, this compact machine transforms shoe maintenance into a quick and effortless task.
      
          Key Specifications:
          - Advanced automatic polishing mechanism
          - Multiple brush types for different shoe materials
          - Compact and portable design
          - User-friendly interface
          - Suitable for various shoe types and sizes
        `,
    additionalDetails: [
      "Power Supply: 220V AC / 50Hz",
      "Brush Material: High-Quality Soft Synthetic Fibers",
      "Dimensions: 30cm x 20cm x 15cm",
      "Weight: 3.5 kg",
      "Color Options: Silver/Black",
      "Warranty: 2 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "9",
    name: "Insect Killer With Glue Boards",
    price: 399.99,
    description:
      "Manufacturer of a wide range of products which include insect killer with glue board, glue pad fly catcher machine, glue board fly catcher machine-linnea fl warrior 30, linnea glue board fly catcher machine, glue board fly catcher machine - linnea fl warrior 45 and linnea glue board fly trap machine.",
    image: hyg3,
    category: "Hygiene Products",
    rating: 4.9,
    features: [
      "Traps insects fast",
      "Safe and chemical-free",
      "Easy to replace boards",
      "Works quietly",
    ],
    fullDescription: `
          The Insect Killer With Glue Boards is an innovative, non-toxic solution for effective pest control. 
          Designed for residential and commercial spaces, this device provides a clean and efficient method of capturing flying and crawling insects.
      
          Key Specifications:
          - Advanced glue board technology
          - No harmful chemicals or sprays
          - Silent operation
          - Easy maintenance and board replacement
          - Suitable for multiple indoor environments
        `,
    additionalDetails: [
      "Board Material: High-Adhesive Non-Toxic Glue",
      "Coverage Area: Up to 500 sq. ft.",
      "Dimensions: 40cm x 25cm x 10cm",
      "Glue Board Replacement: Monthly or as needed",
      "Mounting Options: Wall-mounted or Freestanding",
      "Warranty: 1 Year Limited",
    ],
    featured: true,
  },
  {
    id: "10",
    name: "Portable Foam Equipments",
    price: 1199.99,
    description:
      "Portable Foam Equipment offers quick fire control with lightweight, easy-to-deploy design.",
    image: safety1,
    category: "Fire Safety",
    rating: 4.8,
    features: ["Lightweight design", "Fast foam output", "Easy to carry", "For fire control"],
    fullDescription: `
          The Portable Foam Equipment represents cutting-edge firefighting technology, designed for rapid and efficient fire suppression in various environments. 
          This advanced system provides a lightweight, portable solution for emergency fire control, making it an essential tool for safety professionals, industrial settings, and emergency response teams.
      
          Key Specifications:
          - Rapid foam generation technology
          - Compact and ergonomic design
          - Suitable for multiple fire classes
          - Quick deployment mechanism
          - Environmentally friendly foam composition
          - Ideal for small to medium-scale fire incidents
        `,
    additionalDetails: [
      "Foam Capacity: 6 Liters",
      "Operational Temperature Range: -10°C to 50°C",
      "Foam Expansion Ratio: 8:1",
      "Material: High-Strength Composite",
      "Total Weight: 8.5 kg (when fully loaded)",
      "Pressure Rating: 12 Bar Maximum",
      "Discharge Time: 45-60 Seconds",
      "Certification: ISO 9001:2015, Fire Safety Standards Compliant",
      "Warranty: 3 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "11",
    name: "Branchpipes",
    price: 1199.99,
    description:
      "Branchpipes provide precise control and direction of water or foam flow for effective firefighting.",
    image: safety2,
    category: "Fire Safety",
    rating: 4.8,
    features: ["Controls water flow", "Strong material", "Easy to hold", "Fits many hoses"],
    fullDescription: `
          The Branchpipes are precision-engineered firefighting tools designed to provide exceptional water and foam flow control. 
          Constructed with high-grade materials, these pipes offer firefighters unparalleled accuracy, durability, and versatility in critical fire suppression scenarios.
      
          Key Specifications:
          - Precise flow rate management
          - Robust and corrosion-resistant construction
          - Multiple nozzle settings
          - Ergonomic grip design
          - Compatible with standard firefighting hoses
          - Suitable for various firefighting applications
        `,
    additionalDetails: [
      "Material: Marine-Grade Stainless Steel",
      "Length Options: 500mm, 750mm, 1000mm",
      "Nozzle Diameter: 19mm, 25mm, 38mm variants",
      "Flow Rate: 200-600 Liters per Minute",
      "Working Pressure: 16 Bar Maximum",
      "Weight: 2.5-3.8 kg (depending on length)",
      "Coating: Corrosion-Resistant Electrostatic Powder Coating",
      "Connection Type: Standard Instantaneous Coupling",
      "Certification: ISI Mark, ISO 9001:2015",
      "Warranty: 5 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "12",
    name: "Mobile Bin",
    price: 129.99,
    description:
      "A versatile and portable storage solution designed for organizing tools, equipment, and accessories in industrial and commercial settings. Ideal for easy transport and accessibility.",
    image: mobileBin,
    category: "Waste Management",
    rating: 4.7,
    features: [
      "Capacity options: 650 ltr and 1100 ltr",
      "Top Dimensions (LxB): 1070x810 mm and 1350x950 mm",
      "Bin Height: 750 mm and 950 mm",
      "Bottom Dimensions (LxB): 1050x780 mm and 1320x870 mm",
      "Made with non-fading color",
      "Option to put customized stickers",
      "Sturdy caster wheels to withstand uneven surfaces",
      "Strong lid to withstand water and wind pressure",
    ],
    fullDescription: `
    The Mobile Bin is a practical storage solution for professionals and industries requiring portable and organized storage. Built with high-quality, durable materials, it provides ample space for tools, equipment, and accessories while ensuring easy access and secure transport.

    Key Specifications:
    - Material: High-strength plastic or metal for durability
    - Mobility: Equipped with smooth-rolling wheels for effortless transport
    - Storage: Features multiple compartments for organization
    - Security: Lockable lid for added protection of contents
    - Ergonomics: Comfortable handles for easy handling and maneuverability
  `,
    additionalDetails: [
      "Material: Durable plastic or metal construction",
      "Wheels: Smooth-rolling and sturdy wheels for mobility",
      "Locking Mechanism: Secure lockable lid to protect contents",
      "Portability: Lightweight design for easy transport",
      "Warranty: 1 Year Limited Warranty",
    ],
  },
  {
    id: "13",
    name: "Metal Detector",
    price: 1499.99,
    description:
      "The Metal Detector quickly finds metal objects with high precision. It's lightweight and easy to use for various applications.",
    image: auto1,
    category: "Automation",
    rating: 4.6,
    features: [
      "High accuracy",
      "Lightweight design",
      "Easy to use",
      "Adjustable sensitivity",
    ],
    fullDescription: `
          Our advanced Metal Detector represents cutting-edge detection technology, designed for professional and recreational use across multiple environments. 
          Whether you're a security professional, archaeologist, treasure hunter, or industrial inspector, this device offers unparalleled metal detection capabilities.
      
          Key Specifications:
          - Precision electronic scanning
          - Multiple detection modes
          - Ergonomic and lightweight design
          - Digital display with real-time feedback
          - Versatile application range
          - Battery-efficient operation
        `,
    additionalDetails: [
      "Detection Depth: Up to 30 cm for large objects",
      "Frequency: 7.2 kHz",
      "Search Coil Diameter: 25 cm",
      "Battery Type: Rechargeable Li-Ion",
      "Battery Life: 12-15 hours continuous use",
      "Weight: 1.2 kg",
      "Material: Aerospace-Grade Aluminum",
      "Waterproof Rating: IPX4 (Splash Resistant)",
      "Sensitivity Levels: 8 Adjustable Levels",
      "Includes: Carrying Case, Headphones, Charging Cable",
      "Warranty: 1 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "14",
    name: "FRP-Trio",
    price: 1499.99,
    description:
      "The FRP-Trio is a durable and lightweight solution designed for various industrial applications. It offers excellent resistance and performance in challenging environments.",
    image: hyg4,
    category: "Hygiene Products",
    rating: 4.6,
    features: [
      "Durable construction",
      "Lightweight design",
      "Corrosion-resistant",
      "High-performance",
    ],
    fullDescription: `
          The FRP-Trio represents an advanced Fiberglass Reinforced Plastic (FRP) solution, engineered to deliver exceptional performance in demanding industrial environments. 
          Combining lightweight construction with remarkable durability, this product offers unparalleled versatility and long-term reliability.
      
          Key Specifications:
          - Advanced composite material technology
          - Superior strength-to-weight ratio
          - Exceptional chemical resistance
          - Minimal maintenance requirements
          - Adaptable to diverse industrial applications
          - Long operational lifespan
        `,
    additionalDetails: [
      "Material Composition: Fiberglass Reinforced Plastic",
      "Tensile Strength: 250-300 MPa",
      "Temperature Tolerance: -40°C to 120°C",
      "Chemical Resistance: Excellent against acids, alkalis",
      "Surface Finish: Smooth, non-porous gel coat",
      "Fire Rating: Class A (per ASTM E84)",
      "Thermal Conductivity: Low thermal transmission",
      "Weight: Approximately 15-20 kg",
      "Color Options: Custom colors available",
      "Application Sectors: Chemical, Food Processing, Marine",
      "Certification: ISO 9001:2015, Industrial Standards Compliant",
      "Warranty: 10 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "15",
    name: "FRP Single Side Self Supporting Ladder",
    price: 1499.99,
    description:
      "The FRP Single Side Self Supporting Ladder is lightweight and sturdy, offering stability for safe and easy access. Its non-conductive material makes it ideal for electrical work.",
    image: lad1,
    category: "Safety Ladders",
    rating: 4.6,
    features: [
      "Lightweight design",
      "Self-supporting structure",
      "Non-conductive material",
      "Durable and stable",
    ],
    fullDescription: `
          The FRP Single Side Self Supporting Ladder is an advanced access solution engineered for maximum safety and performance. 
          Constructed from high-quality Fiberglass Reinforced Plastic (FRP), this ladder offers unparalleled durability, electrical insulation, and versatility for professional and personal use.
      
          Key Specifications:
          - Advanced non-conductive FRP construction
          - Innovative self-supporting design
          - Enhanced stability and safety features
          - Lightweight yet robust structure
          - Ideal for electrical and industrial applications
          - Corrosion and weather-resistant
        `,
    additionalDetails: [
      "Material: 100% Fiberglass Reinforced Plastic",
      "Step Configuration: 2-6 Step Options Available",
      "Maximum Load Capacity: 150 kg",
      "Electrical Insulation: Up to 35kV",
      "Height Range: 0.6m - 1.8m (depending on step count)",
      "Step Width: 30 cm",
      "Surface Finish: Non-slip textured steps",
      "Weight: 4.5-12 kg (depending on size)",
      "Color: Safety Yellow with Black Markings",
      "Temperature Tolerance: -40°C to 120°C",
      "Certification: IS 4443, OSHA Safety Standards",
      "Warranty: 5 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "16",
    name: "FRP (Fiberglass) Wall Support Extension Ladder",
    price: 1499.99,
    description:
      "The FRP Wall Support Extension Ladder offers enhanced safety and stability with a fiberglass frame, ideal for reaching high places with ease and support.",
    image: lad2,
    category: "Safety Ladders",
    rating: 4.6,
    features: [
      "Fiberglass construction",
      "Wall support for stability",
      "Lightweight and durable",
      "Ideal for high-reach tasks",
    ],
    fullDescription: `
          The FRP Wall Support Extension Ladder is a premium access solution designed for professional contractors, maintenance teams, and industrial applications. 
          Featuring a sophisticated wall support system and J-hook design, this ladder provides exceptional stability, safety, and reach for complex elevation tasks.
      
          Key Specifications:
          - Advanced fiberglass reinforced construction
          - Integrated wall support mechanism
          - J-hook and handrail safety features
          - Smooth extension and locking system
          - Multiple length configurations
          - Superior weight-to-strength ratio
        `,
    additionalDetails: [
      "Material: High-Grade Fiberglass Reinforced Plastic",
      "Extension Length: 3m - 10m",
      "Maximum Load Capacity: 175 kg",
      "Number of Sections: 2-3 Sections",
      "Wall Hook Type: Adjustable J-Hook Design",
      "Step Width: 35 cm",
      "Electrical Insulation: Up to 45kV",
      "Weight: 15-25 kg (depending on length)",
      "Handrail: Integrated Safety Handrail",
      "Color: Safety Yellow with Black Markings",
      "Temperature Resistance: -30°C to 130°C",
      "Certification: EN 131, OSHA Safety Standards",
      "Warranty: 7 Years Limited Manufacturer Warranty",
    ],
  },
  {
    id: "17",
    name: "FIRESSENSE – Direct Low Pressure System",
    price: 1499.99,
    description:
      "FIRESSENSE is a low-pressure system for fast and efficient fire control with less water.",
    image: safety3,
    category: "Fire Safety",
    rating: 4.6,
    features: ["Low pressure", "Fast fire control", "Less water use", "Quick response"],
    fullDescription: `
          The FIRESSENSE Direct Low Pressure System represents next-generation firefighting technology, engineered to provide rapid, efficient, and environmentally conscious fire suppression. 
          This innovative system delivers superior fire control with minimal water usage, making it an ideal solution for various fire risk environments.
      
          Key Specifications:
          - Advanced low-pressure fire suppression technology
          - Minimal water consumption
          - Rapid response and deployment
          - Versatile application across different fire classes
          - Environmentally friendly design
          - Compact and portable configuration
        `,
    additionalDetails: [
      "Operational Pressure: 4-6 Bar",
      "Water Consumption: 60% Less than Traditional Systems",
      "Foam Concentrate Compatibility: Class A and B Foams",
      "Discharge Rate: 200-400 Liters per Minute",
      "Tank Capacity: 100-250 Liters",
      "Operational Temperature: -10°C to 50°C",
      "Pump Type: High-Efficiency Centrifugal",
      "Mobility: Trailer-Mounted and Skid-Mounted Options",
      "Control System: Digital Pressure and Flow Monitoring",
      "Response Time: Under 30 Seconds",
      "Certification: NFPA, ISO 9001:2015",
      "Warranty: 3 Years Comprehensive Manufacturer Warranty",
    ],
  },
  {
    id: "18",
    name: "Lockout Tagout",
    price: 1499.99,
    description:
      "Lockout Tagout is a safety system designed to prevent accidental machine startup during maintenance or servicing.",
    image: lock1,
    category: "Lockout Tagout",
    rating: 4.6,
    features: [
      "Prevents accidental machine startup",
      "Ensures worker safety",
      "Compliance with safety standards",
      "Easy to apply and remove",
    ],
    fullDescription: `
          The Lockout Tagout system is a crucial safety measure that prevents accidental machine startup during maintenance or servicing. This system ensures the protection of workers by securely isolating energy sources and providing a visual warning.
      
          Key Specifications:
          - Function: Prevents accidental machine startup
          - Safety: Ensures worker protection during maintenance
          - Compliance: Meets industry safety standards
          - Usability: Easy to apply and remove
        `,
    additionalDetails: [
      "Function: Prevents accidental machine startup",
      "Safety: Ensures worker protection during maintenance",
      "Compliance: Adheres to industry safety standards",
      "Usage: Easy to apply and remove",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "19",
    name: "LOTO Kit",
    price: 1499.99,
    description:
      "LOTO Kit is a comprehensive set of tools and devices used to implement effective lockout tagout procedures for workplace safety.",
    image: lock2,
    category: "Lockout Tagout",
    rating: 4.6,
    features: [
      "Comprehensive lockout tools and devices",
      "Ensures safe maintenance and servicing",
      "Portable and easy to carry",
      "Supports compliance with safety regulations",
    ],
    fullDescription: `
          The LOTO Kit is a complete set of lockout tools and devices that enables the safe isolation of energy sources during maintenance and servicing. This comprehensive kit ensures worker safety and supports compliance with safety regulations.
      
          Key Specifications:
          - Components: Comprehensive set of lockout tools and devices
          - Function: Ensures safe maintenance and servicing
          - Portability: Portable and easy to carry
          - Compliance: Supports compliance with safety regulations
        `,
    additionalDetails: [
      "Components: Full set of lockout tools and devices",
      "Function: Safeguards workers during maintenance and servicing",
      "Portability: Portable and easy to carry",
      "Compliance: Supports safety regulation compliance",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "20",
    name: "Automatic Boom Barrier",
    price: 1499.99,
    description:
      "AC Automatic Boom Barrier is a motorized gate system designed to control vehicle access with automated opening and closing functionality.",
    image: auto2,
    category: "Automation",
    rating: 4.6,
    features: [
      "Automated vehicle access control",
      "Smooth and quick operation",
      "Durable and weather-resistant design",
      "Supports remote control and sensor integration",
    ],
    fullDescription: `
          The AC Automatic Boom Barrier is a motorized access control system designed to manage vehicle entry and exit points. With its automated opening and closing mechanism, this boom barrier enhances security, convenience, and traffic control at entry points.
      
          Key Specifications:
          - Operation: Automated vehicle access control
          - Functionality: Smooth and quick operation
          - Design: Durable, weather-resistant structure
          - Integration: Supports remote control and sensor integration
        `,
    additionalDetails: [
      "Operation: Automated vehicle access control system",
      "Functionality: Smooth, quick opening and closing",
      "Design: Weather-resistant and durable materials",
      "Integration: Remote control and sensor compatibility",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "21",
    name: "Comfort Plus Wheelchair",
    price: 299.99,
    description:
      "The Comfort Plus Wheelchair is a lightweight, foldable mobility aid designed for ease of use, comfort, and portability.",
    image: aid1,
    category: "First Aid Center",
    rating: 4.8,
    features: [
      "Lightweight and foldable design",
      "Ergonomic cushioned seat and backrest",
      "Durable steel frame for long-lasting performance",
      "Smooth-rolling wheels with locking brakes",
      "Adjustable footrests and armrests for added convenience",
    ],
    fullDescription: `
          The Comfort Plus Wheelchair is a lightweight and portable mobility aid designed for enhanced comfort and ease of use. With its ergonomic design, adjustable features, and durable materials, this wheelchair ensures reliability and convenience for users requiring mobility assistance.

          Key Specifications:
          - Design: Lightweight and foldable for easy transport
          - Comfort: Cushioned seat and backrest with padded armrests
          - Frame: Durable steel construction for maximum stability
          - Mobility: Smooth-rolling wheels with secure locking brakes
          - Adjustability: Adjustable footrests and armrests for added convenience
        `,
    additionalDetails: [
      "Weight Capacity: Supports up to 300 lbs",
      "Frame Material: Heavy-duty steel with anti-rust coating",
      'Seat Dimensions: 18" width and 16" depth for ample space',
      "Portability: Folds flat for easy transport and storage",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "22",
    name: "Examination Table",
    price: 1499.99,
    description:
      "Professional examination table for medical use with adjustable features and durable construction.",
    image: aid2,
    category: "First Aid Center",
    rating: 4.6,
    features: [
      "Adjustable headrest and backrest",
      "Durable and hygienic upholstery",
      "Sturdy steel frame",
      "Easy to clean and maintain",
    ],
    fullDescription: `
          The Examination Table is designed for medical, clinical, and first aid environments, offering a comfortable and stable surface for patient examination. Its robust construction and adjustable features ensure professional and reliable service.
      
          Key Specifications:
          - Operation: Manual or electric height adjustment (depending on model)
          - Functionality: Multi-position adjustable sections
          - Design: Durable, easy-to-sanitize materials
          - Frame: High-strength steel or aluminum
        `,
    additionalDetails: [
      "Operation: Manual or electric adjustment options",
      "Functionality: Multi-section adjustable surface",
      "Design: Hygienic, easy-to-clean materials",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "23",
    name: "Bed Side Locker",
    price: 149.99,
    description:
      "The Bed Side Locker is a compact and durable storage unit designed for hospitals and clinics, providing convenient access to personal belongings and medical supplies.",
    image: aid3,
    category: "First Aid Center",
    rating: 4.7,
    features: [
      "Compact and space-saving design",
      "Durable stainless-steel frame with anti-rust coating",
      "Spacious drawer and cabinet for organized storage",
      "Easy-to-clean and hygienic surface",
      "Smooth-rolling wheels for mobility and stability",
    ],
    fullDescription: `
          The Bed Side Locker is a versatile and durable storage solution designed for hospitals, clinics, and healthcare facilities. It features a sturdy frame, smooth-rolling wheels, and ample storage space to securely store personal belongings and medical supplies.

          Key Specifications:
          - Design: Compact and space-saving structure
          - Material: Stainless-steel frame with anti-rust coating
          - Storage: Spacious drawer and cabinet for organization
          - Hygiene: Easy-to-clean and disinfect surface
          - Mobility: Smooth-rolling wheels for easy movement and stability
        `,
    additionalDetails: [
      "Material: Stainless-steel frame with anti-rust coating",
      "Storage: One drawer and a cabinet with ample space",
      "Surface: Easy-to-clean, stain-resistant top",
      "Mobility: Smooth-rolling wheels with locking mechanism",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "24",
    name: "Two Wheeler Bin",
    price: 1499.99,
    description:
      "The Two Wheeler Bin is designed to provide effortless waste collection and transport with a robust, mobile design. Built with both durability and functionality in mind, this bin is perfect for outdoor use and is compliant with the EN840-5 standard for waste bins. With its special features and strong construction, it ensures long-lasting use and convenient waste disposal.",
    image: dust2,
    category: "Waste Management",
    rating: 4.6,
    features: [
      "Meant for outdoor use",
      "Compliant with EN840-5 standards",
      "Can be picked with waste collection trucks",
      "Specially designed bottom for minimum breakage",
      "One side open lid for easy waste collection",
      "Two side open lid for added convenience",
      "Strong, durable material",
      "Easy to move and transport",
      "Available in different sizes",
      "Secure, tight-fitting lid",
    ],
    fullDescription: `
        The Two Wheeler Bin is a reliable solution for outdoor waste management. Designed with strength and ease of use in mind, this bin is perfect for both residential and commercial waste disposal. It meets the EN840-5 standard, ensuring quality and compatibility with waste collection trucks. With features such as a secure lid, specially designed bottom, and easy mobility, it promises long-lasting performance and convenience.
        
        Key Specifications:
        - Material: Constructed from high-quality, durable plastic to withstand outdoor conditions
        - Mobility: Easy to move with built-in wheels for effortless transport
        - Sizes: Available in a range of sizes to suit various waste disposal needs
        - Lid: Secure lid prevents odors, spills, and exposure to contaminants
        - Compliance: Meets EN840-5 standard for waste collection efficiency
      `,
    additionalDetails: [
      "Material: High-strength, weather-resistant plastic",
      "Mobility: Smooth-rolling wheels for easy movement",
      "Sizes: Available in multiple size options to cater to different needs",
      "Lid: Secure, tight-fitting lid for odor and spill prevention",
      "Warranty: 1 Year Limited Warranty",
    ],
  },
  {
    id: "25",
    name: "Bio Medical Waste Bin (Sets)",
    price: 1499.99,
    description:
      "Bio Medical Waste Bins offer color-coded segregation for safe handling of hazardous medical waste with a durable, mobile design.",
    image: dust3,
    category: "Waste Management",
    rating: 4.6,
    features: ["Strong material", "Easy to move", "Different sizes", "Secure lid", "Color-coded for segregation"],
    fullDescription: `
          The Bio Medical Waste Bin (Sets) is a complete waste management solution designed for healthcare, medical, and laboratory environments. This set includes multiple bins for effective waste segregation, helping maintain a hygienic and safe environment. The bins are made from durable materials, ensuring long-lasting use and easy mobility.
      
          Key Specifications:
          - Material: Durable, chemical-resistant, and high-strength material
          - Segregation: Multiple bins for effective waste segregation (color-coded)
          - Mobility: Equipped with wheels for easy movement
          - Sizes: Available in multiple sizes to meet varied waste management needs
          - Lid: Secure locking lids to contain odors, spills, and hazardous waste
        `,
    additionalDetails: [
      "Material: High-quality, chemical-resistant plastic or stainless steel",
      "Segregation: Includes multiple bins for efficient waste sorting",
      "Mobility: Smooth-rolling wheels for effortless movement",
      "Sizes: Available in different sizes and capacities",
      "Lid: Secure lids to prevent leakage and ensure hygiene",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "26",
    name: "Hand Held Metal Detector",
    price: 79.99,
    description:
      "The Hand Held Metal Detector is a portable security device designed for quick and accurate detection of metallic objects, ensuring safety and security in various environments.",
    image: auto3,
    category: "Automation",
    rating: 4.5,
    features: [
      "Lightweight and ergonomic design for easy handling",
      "High sensitivity for accurate metal detection",
      "Adjustable sensitivity levels for customized scanning",
      "Audio and vibration alerts for flexible operation",
      "Durable and impact-resistant body for long-lasting use",
    ],
    fullDescription: `
          The Hand Held Metal Detector is a compact and highly sensitive security device designed for detecting metallic objects quickly and accurately. Ideal for use in airports, schools, events, and other security checkpoints, it ensures reliable performance and ease of use.

          Key Specifications:
          - Design: Lightweight and ergonomic for comfortable handling
          - Sensitivity: High sensitivity with adjustable levels for precise detection
          - Alerts: Dual-mode notification with audio and vibration alerts
          - Durability: Impact-resistant and rugged body for long-lasting use
          - Power: Operates on standard rechargeable or replaceable batteries
        `,
    additionalDetails: [
      "Weight: Lightweight design for portability",
      "Sensitivity: Adjustable levels for high precision",
      "Alerts: Audio and vibration modes for flexible usage",
      "Battery: Supports rechargeable and replaceable batteries",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "27",
    name: "FCG Flameproof Lights",
    price: 1499.99,
    description:
      "FCG Flameproof Lights are specialized lighting solutions designed to operate safely in hazardous environments where flammable gases, vapors, or dust are present.",
    image: light1,
    category: "Lighting",
    rating: 4.6,
    features: [
      "Flameproof design for hazardous areas",
      "High durability and impact resistance",
      "Energy-efficient lighting solution",
      "Compliant with safety and industrial standards",
    ],
    fullDescription: `
          The FCG Flameproof Lights are engineered to provide safe and efficient lighting in hazardous environments where flammable gases, vapors, or dust are present. These lights are designed with flameproof technology to prevent ignition and ensure maximum safety. Built with high-quality materials, they offer superior impact resistance and longevity, making them ideal for industrial, manufacturing, and chemical facilities.
      
          Key Specifications:
          - Design: Flameproof construction for hazardous environments
          - Durability: Impact-resistant and weatherproof design
          - Efficiency: Energy-efficient lighting technology
          - Compliance: Certified to meet industrial and safety standards
          - Use Case: Suitable for use in oil refineries, chemical plants, and other high-risk areas
        `,
    additionalDetails: [
      "Material: Heavy-duty flameproof construction",
      "Lighting Technology: Energy-efficient LED/halogen options",
      "Impact Resistance: High impact resistance for rugged use",
      "Compliance: Complies with international safety and industrial standards",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "28",
    name: "Non-sparking Tools",
    price: 1499.99,
    description:
      "Non-Sparking Tools are specialized tools and equipment designed to operate safely in explosive or flammable environments, preventing the risk of ignition.",
    image: tool1,
    category: "Safety Tools",
    rating: 4.6,
    features: [
      "Safe for use in explosive environments",
      "Prevents spark generation during operation",
      "Complies with industry safety standards",
      "Durable and corrosion-resistant materials",
    ],
    fullDescription: `
          Non-sparking tools are essential safety products used in environments where flammable gases, vapors, or combustible dust may be present. These tools are made from non-ferrous metals, ensuring they do not create sparks during use, thereby minimizing the risk of explosion. The tools are corrosion-resistant and provide a reliable, long-lasting solution for hazardous environments such as chemical plants, oil refineries, and manufacturing facilities.
      
          Key Specifications:
          - Design: Non-sparking, non-magnetic, and corrosion-resistant construction
          - Material: Made from non-ferrous alloys such as copper, brass, or bronze
          - Safety: Compliant with industry safety standards for hazardous environments
          - Durability: Resistant to corrosion and wear
          - Use Case: Ideal for use in explosive environments, oil refineries, and chemical plants
        `,
    additionalDetails: [
      "Material: Non-ferrous metal alloy (copper, brass, bronze)",
      "Spark Resistance: Fully non-sparking to prevent ignition",
      "Corrosion Resistance: High resistance to corrosion and wear",
      "Compliance: Meets international safety standards for hazardous areas",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "29",
    name: "Safety SS 01",
    price: 1499.99,
    description:
      "Safety SS 01 is a personal protective equipment (PPE) designed to ensure worker safety by providing protection against workplace hazards.",
    image: ss1,
    category: "Lighting",
    rating: 4.6,
    features: [
      "Enhanced protection for workplace safety",
      "Lightweight and comfortable design",
      "Durable and long-lasting materials",
      "Complies with safety and industry standards",
    ],
    fullDescription: `
          Safety SS 01 is a high-quality Personal Protective Equipment (PPE) designed to safeguard workers against workplace hazards. This product provides enhanced protection, ensuring the safety and well-being of workers in industrial, construction, and hazardous environments. With a lightweight and comfortable design, workers can wear it for extended periods without discomfort. Built from durable materials, it withstands tough conditions, making it a long-lasting and reliable choice.
      
          Key Specifications:
          - Design: Ergonomic design for optimal comfort and protection
          - Material: High-grade, impact-resistant materials
          - Safety: Provides protection against impact, dust, and other workplace hazards
          - Durability: Built to withstand harsh working conditions
          - Use Case: Suitable for use in construction sites, factories, and hazardous environments
        `,
    additionalDetails: [
      "Material: High-grade impact-resistant material",
      "Design: Lightweight and ergonomic design for extended use",
      "Durability: Built to last in challenging work environments",
      "Safety Compliance: Adheres to global safety and PPE standards",
      "Warranty: 1 Year Limited Warranty",
    ],
  },
  {
    id: "30",
    name: "Safety SS 02",
    price: 1499.99,
    description:
      "Safety SS 02 is a durable and robust industrial safety helmet designed to protect workers from head injuries in hazardous work environments.",
    image: ss2,
    category: "Lighting",
    rating: 4.6,
    features: [
      "High-impact resistance for head protection",
      "Lightweight and comfortable fit",
      "Adjustable headband for a secure fit",
      "Meets industrial safety and quality standards",
    ],
    fullDescription: `
          The Safety SS 02 is a durable and robust industrial safety helmet, specifically crafted to protect workers from head injuries in hazardous work environments. It offers a blend of strength, comfort, and style, making it an essential piece of personal protective equipment (PPE) in industrial, construction, and other high-risk workplaces. Designed with a lightweight structure and high-impact resistance, the helmet ensures workers stay protected while maintaining comfort during long shifts.
      
          Key Specifications:
          - Material: High-density impact-resistant material
          - Comfort: Lightweight design with a padded, adjustable headband for a secure and snug fit
          - Protection: Superior impact protection to shield against falling debris and head impacts
          - Safety: Certified to meet industrial safety and PPE compliance standards
          - Use Case: Ideal for use in construction sites, warehouses, factories, and hazardous environments
        `,
    additionalDetails: [
      "Material: High-density impact-resistant material",
      "Design: Lightweight with an ergonomic design for extended use",
      "Comfort: Adjustable headband for a personalized fit",
      "Safety Compliance: Certified to meet global safety and PPE standards",
      "Warranty: 1 Year Limited Warranty",
    ],
  },
  {
    id: "31",
    name: "FT 31 Flameproof",
    price: 349.99,
    description:
      "The FT 31 Flameproof is a highly durable and explosion-proof device designed for hazardous environments, ensuring safety and reliability in industrial operations.",
    image: light2,
    category: "Lighting",
    rating: 4.7,
    features: [
      "Explosion-proof design for hazardous environments",
      "High-strength, corrosion-resistant housing",
      "Reliable performance under extreme conditions",
      "Compatible with various industrial systems",
      "Easy installation and low maintenance",
    ],
    fullDescription: `
          The FT 31 Flameproof is a robust and explosion-proof device engineered for safe operation in hazardous and flammable environments. It features a corrosion-resistant housing and delivers exceptional performance under extreme conditions, making it ideal for industrial applications.

          Key Specifications:
          - Design: Explosion-proof and corrosion-resistant for safety and durability
          - Material: High-strength housing for extreme conditions
          - Compatibility: Supports integration with industrial systems
          - Maintenance: Low-maintenance design for long-term use
          - Installation: Easy setup and configuration
        `,
    additionalDetails: [
      "Material: Corrosion-resistant, heavy-duty housing",
      "Certification: Explosion-proof and safety compliant",
      "Compatibility: Suitable for industrial systems and setups",
      "Operating Conditions: Performs reliably under extreme temperatures",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "32",
    name: "Emergency Lighting System",
    price: 199.99,
    description:
      "The Emergency Lighting System is a reliable backup lighting solution designed to provide illumination during power outages, ensuring safety and visibility.",
    image: ss3,
    category: "Lighting",
    rating: 4.8,
    features: [
      "Automatic activation during power failure",
      "Bright LED lights for high visibility",
      "Rechargeable battery with long backup duration",
      "Compact and wall-mountable design",
      "Durable and weather-resistant construction",
    ],
    fullDescription: `
    The Emergency Lighting System is a dependable and energy-efficient lighting solution designed to activate automatically during power failures. Ideal for homes, offices, and industrial spaces, it ensures safety by providing bright illumination when needed the most.

    Key Specifications:
    - Activation: Automatic operation during power outages
    - Lighting: Bright and energy-efficient LED lights for visibility
    - Battery: Rechargeable battery with extended backup time
    - Design: Compact, lightweight, and wall-mountable for convenience
    - Durability: Weather-resistant construction for long-lasting use
  `,
    additionalDetails: [
      "Battery: Rechargeable with extended backup duration",
      "Lighting Type: Bright LED lights for enhanced visibility",
      "Installation: Wall-mountable design for easy setup",
      "Durability: Weather-resistant and impact-proof structure",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "33",
    name: "Emergency Lighting System 2",
    price: 199.99,
    description:
      "The Emergency Lighting System is a reliable backup lighting solution designed to provide illumination during power outages, ensuring safety and visibility.",
    image: ss4,
    category: "Lighting",
    rating: 4.8,
    features: [
      "Automatic activation during power failure",
      "Bright LED lights for high visibility",
      "Rechargeable battery with long backup duration",
      "Compact and wall-mountable design",
      "Durable and weather-resistant construction",
    ],
    fullDescription: `
    The Emergency Lighting System is a dependable and energy-efficient lighting solution designed to activate automatically during power failures. Ideal for homes, offices, and industrial spaces, it ensures safety by providing bright illumination when needed the most.

    Key Specifications:
    - Activation: Automatic operation during power outages
    - Lighting: Bright and energy-efficient LED lights for visibility
    - Battery: Rechargeable battery with extended backup time
    - Design: Compact, lightweight, and wall-mountable for convenience
    - Durability: Weather-resistant construction for long-lasting use
  `,
    additionalDetails: [
      "Battery: Rechargeable with extended backup duration",
      "Lighting Type: Bright LED lights for enhanced visibility",
      "Installation: Wall-mountable design for easy setup",
      "Durability: Weather-resistant and impact-proof structure",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "34",
    name: "SS Eye Wash Shower 1",
    price: 299.99,
    description:
      "The SS Eye Wash Shower is a durable and reliable emergency safety equipment designed to provide immediate flushing of eyes and body in case of exposure to hazardous substances.",
    image: eye1,
    category: "SS Eye Wash Shower",
    rating: 4.7,
    features: [
      "Stainless steel construction for durability and corrosion resistance",
      "Dual-function design for eye wash and full-body shower",
      "Quick activation for emergency situations",
      "Adjustable flow regulators for controlled water pressure",
      "Complies with ANSI and OSHA safety standards",
    ],
    fullDescription: `
    The SS Eye Wash Shower is a robust and essential safety solution designed for industrial and laboratory environments. It provides immediate relief by flushing hazardous substances from the eyes and body, minimizing the risk of injury in emergencies.

    Key Specifications:
    - Material: Stainless steel for corrosion resistance and durability
    - Functionality: Dual-purpose design for eye wash and body shower
    - Activation: Quick-action lever or foot pedal for emergencies
    - Safety Standards: Complies with ANSI and OSHA regulations
    - Installation: Easy setup with wall or floor mounting options
  `,
    additionalDetails: [
      "Material: High-grade stainless steel construction",
      "Operation: Quick-activation lever and foot pedal options",
      "Flow Control: Adjustable regulators for water pressure",
      "Compliance: Meets ANSI and OSHA safety standards",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "35",
    name: "SS Eye Wash Shower 2",
    price: 299.99,
    description:
      "The SS Eye Wash Shower is a durable and reliable emergency safety equipment designed to provide immediate flushing of eyes and body in case of exposure to hazardous substances.",
    image: eye2,
    category: "SS Eye Wash Shower",
    rating: 4.7,
    features: [
      "Stainless steel construction for durability and corrosion resistance",
      "Dual-function design for eye wash and full-body shower",
      "Quick activation for emergency situations",
      "Adjustable flow regulators for controlled water pressure",
      "Complies with ANSI and OSHA safety standards",
    ],
    fullDescription: `
    The SS Eye Wash Shower is a robust and essential safety solution designed for industrial and laboratory environments. It provides immediate relief by flushing hazardous substances from the eyes and body, minimizing the risk of injury in emergencies.

    Key Specifications:
    - Material: Stainless steel for corrosion resistance and durability
    - Functionality: Dual-purpose design for eye wash and body shower
    - Activation: Quick-action lever or foot pedal for emergencies
    - Safety Standards: Complies with ANSI and OSHA regulations
    - Installation: Easy setup with wall or floor mounting options
  `,
    additionalDetails: [
      "Material: High-grade stainless steel construction",
      "Operation: Quick-activation lever and foot pedal options",
      "Flow Control: Adjustable regulators for water pressure",
      "Compliance: Meets ANSI and OSHA safety standards",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "36",
    name: "SS Eye Wash Shower 3",
    price: 299.99,
    description:
      "The SS Eye Wash Shower is a durable and reliable emergency safety equipment designed to provide immediate flushing of eyes and body in case of exposure to hazardous substances.",
    image: eye3,
    category: "SS Eye Wash Shower",
    rating: 4.7,
    features: [
      "Stainless steel construction for durability and corrosion resistance",
      "Dual-function design for eye wash and full-body shower",
      "Quick activation for emergency situations",
      "Adjustable flow regulators for controlled water pressure",
      "Complies with ANSI and OSHA safety standards",
    ],
    fullDescription: `
    The SS Eye Wash Shower is a robust and essential safety solution designed for industrial and laboratory environments. It provides immediate relief by flushing hazardous substances from the eyes and body, minimizing the risk of injury in emergencies.

    Key Specifications:
    - Material: Stainless steel for corrosion resistance and durability
    - Functionality: Dual-purpose design for eye wash and body shower
    - Activation: Quick-action lever or foot pedal for emergencies
    - Safety Standards: Complies with ANSI and OSHA regulations
    - Installation: Easy setup with wall or floor mounting options
  `,
    additionalDetails: [
      "Material: High-grade stainless steel construction",
      "Operation: Quick-activation lever and foot pedal options",
      "Flow Control: Adjustable regulators for water pressure",
      "Compliance: Meets ANSI and OSHA safety standards",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "37",
    name: "Stainless Steel Eye Wash Foot",
    price: 299.99,
    description:
      "Stainless Steel Eye Wash Foot is a durable and reliable emergency safety equipment designed to provide immediate flushing of eyes and body in case of exposure to hazardous substances.",
    image: eye4,
    category: "SS Eye Wash Shower",
    rating: 4.7,
    features: [
      "Stainless steel construction for durability and corrosion resistance",
      "Dual-function design for eye wash and full-body shower",
      "Quick activation for emergency situations",
      "Adjustable flow regulators for controlled water pressure",
      "Complies with ANSI and OSHA safety standards",
    ],
    fullDescription: `
    The SS Eye Wash Shower is a robust and essential safety solution designed for industrial and laboratory environments. It provides immediate relief by flushing hazardous substances from the eyes and body, minimizing the risk of injury in emergencies.

    Key Specifications:
    - Material: Stainless steel for corrosion resistance and durability
    - Functionality: Dual-purpose design for eye wash and body shower
    - Activation: Quick-action lever or foot pedal for emergencies
    - Safety Standards: Complies with ANSI and OSHA regulations
    - Installation: Easy setup with wall or floor mounting options
  `,
    additionalDetails: [
      "Material: High-grade stainless steel construction",
      "Operation: Quick-activation lever and foot pedal options",
      "Flow Control: Adjustable regulators for water pressure",
      "Compliance: Meets ANSI and OSHA safety standards",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "38",
    name: "Online Gas Detector",
    price: 399.99,
    description:
      "The Online Gas Detector is an advanced safety device designed to continuously monitor and detect hazardous gases in real-time, ensuring workplace safety and environmental protection.",
    image: gas1,
    category: "Online Gas Detector",
    rating: 4.6,
    features: [
      "Real-time gas detection for continuous monitoring",
      "Multi-gas detection capabilities (CO, CO2, CH4, O2, etc.)",
      "Advanced sensors for high accuracy and reliability",
      "Integrated alarm system with visual and audio alerts",
      "Compatible with cloud-based monitoring platforms for remote access",
    ],
    fullDescription: `
        The Online Gas Detector is an essential tool for industries such as manufacturing, oil and gas, and laboratories, providing continuous, real-time monitoring of hazardous gases. Its advanced sensors and cloud connectivity ensure quick detection and response to any dangerous gas leaks, maintaining safety standards and protecting personnel.

        Key Specifications:
        - Detection: Multi-gas detection (CO, CO2, CH4, O2, etc.) for comprehensive monitoring
        - Sensors: High-precision sensors for accurate detection of hazardous gases
        - Alerts: Integrated visual and audio alarms for immediate action
        - Connectivity: Cloud-based integration for remote monitoring and reporting
        - Compliance: Meets safety and regulatory standards for industrial use
      `,
    additionalDetails: [
      "Power Supply: Battery-powered with long-lasting battery life",
      "Alarm System: Visual and audio alarms for quick notification",
      "Connectivity: Wi-Fi or Ethernet support for remote monitoring",
      "Material: Rugged and durable design for industrial environments",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "39",
    name: "Single Channel Portable Gas Detector",
    price: 399.99,
    description:
      "The Single Channel Portable Gas Detector by TUV India Private Ltd. is a compact and versatile solution designed to ensure safety in various industrial settings. Featuring a plug-in sensor with a year-long warranty, it offers reliable protection against hazardous gases by detecting even the smallest leaks in service lines and joints.",
    image: PG100S,
    category: "Online Gas Detector",
    rating: 4.6,
    features: [
      "Plug-in Sensor: Single Channel Portable Gas Detector provides a full year of warranted protection against hazardous gases.",
      "Portable Design: Detects the smallest gas leaks on service lines and joints for enhanced safety",
      "Simple Calibration: Front keys allow for easy software calibration.",
      "Digital Display: LCD display with backlight unit, adjustable to show Gas Concentration in various units (%V/V, %LEL, PPM, PPB, µg/m³, or mg/m³).",
      "Customizable Alarms: User-settable Alarm 1 and Alarm 2 with LCD display alert in five colors (Red, Blue, Yellow, Cyan, Violet).",
    ],
    fullDescription: `
   The Single Channel Portable Gas Detector by TUV India Private Ltd. is a compact and versatile solution designed to ensure safety in various industrial settings. Featuring a plug-in sensor with a year-long warranty, it offers reliable protection against hazardous gases by detecting even the smallest leaks in service lines and joints. With easy handling and programming through three keys, including one for power control, users can swiftly calibrate the device using its intuitive interface. The digital display provides real-time gas concentration readings in multiple units, with customizable alarm settings and vibrant LED alerts for quick response. This intrinsically safe device, certified by CIMFR, BIS, and PESO, is ideal for emergency response, equipment maintenance, and environmental monitoring across industries like refineries, steel mills, and wastewater treatment plants. Its lightweight and portable design, along with optional data logging capabilities, make it an essential tool for ensuring workplace safety and compliance.
  `,
  },
  {
    id: "40",
    name: "Industrial Fan Wireness",
    price: 499.99,
    description:
      "The Industrial Fan Wireness is a powerful, high-efficiency fan designed for large-scale industrial applications, offering exceptional airflow and energy savings.",
    image: fan1,
    category: "Industrial Fan Wireness",
    rating: 4.5,
    features: [
      "High-efficiency motor for maximum airflow",
      "Wirelessly controlled for convenience and flexibility",
      "Durable construction for long-lasting performance",
      "Energy-saving design to reduce operational costs",
      "Adjustable speed settings to suit different environments",
    ],
    fullDescription: `
    The Industrial Fan Wireness is designed to deliver exceptional airflow while being energy-efficient and easy to control wirelessly. Ideal for factories, warehouses, and large commercial spaces, it ensures a comfortable environment by providing optimal ventilation.

    Key Specifications:
    - Motor: High-efficiency motor for superior airflow performance
    - Control: Wireless control for easy operation and customization
    - Design: Sturdy and durable construction for industrial-grade use
    - Efficiency: Energy-efficient design to reduce operational costs
    - Speed: Adjustable speed settings for versatile airflow management
  `,
    additionalDetails: [
      "Power Supply: Compatible with standard industrial electrical systems",
      "Construction: Heavy-duty materials for long-term reliability",
      "Control: Wireless operation for flexibility and convenience",
      "Size: Available in different sizes to suit various spaces",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "41",
    name: "Tools",
    price: 149.99,
    description:
      "Non-Sparking Tools are essential hand tools made from materials that do not produce sparks, making them ideal for use in hazardous environments where flammable gases or vapors may be present.",
    image: tool2,
    category: "Safety Tools",
    rating: 4.8,
    features: [
      "Made from non-sparking materials (brass, bronze, aluminum bronze, etc.)",
      "Safe for use in explosive environments and volatile atmospheres",
      "Durable and corrosion-resistant construction for long-term use",
      "Ergonomically designed for comfortable handling",
      "Compliant with industry safety standards",
    ],
    fullDescription: `
    Non-Sparking Tools are specially designed for use in hazardous areas where there is a risk of explosion or fire. Constructed from high-strength, non-sparking materials like brass or aluminum bronze, these tools provide safety and reliability in industries such as oil and gas, mining, and chemical processing.

    Key Specifications:
    - Material: Made from non-sparking materials such as brass, bronze, or aluminum bronze
    - Safety: Ideal for use in environments with flammable gases, vapors, and dust
    - Durability: Corrosion-resistant and long-lasting for industrial applications
    - Ergonomics: Designed for comfortable and safe handling
    - Compliance: Meets safety regulations for use in explosive environments
  `,
    additionalDetails: [
      "Material: Non-sparking metals such as brass and bronze",
      "Safety: Designed for hazardous areas to prevent accidental sparks",
      "Corrosion Resistance: Resistant to corrosion and wear in harsh environments",
      "Handle: Ergonomically designed handles for user comfort and safety",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "42",
    name: "Insulated Tool Kit",
    price: 199.99,
    description:
      "This assorted toolkit is compiled with the most commonly used tools and sizes when performing electrical maintenance and operations. The universal set of tools is useful for every industry.",
    image:
      "https://res.cloudinary.com/rsc/image/upload/b_rgb:FFFFFF,c_pad,dpr_1.0,f_auto,q_auto,w_700/c_pad,w_700/R9111534-01",
    category: "Safety Tools",
    rating: 4.9,
    features: [
      "Includes a wide range of insulated tools for electrical maintenance",
      "Made with high-quality, non-conductive materials for electrical safety",
      "Durable and lightweight design for portability and ease of use",
      "Ergonomically designed handles for comfortable grip",
      "Compliant with international safety standards (IEC 60900)",
    ],
    fullDescription: `
    The Insulated Tool Kit is an essential collection of tools designed specifically for safe electrical maintenance and operations. The tools are made with non-conductive, high-quality materials to provide insulation against electric shocks, ensuring safety in environments with live circuits.

    Key Specifications:
    - Material: High-quality, non-conductive materials for electrical insulation
    - Safety: Designed for safe use in environments with live electrical systems
    - Durability: Robust and lightweight construction for long-term use and portability
    - Ergonomics: Comfortable handles for easy and secure grip during operation
    - Compliance: Certified to meet IEC 60900 safety standards for insulated tools
  `,
    additionalDetails: [
      "Material: Non-conductive and insulated materials",
      "Safety: Provides protection against electric shocks up to 1000V",
      "Portability: Comes with a durable carrying case for organized storage",
      "Handle: Ergonomically designed handles for ease of use and comfort",
      "Warranty: 1 Year Limited Warranty",
    ],
  },
  {
    id: "43",
    name: "Rubber Speed Bump",
    price: 79.99,
    description:
      "Rubber Speed Bumps are durable traffic calming devices designed to slow down vehicles in parking lots, driveways, and residential areas, ensuring pedestrian and vehicular safety.",
    image: rubberbump,
    category: "Traffic Safety Products",
    rating: 4.7,
    features: [
      "Made from high-quality recycled rubber for durability and sustainability",
      "Weather-resistant and UV-stabilized to withstand outdoor conditions",
      "Reflective strips for enhanced visibility, even at night",
      "Modular design for easy installation and customization",
      "Slip-resistant surface for added safety",
    ],
    fullDescription: `
    Rubber Speed Bumps are designed to effectively reduce vehicle speeds in areas requiring enhanced safety measures. Manufactured from durable, recycled rubber, these speed bumps offer long-lasting performance and environmental benefits.

    Key Specifications:
    - Material: High-quality recycled rubber for durability
    - Visibility: Reflective strips for nighttime visibility
    - Design: Modular sections for flexible installation
    - Weatherproof: Resistant to harsh weather and UV rays
    - Safety: Slip-resistant surface to prevent accidents
  `,
    additionalDetails: [
      "Material: Recycled rubber",
      "Dimensions: Customizable sizes available",
      "Visibility: Built-in reflective strips for enhanced safety",
      "Installation: Easy installation with pre-drilled holes",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "44",
    name: "Convex Mirror",
    price: 59.99,
    description:
      "Convex Mirrors are essential safety devices designed to provide a wide-angle view, reducing blind spots and enhancing visibility in parking lots, driveways, warehouses, and roads.",
    image: mirror,
    category: "Traffic Safety Products",
    rating: 4.8,
    features: [
      "Wide-angle viewing to eliminate blind spots",
      "Durable and weather-resistant construction for outdoor and indoor use",
      "Shatterproof and impact-resistant polycarbonate mirror lens",
      "Adjustable mounting brackets for flexible installation",
      "UV-resistant coating for long-lasting performance",
    ],
    fullDescription: `
    Convex Mirrors are designed to enhance visibility and safety by providing a wide-angle view in areas with limited sightlines. Ideal for use in parking garages, driveways, warehouses, and road intersections, these mirrors reduce blind spots and prevent accidents.

    Key Specifications:
    - Material: Shatterproof polycarbonate lens with weather-resistant housing
    - Visibility: Wide-angle view for increased coverage
    - Installation: Adjustable brackets for versatile mounting options
    - Durability: UV and impact-resistant for long-term outdoor use
    - Safety: Reduces blind spots to enhance safety in high-traffic areas
  `,
    additionalDetails: [
      "Material: Polycarbonate lens with durable housing",
      "Sizes: Available in multiple diameters (18, 24, 32)",
      "Mounting: Adjustable brackets included for easy installation",
      "Weather Resistance: UV-stabilized and impact-resistant",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "45",
    name: "Cable Protector",
    price: 29.99,
    description:
      "Cable Protectors are designed to prevent trip hazards and protect cables from damage in high-traffic areas such as offices, warehouses, and construction sites.",
    image: cable,
    category: "Traffic Safety Products",
    rating: 4.6,
    features: [
      "Durable and non-slip surface for enhanced safety",
      "High weight capacity to withstand heavy vehicles and foot traffic",
      "Multiple channels for organizing and protecting cables",
      "Interlocking design for easy extension and customization",
      "Weather-resistant material suitable for indoor and outdoor use",
    ],
    fullDescription: `
    Cable Protectors are essential for safeguarding cables and minimizing trip hazards in busy environments. Designed with durability and safety in mind, these protectors are ideal for use in offices, warehouses, construction sites, and event venues.

    Key Specifications:
    - Material: Heavy-duty polyurethane construction for long-term use
    - Design: Multiple channels for organizing and separating cables
    - Load Capacity: High strength to handle vehicle and pedestrian traffic
    - Installation: Interlocking design for seamless extension
    - Safety: Non-slip surface and bright colors for high visibility
  `,
    additionalDetails: [
      "Material: Heavy-duty polyurethane with anti-slip surface",
      "Channel Options: Available in single, dual, or multi-channel configurations",
      "Load Capacity: Supports up to 10,000 lbs per axle",
      "Weather Resistance: UV-stabilized and waterproof for outdoor use",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "46",
    name: "Wall Protector",
    price: 39.99,
    description:
      "Wall Protectors are designed to safeguard walls from damage caused by impacts, scrapes, and wear, making them ideal for high-traffic areas in homes, offices, and industrial settings.",
    image: wall,
    category: "Traffic Safety Products",
    rating: 4.7,
    features: [
      "Durable construction to absorb impacts and prevent wall damage",
      "Easy-to-install design with adhesive backing or screw mounts",
      "Resistant to scratches, dents, and wear over time",
      "Available in various sizes and finishes to match interiors",
      "Low-maintenance and easy-to-clean surface",
    ],
    fullDescription: `
    Wall Protectors are engineered to prevent damage to walls caused by furniture, equipment, or daily wear and tear. Ideal for both residential and commercial spaces, these protectors ensure walls stay in excellent condition while maintaining a clean and professional appearance.

    Key Specifications:
    - Material: High-impact resistant plastic or rubber for durability
    - Installation: Adhesive backing or screw mounts for secure placement
    - Versatility: Suitable for corners, flat walls, or edges
    - Maintenance: Scratch-resistant and easy-to-clean surface
    - Applications: Perfect for hallways, garages, parking spaces, and warehouses
  `,
    additionalDetails: [
      "Material: High-impact resistant rubber or plastic",
      "Sizes: Available in custom lengths and widths",
      "Colors: Multiple color options to blend with interiors",
      "Installation: Adhesive strips or hardware included for mounting",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "47",
    name: "Flap Delineator",
    price: 24.99,
    description:
      "Flap Delineators are flexible and durable road safety devices designed to guide and alert drivers, enhancing visibility and reducing the risk of accidents in construction zones, parking lots, and other traffic areas.",
    image: flapdel,
    category: "Traffic Safety Products",
    rating: 4.5,
    features: [
      "Flexible design to withstand vehicle impacts and return to its original position",
      "High-visibility reflective strips for clear guidance in low light",
      "Durable materials resistant to weather and UV exposure",
      "Easy installation with mounting options for various surfaces",
      "Lightweight and portable for versatile usage",
    ],
    fullDescription: `
    Flap Delineators are ideal for traffic control and safety applications, providing clear and visible guidance for vehicles and pedestrians. Their flexible design ensures durability even under high-impact conditions, making them suitable for use in high-traffic areas.

    Key Specifications:
    - Material: High-grade rubber or plastic for flexibility and durability
    - Visibility: Reflective strips for enhanced visibility in all lighting conditions
    - Installation: Simple mounting options with bolts or adhesive bases
    - Durability: UV-resistant and weatherproof for outdoor use
    - Applications: Perfect for construction sites, parking lots, and roadworks
  `,
    additionalDetails: [
      "Material: Flexible rubber or plastic construction",
      "Sizes: Available in multiple heights (18”, 24”, 36”)",
      "Reflective: High-intensity reflective tape for 360° visibility",
      "Installation: Includes hardware for secure mounting",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "48",
    name: "Reflective Safety Vests",
    price: 14.99,
    description:
      "Reflective Safety Vests are essential for ensuring high visibility and safety in low-light and high-traffic environments, making them ideal for construction workers, traffic controllers, and outdoor enthusiasts.",
    image: vest,
    category: "Traffic Safety Products",
    rating: 4.9,
    features: [
      "High-visibility fluorescent fabric for daytime visibility",
      "Reflective strips for enhanced visibility in low-light conditions",
      "Lightweight and breathable material for comfort during extended wear",
      "Adjustable sizing with secure closures for a customized fit",
      "Multiple pockets for storing tools and personal items",
    ],
    fullDescription: `
    Reflective Safety Vests are designed to provide maximum visibility and safety in various working and outdoor environments. Whether you're working on a construction site or participating in nighttime activities, these vests ensure you remain visible and protected.

    Key Specifications:
    - Material: Lightweight polyester fabric with reflective tape
    - Visibility: Fluorescent color with 360° reflective coverage
    - Comfort: Breathable and lightweight for all-day use
    - Sizing: Adjustable straps for a universal fit
    - Applications: Suitable for construction, roadwork, cycling, and running
  `,
    additionalDetails: [
      "Material: Durable polyester fabric with reflective tape",
      "Sizes: Available in multiple sizes (S, M, L, XL)",
      "Color Options: Neon yellow, orange, and green",
      "Certifications: ANSI/ISEA 107 compliant for high-visibility apparel",
      "Warranty: 6 Months Limited",
    ],
  },
  {
    id: "49",
    name: "Rectangular Dock Bumpers",
    price: 74.99,
    description:
      "Rectangular Dock Bumpers are heavy-duty protective devices designed to absorb impacts and prevent damage to docks, vehicles, and loading equipment in high-traffic industrial and commercial areas.",
    image: bumpers,
    category: "Traffic Safety Products",
    rating: 4.8,
    features: [
      "Heavy-duty construction for maximum impact absorption",
      "Resistant to wear, weather, and UV exposure for outdoor durability",
      "Pre-drilled mounting holes for easy installation",
      "Rectangular design for maximum coverage and protection",
      "Low-maintenance material for long-lasting performance",
    ],
    fullDescription: `
    Rectangular Dock Bumpers are engineered to safeguard loading docks, vehicles, and equipment from accidental collisions and wear. Built with durable materials, these bumpers are ideal for protecting assets in warehouses, shipping facilities, and industrial docks.

    Key Specifications:
    - Material: High-density rubber for excellent impact resistance
    - Design: Rectangular shape for optimal coverage
    - Installation: Pre-drilled holes for secure and easy mounting
    - Durability: Weatherproof and UV-resistant for outdoor use
    - Applications: Ideal for loading docks, warehouses, and parking areas
  `,
    additionalDetails: [
      "Material: Reinforced rubber with steel support options",
      "Sizes: Available in various dimensions (e.g., 12” x 18”, 12” x 24”)",
      "Mounting: Includes pre-drilled holes for bolt installation",
      "Weather Resistance: Resistant to extreme temperatures and UV exposure",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "50",
    name: "D-Type Dock Bumpers Manufacturers & Suppliers",
    price: 89.99,
    description:
      "D-Type Dock Bumpers are robust and versatile protective solutions designed to shield docks, vehicles, and equipment from impact damage, ensuring safety and durability in industrial and commercial settings.",
    image: dtype,
    category: "Traffic Safety Products",
    rating: 4.7,
    features: [
      "D-shaped profile for enhanced impact absorption",
      "High-density rubber construction for durability and reliability",
      "Weather and UV-resistant material for long-term outdoor use",
      "Pre-drilled mounting holes for quick and secure installation",
      "Suitable for various applications including docks, trucks, and warehouses",
    ],
    fullDescription: `
    D-Type Dock Bumpers are specifically designed to provide superior protection against vehicle impacts, reducing the risk of damage to docks and loading equipment. Their unique D-shaped profile enhances energy absorption and ensures long-lasting performance even in high-traffic environments.

    Key Specifications:
    - Material: High-grade rubber for maximum durability
    - Design: D-shaped profile for effective impact mitigation
    - Installation: Pre-drilled holes for straightforward mounting
    - Resistance: Weatherproof and UV-resistant for outdoor applications
    - Applications: Ideal for use in loading docks, truck stops, and industrial facilities
  `,
    additionalDetails: [
      "Material: Reinforced rubber with excellent elasticity",
      "Sizes: Available in multiple dimensions (e.g., 4” x 4”, 6” x 6”)",
      "Mounting: Pre-drilled holes and mounting hardware included",
      "Durability: Resistant to cracking, abrasion, and environmental stress",
      "Warranty: 1 Year Limited",
    ],
  },
  {
    id: "51",
    name: "Industrial Fan Safety Net Cover for Finger Protection",
    price: 19.99,
    description:
      "Industrial Fan Safety Net Covers are designed to protect fingers and prevent debris from entering fan blades, ensuring safety and optimal performance in industrial and commercial environments.",
    image: fan4,
    category: "Industrial Fan Wireness",
    rating: 4.6,
    features: [
      "High-strength netting to prevent accidental contact with fan blades",
      "Durable, lightweight, and corrosion-resistant material",
      "Easy-to-install design with adjustable fittings for various fan sizes",
      "Allows unobstructed airflow while ensuring maximum safety",
      "UV and weather-resistant for long-lasting use in tough environments",
    ],
    fullDescription: `
   Industrial Fan Safety Net Covers are essential for enhancing safety in workplaces where industrial fans are used. These net covers provide reliable protection against accidental finger injuries and block debris from interfering with fan operation, ensuring a safe and efficient environment.

    Key Specifications:
    - Material: High-strength nylon or polyester netting
    - Design: Lightweight and flexible for compatibility with multiple fan sizes
    - Installation: Adjustable ties or clips for quick and secure fitting
    - Durability: UV-stabilized and resistant to wear and corrosion
    - Applications: Ideal for factories, workshops, warehouses, and commercial spaces
  `,
    additionalDetails: [
      "Material: Nylon or polyester netting with reinforced edges",
      "Sizes: Compatible with fan diameters from 18” to 48”",
      "Color Options: Available in black or white for visibility and aesthetics",
      "Maintenance: Washable and easy to clean for extended usability",
      "Warranty: 6 Months Limited",
    ],
  },
];

export const allProducts: Product[] = productsData.map((p) => ({
  ...p,
  specifications: p.specifications ?? p.features ?? [],
}));

export const featuredProducts = allProducts.filter((p) => p.featured);

export const categories: Category[] = [
  {
    id: "mats",
    name: "Industrial Mats",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    description: "Premium floor mats for industrial safety and comfort",
    productCount: allProducts.filter((p) => p.category === "Industrial Mats")
      .length,
  },
  {
    id: "hygiene",
    name: "Hygiene Products",
    image:
      "https://euronics.co.in/wp-content/uploads/2024/04/ES83AC-IMG1-1-jpg.webp",
    description: "Touchless dispensers and sanitization solutions",
    productCount: allProducts.filter((p) => p.category === "Hygiene Products")
      .length,
  },
  {
    id: "fire-safety",
    name: "Fire Safety",
    image:
      "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=400&h=300&fit=crop",
    description: "Complete fire protection equipment and systems",
    productCount: allProducts.filter((p) => p.category === "Fire Safety")
      .length,
  },
  {
    id: "lockout-tagout",
    name: "Lockout Tagout",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    description: "Safety systems to prevent accidental machine startup",
    productCount: allProducts.filter((p) => p.category === "Lockout Tagout")
      .length,
  },
  {
    id: "ladders",
    name: "Safety Ladders",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop",
    description: "FRP and aluminum ladders for safe access",
    productCount: allProducts.filter((p) => p.category === "Safety Ladders")
      .length,
  },
  {
    id: "automation",
    name: "Automation",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop",
    description: "Parking barriers, metal detectors, and more",
    productCount: allProducts.filter((p) => p.category === "Automation")
      .length,
  },
  {
    id: "safety-tools",
    name: "Safety Tools",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    description: "Non-sparking and electrical safety tools",
    productCount: allProducts.filter((p) => p.category === "Safety Tools")
      .length,
  },
  {
    id: "lighting",
    name: "Lighting",
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop",
    description: "Flameproof and industrial lighting solutions",
    productCount: allProducts.filter((p) => p.category === "Lighting").length,
  },
  {
    id: "waste-management",
    name: "Waste Management",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop",
    description: "Bins and waste disposal solutions",
    productCount: allProducts.filter((p) => p.category === "Waste Management")
      .length,
  },
  {
    id: "traffic-safety",
    name: "Traffic Safety Products",
    image:
      "https://unsplash.com/photos/a-yellow-and-red-street-sign-sitting-on-the-side-of-a-road-BH-skUQfXMs",
    description: "Speed bumps, mirrors, delineators, and dock bumpers.",
    productCount: allProducts.filter(
      (p) => p.category === "Traffic Safety Products"
    ).length,
  },
  {
    id: "first-aid",
    name: "First Aid Center",
    image:
      "https://www.pexels.com/photo/first-aid-kit-on-gray-background-5673523/?w=400&h=300&fit=crop",
    description: "Wheelchairs, examination tables, and medical supplies.",
    productCount: allProducts.filter((p) => p.category === "First Aid Center").length,
  }
  ,
  {
    id: "eye-wash-shower",
    name: "SS Eye Wash Shower",
    image:
      "https://images.unsplash.com/photo-1517420584480-1a1a5b8e9f29?w=400&h=300&fit=crop",
    description: "Emergency eye wash and shower stations.",
    productCount: allProducts.filter(
      (p) => p.category === "SS Eye Wash Shower"
    ).length,
  },
  {
    id: "gas-detector",
    name: "Online Gas Detector",
    image:
      "https://images.unsplash.com/photo-1621251912948-43d1a8f6d6c8?w=400&h=300&fit=crop",
    description: "Fixed and portable gas detection systems.",
    productCount: allProducts.filter(
      (p) => p.category === "Online Gas Detector"
    ).length,
  },
  {
    id: "industrial-fans",
    name: "Industrial Fan Wireness",
    image:
      "https://images.unsplash.com/photo-1518770660439-4452cd5f10b7?w=400&h=300&fit=crop",
    description: "High-efficiency industrial fans and safety covers.",
    productCount: allProducts.filter(
      (p) => p.category === "Industrial Fan Wireness"
    ).length,
  },
];

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  date: string;
}

export const galleryImages: GalleryImage[] = [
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
