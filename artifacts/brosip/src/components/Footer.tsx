import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-white/10 pb-12">
          
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block mb-6 bg-white p-2 rounded-xl">
              <img 
                src={`${import.meta.env.BASE_URL}brosip-logo.png`} 
                alt="Brosip Pure Packaged Drinking Water — Official Logo" 
                className="h-10 w-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.className = 'inline-block mb-6';
                  e.currentTarget.parentElement?.insertAdjacentHTML('beforeend', '<span class="text-2xl font-display font-bold text-white">Brosip<span class="text-secondary">.</span></span>');
                }}
              />
            </a>
            <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
              Delivering pure, natural, and refreshing hydration to households and businesses. Committed to quality and sustainability.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-white/60 hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/60 hover:text-secondary transition-colors">Our Story</a></li>
              <li><a href="#products" className="text-white/60 hover:text-secondary transition-colors">Products</a></li>
              <li><a href="#features" className="text-white/60 hover:text-secondary transition-colors">Why Choose Us</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold mb-6 font-display">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-secondary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-secondary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/60 hover:text-secondary transition-colors">Refund Policy</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-secondary transition-colors">Contact Support</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© {currentYear} Brosip Water Pvt. Ltd. All Rights Reserved.</p>
          <p className="font-medium text-white/60">Sip Pure. Live Better.</p>
        </div>
      </div>
    </footer>
  );
}
