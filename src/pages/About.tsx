import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/home/CTASection";
import { Target, Eye, Heart, BookOpen, Award, RefreshCw } from "lucide-react";
import aboutImage from "@/assets/about-clinic.jpg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We listen, understand, and care for every patient.",
  },
  {
    icon: Award,
    title: "Expertise",
    description: "We use safe, proven physiotherapy techniques.",
  },
  {
    icon: BookOpen,
    title: "Honesty",
    description: "Clear communication and transparent treatment.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description: "We keep learning to give better care every day.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-10 md:pt-32 md:pb-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-accent font-semibold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">
                About Us
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
                Healing With Care. Recovery With Confidence.
              </h1>
              <p className="text-sm md:text-lg text-muted-foreground">
                At Pro Nova Physiotherapy, we focus on helping patients live pain-free and move confidently in their daily life.
              </p>
            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="py-10 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
              {/* Image */}
              <div className="relative order-2 lg:order-1">
                <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={aboutImage}
                    alt="Pro Nova Physiotherapy clinic"
                    className="w-full h-[250px] sm:h-[350px] md:h-[500px] object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <h2 className="text-xl md:text-3xl font-bold text-foreground mb-4 md:mb-6">
                  We Treat the Root Cause — Not Just the Symptoms
                </h2>
                <div className="space-y-3 md:space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  <p>
                    At Pro Nova Physiotherapy, we focus on helping patients live pain-free 
                    and move confidently in their daily life.
                  </p>
                  <p className="font-medium text-foreground">Our clinic specializes in:</p>
                  <ul className="space-y-2 ml-2 md:ml-4">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent shrink-0" />
                      Pain management
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent shrink-0" />
                      Neurological rehabilitation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent shrink-0" />
                      Sports and injury recovery
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-accent shrink-0" />
                      Muscle and joint strengthening
                    </li>
                  </ul>
                  <p>
                    We provide one-to-one attention and customized treatment for every patient.
                  </p>
                </div>

                {/* Mission & Vision */}
                <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-6">
                  <div className="bg-secondary rounded-lg md:rounded-xl p-4 md:p-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 md:mb-4">
                      <Target className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-foreground mb-1 md:mb-2">Our Mission</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      To help people move without pain and live an active, healthy life.
                    </p>
                  </div>
                  <div className="bg-secondary rounded-lg md:rounded-xl p-4 md:p-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3 md:mb-4">
                      <Eye className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-foreground mb-1 md:mb-2">Our Vision</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      To become Pune's most trusted physiotherapy and rehabilitation clinic.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-10 md:py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-8 md:mb-16">
              <span className="inline-block text-accent font-semibold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">
                Our Values
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-foreground">
                What We Stand For
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card rounded-xl md:rounded-2xl p-4 md:p-8 text-center shadow-card hover:shadow-elevated transition-all duration-300"
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-3 md:mb-6">
                    <value.icon className="w-5 h-5 md:w-8 md:h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-sm md:text-lg text-foreground mb-1 md:mb-3">{value.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
