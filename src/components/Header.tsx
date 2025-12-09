import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { navLinks } from '@/data/products';
import { cn } from '@/lib/utils';
import logo from '@/images/naamlogo.jpg'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const count = JSON.parse(localStorage.getItem("cartItems") || "[]").length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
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
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-300">
                  <img
                    src={logo}
                    alt="NAAM HSE India logo"
                    className="w-12 h-12 object-contain rounded-lg bg-white"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-foreground tracking-tight">
                  NAAM
                </span>
                <span className="text-xs text-muted-foreground -mt-1">
                  HSE India
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    'nav-link py-2',
                    isActive(link.href) && 'nav-link-active'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => navigate('/cart')}
                className="btn-primary relative"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className='ml-2'>Cart</span>
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {count}
                  </span>
                )}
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
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  'block w-full text-left px-4 py-3 rounded-lg transition-colors',
                  isActive(link.href)
                    ? 'bg-accent/10 text-accent font-medium'
                    : 'hover:bg-secondary'
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate("/cart");
                }}
                className="btn-primary w-full text-center relative"
              >
                Cart
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
