import { motion } from 'motion/react';
import { ArrowRight, Smartphone, Clock, CreditCard } from 'lucide-react';

export default function OrderOnline() {
  return (
    <section id="order" className="relative py-32 overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&q=80&w=2000" 
          alt="Food Background" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"></div>
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-brand-surface-light/80 backdrop-blur-md border border-brand-muted/20 rounded-3xl p-8 md:p-16 text-center shadow-2xl"
        >
          <span className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-4 block font-bold">Powered by SkyTab</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-brand-light mb-6 tracking-tight">
            Skip The Line
          </h2>
          <p className="text-brand-muted text-lg mb-12 max-w-2xl mx-auto font-normal leading-relaxed">
            Grab your food on the go. Order ahead online and we'll have it hot and ready when you pull up.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-brand-dark border border-brand-muted/20 flex items-center justify-center mb-4">
                <Smartphone className="text-brand-accent" size={24} />
              </div>
              <h4 className="font-display font-bold text-xl text-brand-light mb-2">Easy Ordering</h4>
              <p className="text-brand-muted text-sm font-normal">Customize your perfect meal from any device.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-brand-dark border border-brand-muted/20 flex items-center justify-center mb-4">
                <Clock className="text-brand-accent" size={24} />
              </div>
              <h4 className="font-display font-bold text-xl text-brand-light mb-2">Real-time Updates</h4>
              <p className="text-brand-muted text-sm font-normal">Know exactly when your food is ready.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-brand-dark border border-brand-muted/20 flex items-center justify-center mb-4">
                <CreditCard className="text-brand-accent" size={24} />
              </div>
              <h4 className="font-display font-bold text-xl text-brand-light mb-2">Secure Payments</h4>
              <p className="text-brand-muted text-sm font-normal">Pay online and simply grab your food to go.</p>
            </div>
          </div>

          <a 
            href="#" 
            className="inline-flex items-center justify-center gap-3 bg-brand-accent hover:bg-brand-accent-hover text-white px-10 py-4 rounded-full font-sans text-sm tracking-widest uppercase transition-all hover:scale-105"
            onClick={(e) => {
              e.preventDefault();
              console.log("This button will link to your SkyTab ordering page once configured!");
            }}
          >
            Start Your Order
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
