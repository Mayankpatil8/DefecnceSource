import { useState, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

const QuoteModal = ({ open, onClose }: QuoteModalProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [inquiryType, setInquiryType] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    try {
      await emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formRef.current, "YOUR_PUBLIC_KEY");
      setSubmitted(true);
    } catch {
      alert("Failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setSubmitted(false); setInquiryType(""); }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-navy-dark/60 backdrop-blur-sm" onClick={handleClose} />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-heading text-xl font-bold text-foreground">Request a Quote</h2>
              <button onClick={handleClose} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-10 text-center">
                <CheckCircle className="h-14 w-14 text-gold mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Quote Request Sent!</h3>
                <p className="text-muted-foreground text-sm mb-6">We'll get back to you within 24 hours.</p>
                <Button onClick={handleClose} className="bg-navy hover:bg-navy-light text-primary-foreground">Close</Button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Full Name *</label>
                    <Input name="full_name" required placeholder="John Smith" className="bg-background" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Company</label>
                    <Input name="company" placeholder="Acme Corp" className="bg-background" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Email *</label>
                    <Input name="email" type="email" required placeholder="john@company.com" className="bg-background" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Phone</label>
                    <Input name="phone" type="tel" placeholder="+358 123 456" className="bg-background" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">Inquiry Type *</label>
                  <input type="hidden" name="inquiry_type" value={inquiryType} />
                  <Select onValueChange={setInquiryType} required>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Select type" />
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
                  <label className="block text-xs font-medium text-foreground mb-1.5">Message *</label>
                  <Textarea name="message" required rows={4} placeholder="Describe your requirements..." className="bg-background" />
                </div>
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-navy hover:bg-navy-light text-primary-foreground font-semibold"
                  size="lg"
                >
                  {sending ? "Sending..." : "Send Quote Request"} <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
