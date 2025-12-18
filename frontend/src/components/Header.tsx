import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, Moon, Sun } from 'lucide-react';
import { navLinks } from '@/data/products';
import { cn } from '@/lib/utils';
import logo from '@/images/naamlogo.jpg';
import { useTheme } from '@/context/ThemeContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [count, setCount] = useState<number>(0);

  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const { theme, toggleTheme } = useTheme();

  // Read cart count safely (guard for SSR)
  useEffect(() => {
    try {
      const items = JSON.parse(localStorage.getItem('cartItems') || '[]');
      setCount(Array.isArray(items) ? items.length : 0);
    } catch {
      setCount(0);
    }

    // allow other parts of app to broadcast cart updates by dispatching a custom event:
    // window.dispatchEvent(new CustomEvent('cartUpdated'));
    const onCartUpdated = () => {
      try {
        const items = JSON.parse(localStorage.getItem('cartItems') || '[]');
        setCount(Array.isArray(items) ? items.length : 0);
      } catch {
        setCount(0);
      }
    };

    window.addEventListener('storage', onCartUpdated); // cross-tab
    window.addEventListener('cartUpdated', onCartUpdated as EventListener);
    return () => {
      window.removeEventListener('storage', onCartUpdated);
      window.removeEventListener('cartUpdated', onCartUpdated as EventListener);
    };
  }, []);

  // scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // close on escape and click outside
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (isMenuOpen && menuRef.current && !menuRef.current.contains(target) && btnRef.current && !btnRef.current.contains(target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [isMenuOpen]);

  // move focus into menu when opened (mobile)
  useEffect(() => {
    if (isMenuOpen) {
      // focus first focusable element inside menu
      const first = menuRef.current?.querySelector<HTMLElement>('a, button, [tabindex]:not([tabindex="-1"])');
      first?.focus();
    } else {
      // return focus to menu button
      btnRef.current?.focus();
    }
  }, [isMenuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-[60] transition-all duration-300',
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-background'
      )}
      role="banner"
    >
      <div className="container-section">
        <nav
          className="flex items-center justify-between h-20"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setIsMenuOpen(false)}>
            <div className="relative">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-glow transition-shadow duration-300">
                <img
                  src={logo}
                  alt="NAAM HSE India logo"
                  className="w-12 h-12 object-contain rounded-lg bg-white"
                />
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-2xl text-foreground tracking-tight truncate">
                NAAM
              </span>
              <span className="text-xs text-muted-foreground -mt-1 truncate">
                HSE India
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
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

          {/* Desktop CTA + Theme toggle */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => navigate('/cart')}
              className="btn-primary relative flex items-center gap-2"
              aria-label="Go to cart"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="ml-1 hidden sm:inline">Cart</span>
              {count > 0 && (
                <span
                  className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center"
                  aria-live="polite"
                >
                  {count}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={btnRef}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setIsMenuOpen((s) => !s)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation - overlay panel */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={cn(
          'lg:hidden fixed inset-x-0 top-[var(--header-height,5rem)] z-50 transform-gpu transition-all duration-300 ease-in-out',
          isMenuOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-3 opacity-0 pointer-events-none'
        )}
        style={{ willChange: 'transform, opacity' }}
        aria-hidden={!isMenuOpen}
      >
        <div className="bg-background border-t border-border shadow-lg">
          <div className="container-section py-4 space-y-3">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    'block w-full text-left px-4 py-3 rounded-lg text-base leading-6 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
                    isActive(link.href)
                      ? 'bg-accent/10 text-accent font-medium'
                      : 'hover:bg-secondary'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Theme toggle */}
            <div className="pt-2 flex items-center justify-between px-4">
              <span className="text-sm text-muted-foreground">Theme</span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
                aria-label="Toggle theme"
                type="button"
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>

            <div className="pt-4 border-t border-border">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate('/cart');
                }}
                className="btn-primary w-full text-center relative py-3"
              >
                <div className="flex items-center justify-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Cart</span>
                </div>
                {count > 0 && (
                  <span
                    className="absolute -top-2 -right-3 bg-accent text-accent-foreground rounded-full text-xs w-5 h-5 flex items-center justify-center"
                    aria-live="polite"
                  >
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
