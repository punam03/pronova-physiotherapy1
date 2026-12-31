import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Calendar, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/75 to-foreground/50 md:to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 pt-24 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm rounded-full px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6 animate-fade-up">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-primary-foreground">Your Movement. Our Mission.</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4 md:mb-6 animate-fade-up stagger-1">
            Restoring <span className="text-accent">Movement</span>. Relieving Pain.{" "}
            Improving <span className="text-accent">Life</span>.
          </h1>

          {/* Subheading */}
          <p className="text-base md:text-xl text-primary-foreground/80 mb-3 md:mb-4 max-w-2xl animate-fade-up stagger-2">
            At Pro Nova Physiotherapy, we help you move better, reduce pain, and return to your normal life through safe and effective physiotherapy treatment.
          </p>
          <p className="text-sm md:text-base text-primary-foreground/70 mb-6 md:mb-8 max-w-2xl animate-fade-up stagger-2">
            Whether you are suffering from pain, weakness, injury, or paralysis — we are here to support your recovery.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-up stagger-3">
            <Button variant="accent" size="lg" asChild className="w-full sm:w-auto">
              <Link to="/#painsec" className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="lg" asChild className="w-full sm:w-auto">
              <a href="tel:+919373563983" className="flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-8 md:mt-12 flex flex-wrap gap-6 md:gap-8 animate-fade-up stagger-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-xl md:text-2xl font-bold text-accent">5+</span>
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-primary-foreground">Years</p>
                <p className="text-[10px] md:text-xs text-primary-foreground/70">Experience</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-xl md:text-2xl font-bold text-accent">5K+</span>
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-primary-foreground">Happy</p>
                <p className="text-[10px] md:text-xs text-primary-foreground/70">Patients</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-xl md:text-2xl font-bold text-accent">10</span>
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-primary-foreground">Hours</p>
                <p className="text-[10px] md:text-xs text-primary-foreground/70">Daily Care</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
