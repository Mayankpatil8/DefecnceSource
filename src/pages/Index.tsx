import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Globe, Users, CheckCircle, Award, TrendingUp, MapPin, ArrowRight, Package, Handshake, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-home.jpg";

const stats = [
  { value: "120+", label: "International Orders Delivered", icon: Package },
  { value: "25+", label: "Countries Served", icon: Globe },
  { value: "200+", label: "Verified Suppliers", icon: Handshake },
  { value: "12+", label: "Years Industry Experience", icon: BarChart3 },
];

const strengths = [
  { icon: Award, title: "12+ Years Global Sourcing", desc: "Unmatched expertise in international procurement and supply chain management across industries." },
  { icon: Globe, title: "EU & Ukraine Defence Network", desc: "Deep-rooted relationships with defence procurement leaders and decision-makers across Europe." },
  { icon: Users, title: "Trusted Manufacturing Partners", desc: "A vetted network of 200+ manufacturers delivering quality, compliance, and competitive pricing." },
  { icon: CheckCircle, title: "Technical Procurement Mastery", desc: "Precise knowledge of manufacturing processes, component specs, and quality standards." },
];

const whyUs = [
  { icon: Shield, title: "Deep Technical Sourcing Expertise", desc: "We understand manufacturing processes and component specifications at a granular level, ensuring defence-grade quality in every order." },
  { icon: Globe, title: "Strong European Defence Connections", desc: "Established relationships with key decision-makers across European defence procurement channels and government agencies." },
  { icon: Users, title: "Reliable Supplier Network", desc: "Our vetted network of 200+ manufacturers delivers consistent quality, full compliance, and transparent operations." },
  { icon: TrendingUp, title: "Transparent Professional Operations", desc: "Clear communication, detailed reporting, full traceability, and end-to-end project visibility in every engagement." },
];

const countries = [
  { name: "Finland", flag: "🇫🇮" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "Poland", flag: "🇵🇱" },
  { name: "Ukraine", flag: "🇺🇦" },
  { name: "France", flag: "🇫🇷" },
  { name: "Italy", flag: "🇮🇹" },
  { name: "Netherlands", flag: "🇳🇱" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Global defence sourcing network" className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-6"
            >
              <Shield className="h-3.5 w-3.5" />
              Defence & Industrial Sourcing
            </motion.span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6">
              Trusted Global Partner for{" "}
              <span className="text-accent">Defence</span> &{" "}
              <span className="text-accent">Industrial</span> Sourcing
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/75 mb-10 max-w-xl leading-relaxed">
              Connecting European defence buyers with reliable global manufacturing and sourcing expertise — built on 12+ years of proven results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services">
                <Button size="lg" className="bg-accent hover:bg-gold-dark text-accent-foreground font-bold px-10 h-14 text-base gap-2 shadow-lg shadow-accent/30 border-2 border-accent">
                  Explore Services
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-2 border-primary-foreground/60 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 h-14 text-base px-10 font-bold backdrop-blur-sm">
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats cards floating on right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/15 rounded-xl p-6 text-center hover:bg-primary-foreground/15 transition-all duration-300"
              >
                <stat.icon className="h-6 w-6 text-accent mx-auto mb-3" />
                <p className="font-heading text-3xl font-bold text-accent mb-1">{stat.value}</p>
                <p className="text-xs text-primary-foreground/70 leading-tight">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>

    {/* Mobile Stats (visible on smaller screens) */}
    <section className="py-12 bg-navy lg:hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              {...fadeInUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-4"
            >
              <stat.icon className="h-5 w-5 text-accent mx-auto mb-2" />
              <p className="font-heading text-3xl font-bold text-accent mb-1">{stat.value}</p>
              <p className="text-xs text-primary-foreground/70">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Strengths */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-gold-dark">Why Trust Us</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Built on Experience & Expertise
          </h2>
          <p className="text-muted-foreground leading-relaxed">We bring together decades of sourcing knowledge and defence industry relationships to deliver results you can count on.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((item, i) => (
            <motion.div
              key={i}
              {...fadeInUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-xl p-8 text-center hover:shadow-xl hover:border-accent/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy/10 mb-5 group-hover:bg-accent/15 transition-colors">
                <item.icon className="h-8 w-8 text-navy group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-heading text-base font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp}>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-gold-dark">Our Advantage</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why Companies Choose Us
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We combine deep technical expertise with strong industry relationships to deliver reliable sourcing solutions for the most demanding sectors.
            </p>
            <Link to="/services">
              <Button className="bg-navy hover:bg-navy-light text-primary-foreground gap-2">
                View Our Services <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
          <div className="space-y-5">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 p-5 rounded-xl border border-border bg-card hover:shadow-lg hover:border-accent/20 transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-navy/10 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-navy" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Countries */}
    <section className="py-24 bg-navy">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div {...fadeInUp} className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-accent">Global Reach</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Countries We Serve</h2>
          <p className="text-primary-foreground/70">Our sourcing network spans across key European markets and beyond.</p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-4">
          {countries.map((c, i) => (
            <motion.div
              key={c.name}
              {...fadeInUp}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center gap-3 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15 rounded-full px-7 py-4 hover:bg-primary-foreground/15 transition-all duration-300"
            >
              <span className="text-2xl">{c.flag}</span>
              <span className="text-sm font-medium text-primary-foreground">{c.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 bg-gradient-to-br from-navy via-navy-dark to-navy">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <motion.div {...fadeInUp} className="max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-5">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-primary-foreground/70 mb-10 text-lg leading-relaxed">
            Let us help you source the right components and build lasting partnerships across the globe.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-accent hover:bg-gold-dark text-accent-foreground font-bold px-10 h-14 text-base gap-2 shadow-lg shadow-accent/30 border-2 border-accent">
                Contact Our Team <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-2 border-primary-foreground/60 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 h-14 text-base px-10 font-bold backdrop-blur-sm">
                Explore Services
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Index;
