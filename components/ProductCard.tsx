import React from 'react';
import { Product } from '../types';
import { Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden aspect-[4/5] bg-stone-100 mb-4 rounded-sm shadow-sm hover:shadow-md transition-shadow">
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-sl-charcoal text-white text-[10px] uppercase tracking-widest px-2 py-1 z-10">
            New Arrival
          </span>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white/50 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-white hover:text-sl-gold">
          <Heart size={16} />
        </button>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[1.02] contrast-[1.05]"
        />
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/95 backdrop-blur-md">
          <button className="w-full py-2 bg-sl-charcoal text-white text-xs uppercase tracking-widest hover:bg-sl-gold transition-colors">
            Quick Add
          </button>
        </div>
      </div>
      <div className="text-center">
        <h3 className="font-serif text-lg text-sl-charcoal group-hover:text-sl-gold transition-colors">{product.name}</h3>
        <p className="text-xs text-sl-grey uppercase tracking-wider mb-1">{product.brand}</p>
        <p className="text-sm font-medium text-sl-charcoal">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;