import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { navLinks } from '@/data/products';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navLinks.map(link => link.href.replace('#', ''));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary text-primary-foreground py-2">
        <div className="container-section flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@naamhseind.com" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Mail className="h-4 w-4" />
              <span>info@naamhseind.com</span>
            </a>
          </div>
          <p className="text-primary-foreground/80">Your Trusted Partner in Industrial Safety Solutions</p>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-md'
            : 'bg-background'
        )}
      >
        <div className="container-section">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}>
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-300">
                  <span className="text-accent-foreground font-display font-bold text-xl">N</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-foreground tracking-tight">NAAM</span>
                <span className="text-xs text-muted-foreground -mt-1">HSE India</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className={cn(
                    'nav-link py-2',
                    activeSection === link.href.replace('#', '') && 'nav-link-active'
                  )}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary"
              >
                Get a Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            'lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg transition-all duration-300 overflow-hidden',
            isMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="container-section py-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className={cn(
                  'block w-full text-left px-4 py-3 rounded-lg transition-colors',
                  activeSection === link.href.replace('#', '')
                    ? 'bg-accent/10 text-accent font-medium'
                    : 'hover:bg-secondary'
                )}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-border">
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-primary w-full"
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
