import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuHighlights from './components/MenuHighlights';
import FullMenu from './components/FullMenu';
import OrderOnline from './components/OrderOnline';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    document.title = "Trax Tacos";
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark font-sans selection:bg-brand-accent selection:text-white text-brand-light">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <FullMenu />
        <OrderOnline />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
