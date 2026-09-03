import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Logo from "@/components/Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-10 md:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 space-y-3 md:space-y-4">
            <Link to="/" className="flex items-center gap-2 md:gap-3 hover:opacity-90 transition-opacity">
              <Logo size="lg" />
              <div className="flex flex-col">
                <span className="font-bold text-base md:text-lg leading-tight">Pro Nova</span>
                <span className="text-[10px] md:text-xs opacity-70">Physiotherapy</span>
              </div>
            </Link>

            <p className="text-xs md:text-sm opacity-80 leading-relaxed">
              Restoring Movement. Relieving Pain. Improving Life. Safe and effective physiotherapy care in Pune.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm md:text-lg mb-3 md:mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2 md:space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "About Us", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs md:text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm md:text-lg mb-3 md:mb-4">
              Our Services
            </h4>

            <ul className="space-y-2 md:space-y-3">
              {[
                "Paralysis & Nerve Rehab",
                "Sports Injuries",
                "Joint & Pain Management",
                "Post-Fracture Rehab",
                "Bone & Muscle Strengthening",
              ].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-xs md:text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-semibold text-sm md:text-lg mb-3 md:mb-4">
              Contact Us
            </h4>

            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2 md:gap-3">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-accent mt-0.5 shrink-0" />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=1st+Floor+Kadmbari+Society+Petrol+Pump+Road+opp+ICICI+ATM+next+to+Siddhivinayak+Wadapav+Center+Shitole+Nagar+Old+Sangvi+Pune+411027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs md:text-sm opacity-80 hover:opacity-100 hover:text-accent transition-all"
                >
                  1st Floor, Kadmbari Society, Petrol Pump Road, opp. ICICI ATM,
                  next to Siddhivinayak Wadapav Center, Shitole Nagar, Old
                  Sangvi, Pune, Pimpri-Chinchwad, Maharashtra 411027, India.
                </a>
              </li>

              <li className="flex items-center gap-2 md:gap-3">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-accent shrink-0" />

                <a
                  href="tel:+919373563983"
                  className="text-xs md:text-sm opacity-80 hover:opacity-100 transition-opacity"
                >
                  +91 93735 63983
                </a>
              </li>

              <li className="flex items-center gap-2 md:gap-3">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-accent shrink-0" />

                <a
                  href="mailto:pronovaphysio@gmail.com"
                  className="text-xs md:text-sm opacity-80 hover:opacity-100 transition-opacity break-all"
                >
                  pronovaphysio@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-2 md:gap-3">
                <Clock className="w-4 h-4 md:w-5 md:h-5 text-accent mt-0.5 shrink-0" />

                <span className="text-xs md:text-sm opacity-80">
                  Mon-Sat: 10 AM – 9 PM | Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-xs md:text-sm opacity-70">
            © {currentYear} Pro Nova Physiotherapy — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;