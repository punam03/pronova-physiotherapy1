import BodyMap from "@/components/BodyMap";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import { 
  Brain, 
  Bone, 
  Dumbbell, 
  Stethoscope, 
  ShieldPlus,
  Flame,
  ChevronRight,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const serviceCategories = [
  {
    icon: Brain,
    title: "Paralysis & Nerve Conditions",
    color: "from-primary to-primary-light",
    items: [
      "Paralysis",
      "Paralysis after spinal cord injury",
      "Bell's palsy / Facial palsy",
      "Nerve weakness and movement difficulty",
    ],
  },
  {
    icon: Bone,
    title: "Bone & Muscle Strengthening",
    color: "from-accent to-accent-light",
    items: [
      "Strengthening of bones and muscles",
      "Muscle weakness and stiffness",
      "Body imbalance and poor posture",
    ],
  },
  {
    icon: Dumbbell,
    title: "Sports & Injury Care",
    color: "from-primary to-primary-light",
    items: [
      "Sports injuries",
      "Muscle strain and ligament injury",
      "Rehabilitation after sports surgery",
    ],
  },
  {
    icon: Stethoscope,
    title: "Joint & Pain Management",
    color: "from-accent to-accent-light",
    items: [
      "Painful knees",
      "Shoulder pain",
      "Back pain",
      "Neck pain",
      "Elbow pain",
      "Heel pain",
    ],
  },
  {
    icon: ShieldPlus,
    title: "Post-Fracture Rehabilitation",
    color: "from-primary to-primary-light",
    items: [
      "Exercises after fracture",
      "Stiffness after plaster (cast) removal",
      "Regaining movement and strength",
    ],
  },
  {
    icon: Flame,
    title: "Chronic & Daily Pain Problems",
    color: "from-accent to-accent-light",
    items: [
      "Long-term body pain",
      "Work-related pain",
      "Joint stiffness and fatigue",
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <BodyMap className="pt-24 md:pt-36" />

        <section className="pt-24 pb-10 md:pt-36 md:pb-20 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 md:w-96 md:h-96 bg-primary-foreground/5 rounded-full" />
            <div className="absolute -bottom-32 -left-20 w-52 h-52 md:w-[28rem] md:h-[28rem] bg-accent/10 rounded-full" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-3 py-1.5 mb-4 md:mb-5">
                <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[10px] md:text-xs font-semibold text-primary-foreground uppercase tracking-wider">Our Services</span>
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-primary-foreground mb-3 md:mb-6 leading-tight">
                Conditions We <span className="text-accent">Treat</span>
              </h1>
              <p className="text-xs md:text-lg text-primary-foreground/80 max-w-xl mx-auto">
                At Pro Nova Physiotherapy, we treat the following conditions with personalized care and guided exercises.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-10 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-8">
              {serviceCategories.map((category) => (
                <div
                  key={category.title}
                  className="group bg-card rounded-xl md:rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
                >
                  {/* Card Header */}
                  <div className={`bg-gradient-to-r ${category.color} p-4 md:p-6 flex items-center gap-3 md:gap-4`}>
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                      <category.icon className="w-5 h-5 md:w-7 md:h-7 text-primary-foreground" />
                    </div>
                    <h2 className="text-base md:text-xl font-bold text-primary-foreground leading-snug">
                      {category.title}
                    </h2>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 md:p-6">
                    <ul className="space-y-2.5 md:space-y-3">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 md:gap-3 group/item">
                          <span className="flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-md md:rounded-lg bg-accent/10 shrink-0 group-hover/item:bg-accent/20 transition-colors">
                            <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent" />
                          </span>
                          <span className="text-xs md:text-base text-muted-foreground group-hover/item:text-foreground transition-colors">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-10 md:mt-16 text-center">
              <p className="text-muted-foreground mb-4 md:mb-6 text-xs md:text-base">
                Don't see your condition? We treat many more. Get in touch for a consultation.
              </p>
              <Button variant="accent" size="lg" asChild className="w-full sm:w-auto">
                <Link to="/#painsec" className="flex items-center justify-center gap-2">
                  Book Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
