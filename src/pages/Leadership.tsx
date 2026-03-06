import { motion } from "framer-motion";
import { User } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/leadership.jpg";
import finnishLeader from "@/assets/lady.jpg";
import indianLeader from "@/assets/guys.jpg";

const leaders = [
  {
    name: "Finnish Defence Industry Expert",
    role: "Co-Founder & Defence Strategy Lead",
    image: finnishLeader,
    desc: "A defence industry specialist based in Finland with extensive sales and business development experience. She has deep knowledge of defence procurement and maintains strong relationships with customers and partners across Europe and Ukraine."
  },
  {
    name: "Indian Global Sourcing Expert",
    role: "Co-Founder & Sourcing Operations Lead",
    image: indianLeader,
    desc: "An international business and technical sourcing expert with more than 12 years of experience in global procurement and supply chain operations. He specializes in identifying reliable manufacturers and managing complex sourcing projects."
  }
];
const Leadership = () => (
  <Layout>
    {/* Hero */}
<section
  className="relative py-32 text-center text-white"
  style={{
    backgroundImage: `url(${heroBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/35"></div>
   <div className="relative z-10 container mx-auto px-4 lg:px-8"></div>
  <div className="relative container mx-auto px-4 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-gold text-sm font-semibold tracking-widest uppercase mb-3 inline-block">
        Our Team
      </span>

      <h1 className="font-heading text-4xl md:text-5xl font-bold">
        Our Leadership
      </h1>
    </motion.div>
  </div>
</section>

    {/* Profiles */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading label="Leadership" title="Meet the Founders" description="Our team combines European defence industry expertise with global sourcing knowledge." />
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {leaders.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
             <div className="h-80 overflow-hidden rounded-t-xl">
                <img
                  src={l.image}
                  alt={l.name}
                  className="w-full h-full object-cover object-top"
                />
                
              </div>
              <div className="p-8">
                <h3 className="font-heading text-xl font-bold text-foreground mb-1">{l.name}</h3>
                <p className="text-sm text-gold-dark font-semibold mb-4">{l.role}</p>
                <p className="text-muted-foreground leading-relaxed text-sm">{l.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Leadership;
