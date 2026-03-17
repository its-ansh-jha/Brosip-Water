import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("submitting");
    try {
      const response = await fetch("https://formspree.io/f/xpwprnqk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-primary relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/20 to-transparent"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold text-secondary tracking-wider uppercase mb-3">Get in Touch</h2>
            <h3 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
              Ready to Order or Have Questions?
            </h3>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-md leading-relaxed">
              Whether you need regular delivery for your home or bulk supply for your business, our team is here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-white/10 text-secondary backdrop-blur-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Call Us</h4>
                  <p className="text-primary-foreground/70 mb-1">+91 98765 43210</p>
                  <p className="text-primary-foreground/70">+91 98765 43211</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-white/10 text-secondary backdrop-blur-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Email Us</h4>
                  <p className="text-primary-foreground/70">info@brosip.com</p>
                  <p className="text-primary-foreground/70">sales@brosip.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-white/10 text-secondary backdrop-blur-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Visit Us</h4>
                  <p className="text-primary-foreground/70 leading-relaxed max-w-[250px]">
                    Brosip Water Pvt. Ltd.,<br />
                    Industrial Area, Phase 2,<br />
                    Your City - 400001
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl"
          >
            <h3 className="text-2xl font-display font-bold text-foreground mb-6">Send a Message</h3>
            
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">Message Sent!</h4>
                <p className="text-muted-foreground">Thank you for contacting us. We will get back to you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">Full Name *</label>
                  <input
                    id="name"
                    {...register("name")}
                    placeholder="John Doe"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl bg-slate-50 border transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
                      errors.name ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                    )}
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="john@example.com"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl bg-slate-50 border transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
                        errors.email ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                      )}
                    />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                  </div>
                  
                  <div className="space-y-1">
                    <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      {...register("phone")}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-border focus:border-primary transition-all focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message *</label>
                  <textarea
                    id="message"
                    {...register("message")}
                    placeholder="How can we help you?"
                    rows={4}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl bg-slate-50 border resize-none transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
                      errors.message ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
                    )}
                  />
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message.message}</p>}
                </div>

                {status === "error" && (
                  <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                    <AlertCircle size={16} />
                    Failed to send message. Please try again later.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full px-6 py-4 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
