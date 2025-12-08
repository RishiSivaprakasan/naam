import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { heroSlides } from '@/data/products';
import { cn } from '@/lib/utils';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      goToNextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  const goToNextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToPrevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-screen overflow-hidden bg-primary">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Content */}
      <div className="relative container-section h-full min-h-[90vh] lg:min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-0">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent border border-accent/30">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium">Industrial Safety Solutions</span>
            </div>

            <div className="space-y-4">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={cn(
                    'transition-all duration-500',
                    currentSlide === index
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 absolute pointer-events-none'
                  )}
                >
                  <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-primary-foreground leading-tight">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i}>
                        {i === slide.title.split(' ').length - 1 ? (
                          <span className="text-accent">{word}</span>
                        ) : (
                          word + ' '
                        )}
                      </span>
                    ))}
                  </h1>
                  <p className="mt-6 text-lg md:text-xl text-primary-foreground/70 max-w-xl mx-auto lg:mx-0">
                    {slide.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn-hero group">
                {heroSlides[currentSlide].cta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="inline-flex items-center justify-center rounded-lg border-2 border-primary-foreground/30 bg-transparent px-8 py-4 text-base font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary-foreground/10 hover:border-primary-foreground/50">
                View Catalog
              </button>
            </div>

            {/* Stats Preview */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/10">
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-display font-bold text-accent">500+</p>
                <p className="text-sm text-primary-foreground/60 mt-1">Products</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-display font-bold text-accent">15+</p>
                <p className="text-sm text-primary-foreground/60 mt-1">Years</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-display font-bold text-accent">24/7</p>
                <p className="text-sm text-primary-foreground/60 mt-1">Support</p>
              </div>
            </div>
          </div>

          {/* Decorative Element */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-[500px] h-[500px]">
              {/* Animated Rings */}
              <div className="absolute inset-0 rounded-full border-2 border-accent/20 animate-pulse" />
              <div className="absolute inset-8 rounded-full border-2 border-accent/30 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="absolute inset-16 rounded-full border-2 border-accent/40 animate-pulse" style={{ animationDelay: '1s' }} />
              
              {/* Center Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center shadow-glow animate-float">
                  <span className="text-accent-foreground font-display font-bold text-7xl">N</span>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-10 right-10 w-20 h-20 rounded-2xl bg-accent/20 backdrop-blur-sm flex items-center justify-center animate-float" style={{ animationDelay: '0.3s' }}>
                <span className="text-3xl">🛡️</span>
              </div>
              <div className="absolute bottom-20 left-0 w-16 h-16 rounded-xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center animate-float" style={{ animationDelay: '0.6s' }}>
                <span className="text-2xl">🔧</span>
              </div>
              <div className="absolute top-1/2 right-0 w-14 h-14 rounded-lg bg-accent/30 backdrop-blur-sm flex items-center justify-center animate-float" style={{ animationDelay: '0.9s' }}>
                <span className="text-xl">🏭</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Controls */}
      <div className="absolute bottom-8 left-0 right-0">
        <div className="container-section flex items-center justify-between">
          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={goToPrevSlide}
              className="w-12 h-12 rounded-full border-2 border-primary-foreground/30 flex items-center justify-center text-primary-foreground/70 hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goToNextSlide}
              className="w-12 h-12 rounded-full border-2 border-primary-foreground/30 flex items-center justify-center text-primary-foreground/70 hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center gap-3">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  currentSlide === index
                    ? 'w-8 bg-accent'
                    : 'w-2 bg-primary-foreground/30 hover:bg-primary-foreground/50'
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
