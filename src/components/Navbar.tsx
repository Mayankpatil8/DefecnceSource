import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteModal from "./QuoteModal";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/leadership", label: "Leadership" },
  { to: "/blog", label: "Insights" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const location = useLocation();

  return (
    <>
<nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-navy" />
              <span className="font-heading text-xl font-bold text-navy">DefenceSource</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    location.pathname === link.to
                      ? "text-navy bg-secondary"
                      : "text-muted-foreground hover:text-navy hover:bg-secondary/50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button onClick={() => setQuoteOpen(true)} className="ml-4 bg-gold hover:bg-gold-dark text-accent-foreground font-semibold">
                Request Quote
              </Button>
            </div>

            <button className="md:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-4 border-t border-border mt-2 pt-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-md text-sm font-medium ${
                    location.pathname === link.to
                      ? "text-navy bg-secondary"
                      : "text-muted-foreground hover:text-navy hover:bg-secondary/50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                onClick={() => { setQuoteOpen(true); setIsOpen(false); }}
                className="w-full mt-2 bg-gold hover:bg-gold-dark text-accent-foreground font-semibold"
              >
                Request Quote
              </Button>
            </div>
          )}
        </div>
      </nav>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
};

export default Navbar;
