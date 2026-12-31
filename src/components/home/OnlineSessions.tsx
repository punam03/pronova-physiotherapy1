import { Clock, Video, CalendarCheck, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const highlights = [
  "मान आणि पाठदुखीवर खास फोकस",
  "स्नायू मजबूत करा, वेदना दूर करा",
  "पूर्णपणे घरी बसून उपचार",
];

const OnlineSessions = () => {
  return (
    <section className="relative py-12 md:py-20 bg-primary overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-16 w-52 h-52 md:w-96 md:h-96 bg-primary-foreground/5 rounded-full" />
        <div className="absolute -bottom-28 -left-16 w-60 h-60 md:w-[26rem] md:h-[26rem] bg-accent/10 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            <span className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-3 py-1.5 mb-4 md:mb-5">
              <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent" />
              <span className="text-[10px] md:text-xs font-semibold text-primary-foreground uppercase tracking-wider">
                No Time? No Problem
              </span>
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-primary-foreground mb-3 md:mb-5 leading-tight">
              Neck or Back Pain Holding You Back?{" "}
              <span className="text-accent">Don't Let Time Be an Excuse!</span>
            </h2>

            <a
              href="https://api.whatsapp.com/send?phone=919373563983&text=Hi%2C%20I%27m%20interested%20in%20Online%20Physiotherapy%20Sessions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center bg-gradient-accent text-accent-foreground font-bold text-sm md:text-xl px-4 py-3 md:px-6 md:py-3.5 rounded-lg md:rounded-xl shadow-elevated hover:shadow-soft active:scale-[0.98] transition-all duration-200 mb-5 md:mb-7"
            >
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
              Online Sessions Starting Now!
            </a>

            <p className="text-sm md:text-lg font-semibold text-primary-foreground mb-1.5 md:mb-2">
              घरीच मिळवा मान आणि पाठदुखीपासून आराम!
            </p>

            <ul className="space-y-2 md:space-y-3 mb-6 md:mb-8">
              {highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-xs md:text-base text-primary-foreground/80">{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-lg md:rounded-xl px-4 py-2.5 md:px-5 md:py-3">
                <Video className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                <span className="text-xs md:text-sm font-semibold text-primary-foreground">30-Min Sessions</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-lg md:rounded-xl px-4 py-2.5 md:px-5 md:py-3">
                <CalendarCheck className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                <span className="text-xs md:text-sm font-semibold text-primary-foreground">4 Days a Week</span>
              </div>
            </div>

            <Button variant="accent" size="lg" asChild className="w-full sm:w-auto">
              <Link to="/#painsec" className="flex items-center justify-center gap-2">
                Book Now
              </Link>
            </Button>
          </div>

          {/* Right: Visual card */}
          <div className="relative">
            <div className="absolute -inset-2 md:-inset-3 bg-accent/20 rounded-2xl md:rounded-3xl blur-2xl" />
            <div className="relative bg-card rounded-xl md:rounded-2xl shadow-elevated p-6 md:p-10 text-center overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-accent opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />

              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-accent flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-soft">
                <Video className="w-8 h-8 md:w-10 md:h-10 text-accent-foreground" />
              </div>

              <h3 className="font-bold text-lg md:text-2xl text-foreground mb-2 md:mb-3">
                Physiotherapy From Home
              </h3>
              <p className="text-xs md:text-base text-muted-foreground mb-5 md:mb-7">
                Connect with our expert physiotherapist online and start your recovery journey without stepping out of your home.
              </p>

              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="bg-secondary rounded-lg md:rounded-xl py-3 md:py-4">
                  <p className="text-lg md:text-2xl font-bold text-primary">30 Min</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">Per Session</p>
                </div>
                <div className="bg-secondary rounded-lg md:rounded-xl py-3 md:py-4">
                  <p className="text-lg md:text-2xl font-bold text-primary">4 Days</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">Per Week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineSessions;