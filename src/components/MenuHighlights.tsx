import { motion } from 'motion/react';

const menuItems = [
  {
    id: 1,
    name: "Family Taco Fiesta",
    description: "A platter of soft corn and flour tortillas with your choice of meats, plus all the fresh toppings for everyone to build their own.",
    price: "$34.99",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=400",
    popular: true
  },
  {
    id: 2,
    name: "Trax Burrito",
    description: "A hearty flour tortilla stuffed with rice, beans, mild cheese, pico de gallo, and your choice of meat.",
    price: "$11.99",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    name: "Sizzling Fajitas",
    description: "Grilled steak or chicken with sweet bell peppers and onions. Served with rice, beans, and warm tortillas.",
    price: "$16.99",
    image: "https://images.unsplash.com/photo-1534352436913-618bf1e35189?auto=format&fit=crop&q=80&w=400",
    popular: true
  },
  {
    id: 4,
    name: "Loaded Nachos",
    description: "Crispy tortilla chips smothered in our mild queso, beans, sour cream, and your choice of meat. Perfect for sharing!",
    price: "$12.99",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 5,
    name: "Kids Quesadilla",
    description: "A simple, cheesy delight on a toasted flour tortilla. Served with a side of rice or beans.",
    price: "$6.99",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    name: "Quesabirria Tacos",
    description: "Three crispy, cheesy beef birria tacos served with a side of rich, savory broth for dipping.",
    price: "$14.99",
    image: "https://images.unsplash.com/photo-1624300629298-e9ad39c5655f?auto=format&fit=crop&q=80&w=400",
    popular: true
  }
];

export default function MenuHighlights() {
  return (
    <section id="highlights" className="py-24 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-4 block font-bold"
          >
            Menu Highlights
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-6xl text-brand-light mb-6 tracking-tight"
          >
            Family Favorites
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted text-lg font-normal"
          >
            Explore some of our most loved dishes. From sizzling fajitas to our family taco fiesta, there's something to satisfy every craving, big or small.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-brand-surface-light rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-muted/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide shadow-md">
                    Popular
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-display font-bold text-xl text-brand-light">{item.name}</h4>
                  <span className="font-bold text-brand-accent text-lg">{item.price}</span>
                </div>
                <p className="text-brand-muted text-sm leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#order"
            className="inline-flex items-center justify-center bg-brand-surface-light hover:bg-brand-accent text-brand-light hover:text-white px-8 py-4 rounded-full font-sans font-bold tracking-widest uppercase text-sm transition-colors border border-brand-muted/20"
          >
            View Full Menu & Order
          </a>
        </div>
      </div>
    </section>
  );
}
