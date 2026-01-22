import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-sl-charcoal text-sl-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-serif text-2xl mb-6">SHOELIFESTYLE</h3>
          <p className="font-light text-stone-400 max-w-sm">
            The definitive digital destination for footwear commerce and global fashion trend discovery. Curated by experts, inspired by culture.
          </p>
        </div>
        
        <div>
          <h4 className="font-serif text-lg mb-6 text-sl-gold">Explore</h4>
          <ul className="space-y-4 font-light text-sm text-stone-300">
            <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Style Editorials</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Regional Partners</a></li>
            <li><a href="#" className="hover:text-white transition-colors">The Style Lab</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-sl-gold">Support</h4>
          <ul className="space-y-4 font-light text-sm text-stone-300">
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Authenticity Guarantee</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Brand Portal Access</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Concierge</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 font-light">
        <p>&copy; 2024 SHOELIFESTYLE. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Accessibility</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;