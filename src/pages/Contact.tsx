import { useState } from "react";
import emailjs from "@emailjs/browser";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    content: "+91 93735 63983",
    href: "tel:+919373563983",
  },
  {
    icon: Mail,
    title: "Email",
    content: "pronovaphysio@gmail.com",
    href: "mailto:pronovaphysio@gmail.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "Mon-Sat: 10 AM – 9 PM",
    subtext: "Sunday: Closed",
  },
  {
    icon: MapPin,
    title: "Address",
    content: "1st Floor, Kadmbari Society, Petrol Pump Road, opp. ICICI ATM, next to Siddhivinayak Wadapav Center, Shitole Nagar, Old Sangvi, Pune, Pimpri-Chinchwad, Maharashtra 411027, India",
    href: "https://www.google.com/maps/dir//Shop+no.+3,+Khamkar+Garden+Society,+opposite+to+Bhagvan+Mahavir+Swami+Udyan+Dolphin+Chowk,+Chaitraban,+Rajiv+Gandhi+Nagar,+Bibwewadi,+Pune,+Maharashtra+411037",
  },
];

const faqs = [
  {
    question: "Do I need a doctor's referral to visit?",
    answer: "No, you can book directly without a referral.",
  },
  {
    question: "How long is a typical session?",
    answer: "Usually 30–45 minutes depending on the treatment.",
  },
  {
    question: "Do you offer home physiotherapy?",
    answer: "Yes, we offer home visits upon request.",
  },
  {
    question: "What should I wear for a session?",
    answer: "Comfortable, stretchable clothing is recommended.",
  },
];

   const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    help: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.help ? `Help needed: ${formData.help}\n\n${formData.message}` : formData.message,
    };

    // Send email to clinic
    emailjs
      .send(
        "service_yo254n5",
        "template_5khi4hd",
        templateParams,
        "68CVTnHX87RJY0tyx"
      )
      .then(() => {
        // Auto reply to user
        emailjs.send(
          "service_yo254n5",
          "template_hmx3twz",
          templateParams,
          "68CVTnHX87RJY0tyx"
        );

        toast({
          title: "Message Sent!",
          description: "We'll get back to you as soon as possible.",
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      })
      .catch((error) => {
        console.error("Email error:", error);

        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
        });
      });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-8 md:pt-32 md:pb-10 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-primary font-semibold text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3">
                Contact Us
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 md:mb-4">
                Get in Touch
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                We're here to help you recover, move better, and feel stronger.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Contact Cards */}
        <section className="py-6 md:py-8 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 p-3 md:p-4 bg-card rounded-lg md:rounded-xl shadow-card">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <info.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-xs md:text-sm text-foreground">{info.title}</h3>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-xs md:text-sm text-primary hover:underline break-words"
                        target={info.title === "Address" ? "_blank" : undefined}
                        rel={info.title === "Address" ? "noopener noreferrer" : undefined}
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-xs md:text-sm text-muted-foreground">{info.content}</p>
                    )}
                    {info.subtext && (
                      <p className="text-[10px] md:text-xs text-muted-foreground">{info.subtext}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form + WhatsApp */}
        <section className="py-8 md:py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-5 gap-6 md:gap-10">
              {/* Contact Form */}
              <div className="lg:col-span-3">
                <h2 className="text-lg md:text-2xl font-bold text-foreground mb-4 md:mb-6">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs md:text-sm font-medium text-foreground mb-1 md:mb-1.5">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs md:text-sm font-medium text-foreground mb-1 md:mb-1.5">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs md:text-sm font-medium text-foreground mb-1 md:mb-1.5">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="help" className="block text-sm font-medium text-foreground mb-2">What do you need help with?</label>
                    <select id="help" value={formData.help} onChange={(e) => setFormData({ ...formData, help: e.target.value })}
                      className="w-full h-11 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="">Select...</option>
                      <option>Back pain / Sciatica</option>
                      <option>Neck pain</option>
                      <option>Shoulder pain</option>
                      <option>Knee pain</option>
                      <option>Ankle / Heel pain</option>
                      <option>Post-surgery rehab</option>
                      <option>Sports injury</option>
                      <option>Senior care</option>
                      <option>Posture correction</option>
                      <option>Other / not sure</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs md:text-sm font-medium text-foreground mb-1 md:mb-1.5">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your condition or query..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      className="text-sm"
                    />
                  </div>
                  <Button type="submit" variant="accent" size="lg" className="w-full">
                    <Send className="w-4 h-4 md:w-5 md:h-5" />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* WhatsApp + Quick Actions */}
              <div className="lg:col-span-2 space-y-4 md:space-y-6">
                <div className="bg-secondary rounded-lg md:rounded-xl p-4 md:p-6">
                  <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm md:text-base text-foreground">WhatsApp Us</h3>
                      <p className="text-xs md:text-sm text-muted-foreground">Get quick responses</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full text-sm" asChild>
                    <a
                      href="https://api.whatsapp.com/send?phone=919373563983"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Start WhatsApp Chat
                    </a>
                  </Button>
                </div>

                <div className="bg-card rounded-lg md:rounded-xl p-4 md:p-6 shadow-card">
                  <h3 className="font-semibold text-sm md:text-base text-foreground mb-2 md:mb-3">Quick Actions</h3>
                  <div className="space-y-2 md:space-y-3">
                    <Button variant="outline" className="w-full justify-start text-sm" asChild>
                      <a href="tel:+919373563983" className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" />
                        Call +91 93735 63983
                      </a>
                    </Button>
                    <Button variant="outline" className="w-full justify-start text-sm" asChild>
                      <a href="mailto:pronovaphysio@gmail.com" className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        Email Us
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-8 md:py-12 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-6 md:mb-8">
                <span className="inline-block text-primary font-semibold text-xs md:text-sm uppercase tracking-wider mb-2">
                  FAQ
                </span>
                <h2 className="text-xl md:text-3xl font-bold text-foreground">
                  Frequently Asked Questions
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-2 md:space-y-3">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="bg-card rounded-lg md:rounded-xl shadow-card border-none px-4 md:px-6"
                  >
                    <AccordionTrigger className="text-foreground font-semibold text-left text-sm md:text-base hover:no-underline py-3 md:py-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-xs md:text-base pb-3 md:pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
