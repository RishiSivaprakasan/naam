import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '@/data/products';
import { cn } from '@/lib/utils';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // 🔥 Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 3000);

    return () => clearInterval(interval); // cleanup when unmounting
  }, []);

  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container-section">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
            Testimonials
          </span>
          <h2 className="section-heading">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="section-subheading mx-auto">
            Discover why companies trust us to deliver exceptional results and premium quality products.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="testimonial-card relative overflow-hidden">

            {/* Quote Icon */}
            <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
              <Quote className="h-8 w-8 text-accent" />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Quote Text */}
            <div className="relative">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={cn(
                    'transition-all duration-500',
                    currentIndex === index
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 absolute top-0 left-0 right-0 translate-x-8'
                  )}
                >
                  <blockquote className="text-xl lg:text-2xl font-medium text-foreground leading-relaxed mb-8">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent to-orange-400 flex items-center justify-center text-accent-foreground font-display font-bold text-xl">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-foreground">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls & Indicators */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goToPrev}
              className="w-12 h-12 rounded-full border-2 border-border hover:border-accent hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    currentIndex === index ? 'w-8 bg-accent' : 'w-2 bg-border hover:bg-muted-foreground'
                  )}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full border-2 border-border hover:border-accent hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
