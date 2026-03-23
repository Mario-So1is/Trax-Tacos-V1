import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=1000" 
                alt="Crafting Tacos" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent"></div>
            </div>
            
            {/* Floating smaller image */}
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-2xl overflow-hidden border-8 border-brand-dark shadow-2xl hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=600" 
                alt="Fresh Ingredients" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:pl-10"
          >
            <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-4 block font-bold">The Story</span>
            <h2 className="font-display font-bold text-5xl md:text-6xl text-brand-light mb-8 leading-tight tracking-tight">
              Real Food. <br/><span className="text-brand-muted">Real Family.</span>
            </h2>
            <div className="space-y-6 text-brand-muted font-normal text-lg leading-relaxed">
              <p>
                Located right by the tracks in the heart of Trinity, Trax Tacos is all about doing things the right way for our community. 
              </p>
              <p>
                We believe in scratch-made salsas, slow-cooked meats, and ingredients that speak for themselves. It's about being authentic and serving food we're proud to share with your family.
              </p>
              <p>
                Whether you're grabbing a quick bite or sitting down for a family dinner, expect generous plates, bold flavors, and a welcoming atmosphere.
              </p>
            </div>
            
            <div className="mt-12 pt-12 border-t border-brand-muted/10 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    className="w-14 h-14 rounded-full border-2 border-brand-dark object-cover" 
                    src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                    alt="Customer" 
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-brand-accent mb-1 text-sm">
                  {'★'.repeat(5)}
                </div>
                <span className="font-sans text-sm text-brand-light font-medium tracking-wide">Local favorite</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
