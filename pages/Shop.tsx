import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../services/mockData';
import { Filter } from 'lucide-react';

const Shop: React.FC = () => {
  // Simple mock state for filters (functionality limited in prototype)
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Boots', 'Sneakers', 'Formal', 'Sandals'];

  const filteredProducts = activeFilter === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeFilter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="text-sl-gold uppercase tracking-widest text-xs font-bold">The Collection</span>
          <h1 className="font-serif text-5xl text-sl-charcoal mt-4 mb-6">Footwear</h1>
          <p className="max-w-2xl mx-auto text-sl-grey font-light">
            Discover our meticulously curated selection of premium footwear, sourcing the finest designs from every corner of the globe.
          </p>
        </div>

        {/* Filters Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 py-4 border-t border-b border-stone-100 sticky top-20 bg-white z-30 shadow-sm md:shadow-none">
          <div className="flex space-x-6 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`text-sm uppercase tracking-widest whitespace-nowrap ${
                  activeFilter === cat 
                    ? 'text-sl-charcoal font-bold border-b-2 border-sl-charcoal' 
                    : 'text-sl-grey hover:text-sl-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <button className="flex items-center gap-2 text-sm uppercase tracking-widest text-sl-charcoal hover:text-sl-gold">
              <Filter size={16} /> Filters
            </button>
            <span className="text-stone-300">|</span>
            <span className="text-xs text-sl-grey">{filteredProducts.length} Results</span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;