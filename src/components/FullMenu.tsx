import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const menuData = {
  "Bowls": [
    {
      id: "bowl1",
      name: "Breakfast Bowl",
      description: "A bowl filled with eggs, potatoes, refried beans, pico, cheese, & your choice of meat.",
      price: "From $10.49",
      options: [
        { name: "Bacon / Sausage / Chorizo", price: "$10.49" },
        { name: "Steak / Chicken / Brisket", price: "$11.29" }
      ],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "bowl2",
      name: "Lunch Bowl",
      description: "Grilled onions, potatoes, refried beans, rice, pico, cheese, sour cream, & your choice of meat. *add bacon for $2",
      price: "$11.99",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$11.99" }
      ],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "bowl3",
      name: "Nacho Bowl",
      description: "Loaded with rice, refried beans, queso, pico, shredded cheese, sour cream, jalapeño, & topped with your choice of meat. Served with chips.",
      price: "$12.49",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$12.49" }
      ],
      image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "bowl4",
      name: "Avocado Breakfast Bowl",
      description: "Diced avocado, eggs, pico, cheese, & your choice of meat.",
      price: "From $11.49",
      options: [
        { name: "Bacon / Sausage / Chorizo", price: "$11.49" },
        { name: "Steak / Chicken / Brisket", price: "$12.29" }
      ],
      image: "https://images.unsplash.com/photo-1588167056448-42f026362529?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "bowl5",
      name: "Avocado Bowl",
      description: "Diced avocado, grilled onions, pico, cheese, sour cream & your choice of meat. *add bacon for $2",
      price: "$12.99",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$12.99" }
      ],
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800"
    }
  ],
  "Tacos": [
    {
      id: "taco1",
      name: "Breakfast Taco",
      description: "A flour tortilla with eggs, potatoes, refried beans, pico, cheese, & filled with your choice of meat.",
      price: "From $4.59",
      options: [
        { name: "Bacon / Sausage / Chorizo", price: "$4.59" },
        { name: "Steak / Chicken / Brisket", price: "$4.99" }
      ],
      image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "taco2",
      name: "Lunch Taco",
      description: "A flour tortilla with grilled onions, potatoes, refried beans, pico, cheese, sour cream & filled with your choice of meat.",
      price: "$5.49",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$5.49" }
      ],
      image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "taco3",
      name: "Street Tacos",
      description: "5 mini corn tortillas with grilled onions, your choice of meat, & topped with onions & cilantro.",
      price: "$10.99",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$10.99" },
        { name: "Add Bacon", price: "$2.00" },
        { name: "Add Cheese", price: "$1.29" },
        { name: "Add Sour Cream", price: "$1.29" }
      ],
      image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "taco4",
      name: "Birria Street Tacos",
      description: "5 mini corn tortillas with shredded beef, grilled onions, monterrey jack cheese, & topped with onions & cilantro. Served with consome.",
      price: "$12.99",
      options: [],
      image: "https://images.unsplash.com/photo-1624300629298-e9ad39c5655f?auto=format&fit=crop&q=80&w=800"
    }
  ],
  "Quesadillas": [
    {
      id: "quesa1",
      name: "Quesadilla",
      description: "Grilled onions, cheese & your choice of meat. Served with refried beans, pico, & sour cream. *add bacon for $2",
      price: "$11.99",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$11.99" }
      ],
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "quesa2",
      name: "Birria Quesadilla",
      description: "Shredded beef, monterrey jack, grilled onions. Served with refried beans, onions, cilantro, & consome.",
      price: "$13.99",
      options: [],
      image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800"
    }
  ],
  "Burritos": [
    {
      id: "burrito1",
      name: "Grilled Breakfast Burrito",
      description: "Eggs, potatoes, refried beans, pico, cheese, & your choice of meat. *add bacon for $2",
      price: "$10.49",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$10.49" }
      ],
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "burrito2",
      name: "Grilled Lunch Burrito",
      description: "Grilled onions, potatoes, refried beans, pico, cheese, sour cream, & your choice of meat.",
      price: "$11.99",
      options: [
        { name: "Steak / Chicken / Brisket", price: "$11.99" }
      ],
      image: "https://images.unsplash.com/photo-1534352436913-618bf1e35189?auto=format&fit=crop&q=80&w=800"
    }
  ],
  "Beverages": [
    {
      id: "bev1",
      name: "Aguas Frescas",
      description: "Refreshing fruit drinks.",
      price: "$3.49",
      options: [
        { name: "Cucumber Lime", price: "$3.49" },
        { name: "Horchata", price: "$3.49" },
        { name: "Melon/Cantalupe", price: "$3.49" },
        { name: "Pineapple Cucumber", price: "$3.49" }
      ],
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "bev2",
      name: "Fountain Drinks",
      description: "Classic sodas and sports drinks.",
      price: "$2.99",
      options: [
        { name: "Coke / Diet Coke", price: "$2.99" },
        { name: "Dr. Pepper / Zero", price: "$2.99" },
        { name: "Orange Fanta", price: "$2.99" },
        { name: "Powerade - Blue", price: "$2.99" },
        { name: "Root Beer", price: "$2.99" }
      ],
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "bev3",
      name: "Iced Tea",
      description: "Freshly brewed iced tea.",
      price: "$2.99",
      options: [
        { name: "Sweet Tea", price: "$2.99" },
        { name: "Unsweet Tea", price: "$2.99" }
      ],
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800"
    }
  ],
  "Dips & Chips": [
    {
      id: "dip1",
      name: "Red Sauce",
      description: "Classic red salsa.",
      price: "From $2.49",
      options: [
        { name: "4 oz.", price: "$2.49" },
        { name: "8 oz.", price: "$4.49" },
        { name: "16 oz.", price: "$7.99" }
      ],
      image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "dip2",
      name: "Orange Sauce",
      description: "Tangy orange salsa.",
      price: "From $2.49",
      options: [
        { name: "4 oz.", price: "$2.49" },
        { name: "8 oz.", price: "$4.49" },
        { name: "16 oz.", price: "$7.99" }
      ],
      image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "dip3",
      name: "Green Sauce",
      description: "Fresh green salsa.",
      price: "From $2.49",
      options: [
        { name: "4 oz.", price: "$2.49" },
        { name: "8 oz.", price: "$4.49" },
        { name: "16 oz.", price: "$7.99" }
      ],
      image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "dip4",
      name: "Queso",
      description: "Warm, melted cheese dip.",
      price: "From $1.99",
      options: [
        { name: "2 oz.", price: "$1.99" },
        { name: "4 oz.", price: "$3.99" },
        { name: "8 oz.", price: "$7.49" },
        { name: "16 oz.", price: "$12.99" }
      ],
      image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "dip5",
      name: "Guacamole",
      description: "Freshly mashed avocados.",
      price: "From $2.59",
      options: [
        { name: "2 oz.", price: "$2.59" },
        { name: "4 oz.", price: "$4.99" },
        { name: "8 oz.", price: "$8.99" },
        { name: "16 oz.", price: "$14.99" }
      ],
      image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "dip6",
      name: "Chips",
      description: "Crispy tortilla chips.",
      price: "From $1.99",
      options: [
        { name: "Small", price: "$1.99" },
        { name: "Medium", price: "$3.49" },
        { name: "Large", price: "$4.99" }
      ],
      image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=800"
    }
  ],
  "Sides": [
    {
      id: "side1",
      name: "Rice",
      description: "Get your side loaded with queso, pico, & sour cream for an extra charge.",
      price: "$2.99",
      options: [],
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "side2",
      name: "Refried Beans",
      description: "Get your side loaded with queso, pico, & sour cream for an extra charge.",
      price: "$2.99",
      options: [],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "side3",
      name: "Potatoes",
      description: "Get your side loaded with queso, pico, & sour cream for an extra charge.",
      price: "$2.99",
      options: [],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800"
    }
  ]
};

type Category = keyof typeof menuData;

export default function FullMenu() {
  const categories = Object.keys(menuData) as Category[];
  const [activeCategory, setActiveCategory] = useState<Category>(categories[0]);
  const menuGridRef = useRef<HTMLDivElement>(null);

  const handleCategoryClick = (category: Category) => {
    setActiveCategory(category);
    if (menuGridRef.current) {
      const yOffset = -100; // Offset for fixed navbar
      const y = menuGridRef.current.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="py-32 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-accent font-sans tracking-[0.2em] uppercase text-xs mb-4 block font-bold"
          >
            Full Menu
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-6xl text-brand-light mb-6 tracking-tight"
          >
            Something for Everyone
          </motion.h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`px-8 py-3 rounded-full font-sans text-xs tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-brand-light text-brand-dark border-brand-light'
                  : 'bg-transparent text-brand-muted border-brand-muted/20 hover:border-brand-accent hover:text-brand-light'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="min-h-[600px]" ref={menuGridRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {menuData[activeCategory].map((item) => (
                <div 
                  key={item.id} 
                  className="bg-brand-surface-light rounded-2xl overflow-hidden group border border-brand-muted/10 flex flex-col"
                >
                  <div className="w-full aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-surface-light via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                      <h4 className="font-display font-bold text-2xl text-brand-light leading-none">{item.name}</h4>
                      <span className="font-sans font-medium text-brand-accent text-lg">{item.price}</span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-brand-muted text-sm leading-relaxed mb-6 font-normal">
                      {item.description}
                    </p>
                    
                    {/* Options Pricing Table */}
                    {item.options && (
                      <div className="mb-6 flex-1">
                        <div className="space-y-3">
                          {item.options.map((opt, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs border-b border-brand-muted/10 pb-2">
                              <span className="text-brand-muted">{opt.name}</span>
                              <span className="text-brand-light font-medium">{opt.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-auto pt-4">
                      <a 
                        href="#order"
                        className="inline-block w-full text-center py-3 rounded-full border border-brand-accent/50 text-brand-accent font-sans text-xs tracking-widest uppercase hover:bg-brand-accent hover:text-white transition-colors"
                      >
                        Order Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
