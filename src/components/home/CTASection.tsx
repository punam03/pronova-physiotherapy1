import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Phone, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-12 md:py-16 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-48 h-48 md:w-72 md:h-72 bg-primary-foreground rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary-foreground rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 md:mb-6">
            Ready to Start Your Recovery Journey?
          </h2>
          <p className="text-sm md:text-lg text-primary-foreground/80 mb-8 md:mb-10 max-w-2xl mx-auto">
            Book your appointment today and take the first step towards a pain-free, 
            active life. Our expert team is ready to help you heal.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Button variant="accent" size="xl" asChild className="w-full sm:w-auto">
              <Link to="/#painsec" className="flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button 
              size="xl" 
              asChild
              className="w-full sm:w-auto bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/30 hover:bg-primary-foreground/20"
            >
              <a href="tel:+919373563983" className="flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call +91 93735 63983
              </a>
            </Button>
          </div>

          {/* Opening Hours */}
          <p className="mt-6 md:mt-8 text-primary-foreground/70 text-xs md:text-sm">
            Open all days: 10 AM – 9 PM | Walk-ins welcome
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
