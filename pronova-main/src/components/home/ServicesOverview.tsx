import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Bone, 
  Dumbbell, 
  Activity, 
  Hand,
  Zap,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Paralysis & Nerve Conditions",
    description: "Specialized recovery programs for paralysis, spinal cord injuries, Bell's palsy, and nerve-related weakness to help restore movement and independence.",
  },
  {
    icon: Bone,
    title: "Bone & Muscle Strengthening",
    description: "Targeted exercises and therapies to rebuild bone density, improve muscle strength, correct posture imbalances, and reduce stiffness.",
  },
  {
    icon: Dumbbell,
    title: "Sports & Injury Care",
    description: "Get back in the game with expert care for sports injuries, muscle strains, ligament tears, and guided post-surgery rehabilitation.",
  },
  {
    icon: Activity,
    title: "Joint & Pain Management",
    description: "Effective relief for persistent knee, shoulder, back, neck, elbow, and heel pain using proven manual therapy and exercise protocols.",
  },
  {
    icon: Hand,
    title: "Post-Fracture Rehabilitation",
    description: "Regain full mobility after fractures with guided exercises to overcome stiffness from cast removal and restore range of motion.",
  },
  {
    icon: Zap,
    title: "Chronic & Daily Pain",
    description: "Comprehensive treatment for long-term body pain, desk-job related discomfort, joint fatigue, and recurring stiffness that limits your daily life.",
  },
];

const ServicesOverview = () => {
  return (
    <section className="py-12 md:py-16 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="inline-block text-accent font-semibold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">
            What We Help With
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
            Conditions We Treat
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            We treat people of all ages — children, adults, and seniors — with pain, weakness, injury, or movement problems.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-xl md:rounded-2xl p-5 md:p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-secondary flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-5 h-5 md:w-7 md:h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-semibold text-base md:text-lg text-foreground mb-1.5 md:mb-2">
                {service.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8 md:mt-12">
          <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
            <Link to="/services" className="flex items-center justify-center gap-2">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
