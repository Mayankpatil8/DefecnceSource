import { useState, useRef, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/Layout";
import contact1 from "@/assets/contact-us.jpg";


const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [inquiryType, setInquiryType] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setSending(true);
    try {
      // Replace these with your actual EmailJS credentials
      await emailjs.sendForm(
        "service_8a9s66o",
        "template_eeg73nk",
        formRef.current,
        "8j5nDH-MrzwaaLo-t"
      );
      setSubmitted(true);
    } catch {
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <Layout>
        <section className="py-32 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center"
            >
              <CheckCircle className="h-16 w-16 text-gold mx-auto mb-6" />
              <h2 className="font-heading text-3xl font-bold text-foreground mb-3">Message Sent!</h2>
              <p className="text-muted-foreground">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
{/* Hero */}
<section
  className="relative py-32 text-center text-white"
  style={{
    backgroundImage: `url(${contact1})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/30"></div>

  {/* Content */}
  <div className="relative z-10 container mx-auto px-4 lg:px-8">
    
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-gold text-sm font-semibold tracking-widest uppercase mb-3 inline-block">
        Contact
      </span>

      <h1 className="font-heading text-4xl md:text-5xl font-bold">
        Get in Touch
      </h1>

      <p className="text-white/80 mt-4 max-w-xl mx-auto">
        Whether you need sourcing support, consulting, or partnership inquiries — we're here to help.
      </p>

    </motion.div>

  </div>

</section>

      {/* Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto bg-card border border-border rounded-xl p-8 md:p-12 shadow-sm"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                  <Input name="full_name" required placeholder="John Smith" className="bg-background" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
                  <Input name="company" placeholder="Acme Corp" className="bg-background" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <Input name="email" type="email" required placeholder="john@company.com" className="bg-background" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <Input name="phone" type="tel" placeholder="+358 123 456 789" className="bg-background" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Inquiry Type *</label>
                <input type="hidden" name="inquiry_type" value={inquiryType} />
                <Select onValueChange={setInquiryType} required>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select inquiry type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Looking for Parts">Looking for Parts</SelectItem>
                    <SelectItem value="Looking for Services">Looking for Services</SelectItem>
                    <SelectItem value="Partnership Opportunity">Partnership Opportunity</SelectItem>
                    <SelectItem value="General Inquiry">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                <Textarea name="message" required rows={5} placeholder="Tell us about your requirements..." className="bg-background" />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-navy hover:bg-navy-light text-primary-foreground font-semibold py-6"
                size="lg"
              >
                {sending ? "Sending..." : "Send Message"}
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
