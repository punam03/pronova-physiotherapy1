import { Award, Clock, Target, HeartHandshake, UserCheck } from "lucide-react";
import whyChooseImage from "@/assets/why-choose-us.jpg";

const features = [
  {
    icon: Award,
    title: "Experienced & Certified",
    description: "Experienced & certified physiotherapists with specialized training.",
  },
  {
    icon: Target,
    title: "Personal Treatment",
    description: "Personal treatment plan customized for every patient.",
  },
  {
    icon: HeartHandshake,
    title: "Modern & Gentle Care",
    description: "Modern techniques with gentle, compassionate care.",
  },
  {
    icon: Clock,
    title: "Open Daily 10 AM – 9 PM",
    description: "Extended hours so quality care is accessible when you need it.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Image - shown after content on mobile */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-elevated">
              <img
                src={whyChooseImage}
                alt="Professional physiotherapy treatment"
                className="w-full h-[280px] sm:h-[350px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-4 right-2 md:-bottom-6 md:-right-6 bg-card rounded-xl p-4 md:p-6 shadow-elevated max-w-[200px] md:max-w-xs">
              <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-accent flex items-center justify-center">
                  <UserCheck className="w-4 h-4 md:w-5 md:h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base text-foreground">5,000+</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">Patients Treated</p>
                </div>
              </div>
              <div className="flex gap-0.5 md:gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-3 h-3 md:w-4 md:h-4 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-accent font-semibold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">
              Why Choose Us
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
              Your Recovery Starts With Care
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8 leading-relaxed">
              We believe healing is not only about exercises — it's about understanding your pain, 
              your body, and your daily life. At Pro Nova Physiotherapy, we provide holistic and 
              compassionate care to restore your strength, confidence, and independence.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm md:text-base text-foreground mb-0.5 md:mb-1">{feature.title}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
