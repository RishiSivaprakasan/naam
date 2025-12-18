// src/components/Footer.tsx
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
} from "lucide-react";
import { navLinks, contactInfo } from "@/data/products";
import logo from "@/images/naamlogo.jpg";
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Category } from "@/data/products";

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string) || "http://localhost:5000";

const Footer = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchCategories = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_BASE}/api/categories`, { signal });
        if (!res.ok) {
          throw new Error(`Failed to fetch categories: ${res.status}`);
        }
        const data = await res.json();

        // Attempt to support various response shapes:
        // - { data: [...] }
        // - [...] directly
        const list: any[] = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];

        // Normalize to Category[] (best-effort)
        const normalized = list.map((c) => {
          if (!c) return null;
          if (typeof c === "string") return { id: c, name: c, slug: c };
          if (typeof c === "object") {
            return {
              id: c.id ?? c._id ?? String(c.name ?? c.slug ?? ""),
              name: c.name ?? c.title ?? String(c.slug ?? c.id ?? ""),
              slug: c.slug ?? String(c.name ?? c.id ?? ""),
            };
          }
          return null;
        }).filter(Boolean) as Category[];

        setCategories(normalized);
      } catch (err: any) {
        if (err?.name === "AbortError") return;
        console.error("Error fetching categories:", err);
        setError("Unable to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-section py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <Link
                  to="/admin/dashboard"
                  className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center hover:opacity-90 transition"
                >
                  <img
                    src={logo}
                    alt="NAAM HSE India logo"
                    className="w-12 h-12 object-contain rounded-lg bg-white"
                  />
                </Link>
              </div>
              <div>
                <span className="font-display font-bold text-2xl">NAAM</span>
                <p className="text-xs text-primary-foreground/60 -mt-1">
                  HSE India
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              NAAM HSE India is your trusted partner for industrial safety,
              hygiene, and automation products. We deliver quality solutions
              that protect your workforce and enhance productivity.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories (fetched) */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">
              Categories
            </h4>

            {loading ? (
              <div className="text-sm text-primary-foreground/60">Loading...</div>
            ) : error ? (
              <div className="text-sm text-destructive">{error}</div>
            ) : categories.length === 0 ? (
              <div className="text-sm text-primary-foreground/60">No categories.</div>
            ) : (
              <ul className="space-y-3">
                {categories.map((cat) => {
                  const id = String(cat.id ?? "");
                  const name =
                    (cat as any).name ??
                    (cat as any).slug ??
                    String(cat.id) ??
                    "Category";

                  return (
                    <li key={id}>
                      <Link
                        to={`/products?category=${encodeURIComponent(id)}`}
                        className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                      >
                        {name}
                      </Link>
                    </li>
                  );
                })}
              </ul>

            )}
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  {contactInfo.address}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                >
                  <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                  {contactInfo.phone}
                </a>
              </li>
              {contactInfo.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors text-sm"
                  >
                    <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-section py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} NAAM HSE India. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/60">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-accent text-accent-foreground shadow-lg flex items-center justify-center hover:shadow-xl hover:scale-110 transition-all z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
};

export default Footer;
