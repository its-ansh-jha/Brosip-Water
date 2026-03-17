import { motion } from "framer-motion";
import { Droplet, Leaf, Award, DollarSign, Truck, ShieldAlert } from "lucide-react";

const features = [
  {
    title: "Pure & Safe",
    description: "Advanced multi-stage RO + UV filtration ensures every drop is free from impurities.",
    icon: ShieldAlert,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Added Minerals",
    description: "We restore essential minerals post-filtration for taste and health benefits.",
    icon: Droplet,
    color: "text-secondary",
    bg: "bg-secondary/10"
  },
  {
    title: "Eco-Friendly",
    description: "Our PET bottles are 100% recyclable, and our 20L jars are thoroughly sanitized and reused.",
    icon: Leaf,
    color: "text-accent",
    bg: "bg-accent/10"
  },
  {
    title: "Quality Assured",
    description: "BIS and ISO certified facility with daily laboratory testing protocols.",
    icon: Award,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    title: "Affordable Pricing",
    description: "Premium quality water that doesn't break the bank. Best value in the market.",
    icon: DollarSign,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  {
    title: "Reliable Delivery",
    description: "Extensive distribution network ensuring you never run out of pure water.",
    icon: Truck,
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-primary tracking-wider uppercase mb-3"
          >
            Why Choose Us
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6"
          >
            The Brosip <span className="text-secondary">Advantage</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={28} />
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-3">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
