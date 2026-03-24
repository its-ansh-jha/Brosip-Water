import { motion } from "framer-motion";
import { ShieldCheck, Activity, Users, MapPin } from "lucide-react";

const stats = [
  { icon: Activity, value: "10+", label: "Years of Trust", color: "text-secondary", bg: "bg-secondary/10" },
  { icon: MapPin, value: "500+", label: "Distribution Points", color: "text-primary", bg: "bg-primary/10" },
  { icon: Users, value: "1M+", label: "Happy Customers", color: "text-accent", bg: "bg-accent/10" },
  { icon: ShieldCheck, value: "99.9%", label: "Purity Rate", color: "text-secondary", bg: "bg-secondary/10" },
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Content */}
        <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-primary tracking-wider uppercase mb-3">Our Story</h2>
            <h3 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              A Mission to Deliver <span className="text-secondary">Pure Hydration</span>
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Brosip was founded with a simple yet profound mission: to make pure, safe, and refreshing drinking water accessible to every household. We believe that water is the essence of life, and its quality should never be compromised.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Using state-of-the-art multi-stage reverse osmosis (RO) and UV purification technology, we strip away impurities while retaining essential minerals. Every drop is rigorously tested to meet the highest safety standards.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.4, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} shrink-0`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-display font-bold text-foreground">{stat.value}</h4>
                    <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
        </motion.div>
      </div>
    </section>
  );
}
