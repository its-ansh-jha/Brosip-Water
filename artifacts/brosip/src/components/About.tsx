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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image/Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden glass p-2 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-10 mix-blend-overlay"></div>
              {/* Using stock image for the lifestyle shot since it adds human element */}
              {/* lifestyle happy family drinking water outdoors */}
              <img 
                src="https://pixabay.com/get/gedb2c35c1c9683357acdf732576ae3f35719c86f118fd74c88c56a1f0b181fa1b892dda757afcfe0a1ac9ff111852bbb11e98e02bfdd633ee88609a851f5aa56_1280.jpg" 
                alt="Family drinking water" 
                className="w-full h-auto rounded-2xl object-cover aspect-[4/3]"
              />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -bottom-6 -right-6 lg:-right-10 glass-dark text-white p-6 rounded-2xl shadow-xl max-w-[200px] z-20"
              >
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck size={28} className="text-accent" />
                  <span className="font-display font-bold text-2xl">BIS</span>
                </div>
                <p className="text-sm text-white/80">Certified Quality Standard</p>
              </motion.div>
            </div>
          </motion.div>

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
      </div>
    </section>
  );
}
