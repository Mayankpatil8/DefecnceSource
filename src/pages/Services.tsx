import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Cog, Handshake, Globe, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroImage from "@/assets/hero-services.jpg";

const services = [
  {
    icon: Cog,
    title: "Industrial & Defence Component Sourcing",
    desc: "We help companies source high-quality components from trusted manufacturers worldwide, ensuring reliability, compliance, and competitive pricing.",
  },
  {
    icon: BarChart3,
    title: "Technical Process Support",
    desc: "We assist companies with technical guidance in manufacturing processes, supplier evaluation, and quality standards.",
  },
  {
    icon: Globe,
    title: "International Collaboration",
    desc: "We connect companies across Europe and global manufacturing markets to build long-term technical and business partnerships.",
  },
  {
    icon: Handshake,
    title: "Strategic Business Support",
    desc: "Support for procurement strategy, supplier discovery, and international expansion.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const Services = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Industrial components" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/85" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="text-gold text-sm font-semibold tracking-widest uppercase mb-3 inline-block">Our Services</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Professional Sourcing and Defence Industry Consulting
          </h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed">
            We support defence and industrial companies with reliable sourcing, technical expertise, and international business collaboration.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading label="What We Offer" title="Comprehensive Sourcing Solutions" />
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              {...fadeInUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow group"
            >
              <div className="w-14 h-14 rounded-lg bg-navy/10 flex items-center justify-center mb-5 group-hover:bg-navy/20 transition-colors">
                <s.icon className="h-7 w-7 text-navy" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-navy">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.div {...fadeInUp}>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Looking for Reliable Sourcing Support?
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
            Get in touch with our team to discuss your requirements and discover how we can help.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-accent-foreground font-semibold px-10">
              Contact Our Team
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Services;
