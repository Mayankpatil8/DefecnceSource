import { Link } from "react-router-dom";
import { Shield, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-navy text-primary-foreground">
    <div className="container mx-auto px-4 lg:px-8 py-16">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="h-7 w-7 text-gold" />
            <span className="font-heading text-lg font-bold">DefenceSource</span>
          </div>
          <p className="text-sm text-primary-foreground/70 leading-relaxed">
            Trusted global partner for defence and industrial sourcing, connecting European buyers with reliable manufacturers.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold mb-4 text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {[
              { to: "/", label: "Home" },
              { to: "/services", label: "Services" },
              { to: "/leadership", label: "Leadership" },
              { to: "/blog", label: "Insights" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold mb-4 text-gold">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li>Defence Component Sourcing</li>
            <li>Technical Consulting</li>
            <li>International Collaboration</li>
            <li>Strategic Business Support</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold mb-4 text-gold">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/70">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" />
              info@defencesource.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" />
              Helsinki, Finland
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} DefenceSource. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
