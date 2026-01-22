import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, Squirrel } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out border-b ${
        isScrolled ? 'bg-sl-cream/95 backdrop-blur-md border-stone-200 py-4' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <button className="md:hidden text-sl-charcoal" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo Section - Squirrel Icon + SHOELIFESTYLE Name */}
        <Link to="/" className="flex items-center gap-4 hover:opacity-90 transition-opacity">
          {/* Glowing Logo Effect */}
          <div className="w-14 h-14 bg-green-500 text-white flex items-center justify-center rounded-full shadow-[0_0_25px_rgba(34,197,94,0.6)] border border-green-400">
            <Squirrel size={32} strokeWidth={2} className="drop-shadow-md" />
          </div>
          {/* Larger Text */}
          <span className="text-3xl md:text-5xl font-serif font-bold tracking-widest block text-green-500 drop-shadow-sm">
            SHOELIFESTYLE
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-12 items-center">
          <Link to="/shop" className="text-sm uppercase tracking-widest font-light text-sl-charcoal hover:text-green-600 transition-colors">The Collection</Link>
          <Link to="/style-lab" className="text-sm uppercase tracking-widest font-light text-sl-charcoal hover:text-green-600 transition-colors">Style Lab</Link>
          <Link to="/brand-portal" className="text-sm uppercase tracking-widest font-light text-sl-charcoal hover:text-green-600 transition-colors">Partners</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-6 text-sl-charcoal">
          <button className="hover:text-green-600 transition-colors"><Search size={20} strokeWidth={1.5} /></button>
          <button className="hover:text-green-600 transition-colors relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">2</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-sl-cream border-t border-stone-200 p-6 flex flex-col space-y-6 shadow-lg h-screen z-40">
          <Link to="/shop" className="text-xl font-serif text-sl-charcoal">The Collection</Link>
          <Link to="/style-lab" className="text-xl font-serif text-sl-charcoal">Style Lab</Link>
          <Link to="/brand-portal" className="text-xl font-serif text-sl-charcoal">Brand Portal</Link>
        </div>
      )}
    </header>
  );
};

export default Header;