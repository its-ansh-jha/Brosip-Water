import { motion } from "framer-motion";
import { Droplet, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Pure packaged drinking water ripples — Brosip"
          className="w-full h-full object-cover opacity-30 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/60 to-secondary/10 backdrop-blur-[2px]"></div>
        
        {/* Abstract floating blobs */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-secondary/20 blur-[100px] rounded-full blob-shape"></div>
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full blob-shape" style={{ animationDelay: '-4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left pt-10 lg:pt-0"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-primary font-medium text-sm mb-6"
            >
              <Droplet size={16} className="text-secondary fill-secondary" />
              <span>100% Pure & Natural</span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground">
              Pure. Natural. <br />
              <span className="text-gradient">Refreshing.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Every drop of Brosip water goes through advanced multi-stage purification to bring you the safest, healthiest, and most refreshing hydration for your family.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#products"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Discover Our Water
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-foreground font-semibold text-lg border border-border shadow-sm hover:bg-gray-50 hover:shadow-md transition-all duration-300"
              >
                Our Story
              </a>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative hidden lg:flex justify-center items-center h-[600px]"
          >
            {/* Center Main Bottle */}
            <motion.div 
              className="relative z-20 animate-float"
            >
              <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full scale-150"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/bottle-1l.png`}
                alt="Brosip 1 Litre BIS Certified Packaged Drinking Water Bottle" 
                className="h-[500px] w-auto object-contain drop-shadow-2xl relative z-10"
              />
            </motion.div>
            
            {/* Floating smaller bottles */}
            <motion.img 
              src={`${import.meta.env.BASE_URL}images/bottle-500ml.png`}
              alt="Brosip 500ml BIS Certified Packaged Drinking Water Bottle" 
              className="absolute left-0 top-20 h-[300px] w-auto object-contain drop-shadow-xl animate-float-delayed z-10 blur-[1px] opacity-80"
            />
            
            {/* Water drop decorations */}
            <div className="water-drop w-12 h-16 absolute top-10 right-20 animate-float" style={{ animationDelay: '1s' }}></div>
            <div className="water-drop w-8 h-10 absolute bottom-32 left-10 animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="water-drop w-16 h-20 absolute top-1/2 -right-4 animate-float" style={{ animationDelay: '3s' }}></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
