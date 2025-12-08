import { CheckCircle, Target, Eye, Award } from 'lucide-react';

const features = [
  "Premium quality industrial products",
  "15+ years of industry experience",
  "ISO certified manufacturing",
  "Pan-India delivery network",
  "Expert technical consultation",
  "After-sales support & warranty",
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                About NAAM HSE India
              </span>
              <h2 className="section-heading">
                Your Trusted Partner in{' '}
                <span className="gradient-text">Industrial Safety</span>
              </h2>
              <p className="section-subheading">
                NAAM HSE India is a leading supplier of industrial safety, hygiene, and automation products. 
                We are committed to providing high-quality solutions that meet international standards and 
                ensure workplace safety across industries.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary">
              Learn More About Us
            </button>
          </div>

          {/* Right Content - Values Cards */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Target className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    To provide innovative safety solutions that protect lives and enhance workplace efficiency.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-primary text-primary-foreground shadow-lg">
                  <div className="w-14 h-14 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-4">
                    <Award className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">Quality First</h3>
                  <p className="text-sm text-primary-foreground/70">
                    ISO certified products meeting international safety standards.
                  </p>
                </div>
              </div>
              <div className="space-y-6 mt-12">
                <div className="p-6 rounded-2xl bg-accent text-accent-foreground shadow-lg">
                  <div className="w-14 h-14 rounded-xl bg-accent-foreground/20 flex items-center justify-center mb-4">
                    <Eye className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">Our Vision</h3>
                  <p className="text-sm text-accent-foreground/80">
                    To become India's most trusted industrial safety partner.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow">
                  <div className="text-4xl font-display font-bold text-accent mb-2">15+</div>
                  <p className="text-sm text-muted-foreground">
                    Years of excellence in industrial safety solutions
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
