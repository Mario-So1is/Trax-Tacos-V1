import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=2000"
          alt="Delicious Tacos"
          className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-brand-dark/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1.5 px-4 bg-brand-accent text-white font-sans text-xs tracking-[0.2em] uppercase mb-8 rounded-sm font-bold">
            Trinity, TX
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-brand-light leading-[1.05] mb-6 tracking-tight drop-shadow-2xl">
            Taste the <br />
            <span className="text-brand-accent">Tradition.</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-light/90 mb-10 max-w-2xl mx-auto font-sans font-medium drop-shadow-md">
            Real Tex-Mex made from scratch. Fresh ingredients, bold flavors, and a welcoming atmosphere for the whole family right by the tracks.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-3 bg-brand-accent hover:bg-brand-accent-hover text-white px-8 py-4 rounded-full font-sans text-sm tracking-widest uppercase transition-all hover:scale-105"
            >
              Explore Menu
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-brand-muted"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-brand-accent to-transparent"></div>
      </motion.div>
    </section>
  );
}
