import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-32 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-4 block font-bold"
          >
            Visit Us
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-6xl text-brand-light mb-6 tracking-tight"
          >
            Drop By
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-surface border border-brand-muted/10 p-8 rounded-2xl flex items-start gap-5"
            >
              <MapPin className="text-brand-accent flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-display font-bold text-xl mb-2 text-brand-light">Address</h4>
                <p className="text-brand-muted font-normal text-sm leading-relaxed">
                  200 E CAROLINE ST<br />
                  TRINITY, TX 75862, US
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-brand-surface border border-brand-muted/10 p-8 rounded-2xl flex items-start gap-5"
            >
              <Clock className="text-brand-accent flex-shrink-0 mt-1" size={24} />
              <div className="w-full">
                <h4 className="font-display font-bold text-xl mb-4 text-brand-light">Hours</h4>
                <div className="space-y-3 text-sm font-normal text-brand-muted">
                  <div className="flex justify-between border-b border-brand-muted/10 pb-3">
                    <span>Mon - Fri</span>
                    <span className="text-brand-light">6:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>Sat - Sun</span>
                    <span className="text-brand-light">6:00 AM - 2:00 PM</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-brand-surface border border-brand-muted/10 p-8 rounded-2xl flex flex-col gap-6"
            >
              <div className="flex items-center gap-5">
                <Phone className="text-brand-accent flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-display font-bold text-xl text-brand-light mb-1">Phone</h4>
                  <a href="tel:+19362930154" className="text-brand-muted font-normal text-sm hover:text-brand-accent transition-colors">
                    +1 (936) 293-0154
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <Mail className="text-brand-accent flex-shrink-0" size={24} />
                <div>
                  <h4 className="font-display font-bold text-xl text-brand-light mb-1">Email</h4>
                  <a href="mailto:mckdavid1977@yahoo.com" className="text-brand-muted font-normal text-sm hover:text-brand-accent transition-colors break-all">
                    mckdavid1977@yahoo.com
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-brand-surface rounded-2xl overflow-hidden relative min-h-[400px] border border-brand-muted/10"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3413.43444465432!2d-95.3789!3d30.9411!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8647611111111111%3A0x1111111111111111!2s200%20E%20Caroline%20St%2C%20Trinity%2C%20TX%2075862!5e0!3m2!1sen!2sus!4v1611111111111!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
