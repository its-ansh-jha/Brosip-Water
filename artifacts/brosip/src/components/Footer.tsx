import { Link } from "wouter";
import { Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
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

        </div>

        <div className="mt-8 mb-8 border-b border-white/10 pb-5">
          <a
            href="https://www.buzzclub.in/"
            className="inline-flex min-h-11 items-center text-sky-300 hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="border-r border-current/70 py-1 pr-3 mr-2 font-display text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.22em]">
              Managed by
            </span>
            <img
              src={`${import.meta.env.BASE_URL}buzzclub.webp`}
              alt="BuzzClub"
              width="1536"
              height="512"
              loading="lazy"
              className="w-[118px] md:w-[138px] h-auto mix-blend-lighten"
            />
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© {currentYear} Brosip Water Pvt. Ltd. All Rights Reserved.</p>
          <Link className="font-medium text-white/80 underline hover:text-white" href="/privacy">Privacy &amp; data rights</Link>
          <button type="button" className="site-privacy-link text-white/80 hover:text-white" data-cookie-preferences>Cookie settings</button>
        </div>
      </div>
    </footer>
  );
}
