import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";

const products = [
  {
    id: "500ml",
    name: "Brosip 500ml",
    description: "Perfect for on-the-go hydration. Fits easily in bags and cup holders.",
    image: "bottle-500ml.png",
    features: ["Travel friendly", "Ergonomic grip", "Recyclable PET"]
  },
  {
    id: "1l",
    name: "Brosip 1L",
    description: "The classic choice for meals, workouts, and office desks.",
    image: "bottle-1l.png",
    features: ["Daily hydration", "Family meals", "Recyclable PET"],
    popular: true
  },
  {
    id: "2l",
    name: "Brosip 2L",
    description: "Generous size for long trips, picnics, or sharing with family.",
    image: "bottle-2l.png",
    features: ["Family size", "Sturdy base", "Recyclable PET"]
  },
  {
    id: "20l",
    name: "Brosip 20L Jar",
    description: "Bulk supply for home dispensers and office water coolers.",
    image: "jar-20l.png",
    features: ["Eco-friendly returnable", "Dispenser ready", "Value for money"]
  }
];

export function Products() {
  return (
    <section id="products" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-primary tracking-wider uppercase mb-3"
          >
            Our Range
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-6"
          >
            Hydration for <span className="text-primary">Every Need</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From personal bottles for your active lifestyle to bulk jars for your home, we have the perfect size for you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white rounded-3xl p-6 shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 relative group flex flex-col h-full"
            >
              {product.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}
              
              <div className="h-64 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img 
                  src={`${import.meta.env.BASE_URL}images/${product.image}`} 
                  alt={product.name} 
                  className="h-full w-auto object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500 ease-out"
                />
              </div>
              
              <div className="flex-1 flex flex-col">
                <h4 className="text-2xl font-display font-bold text-foreground mb-2">{product.name}</h4>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{product.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                      <div className="p-1 bg-secondary/10 rounded-full text-secondary">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="#contact"
                  className="w-full py-3 rounded-xl bg-primary/5 text-primary font-semibold border border-primary/10 flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition-colors duration-300"
                >
                  <Plus size={18} />
                  Enquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
