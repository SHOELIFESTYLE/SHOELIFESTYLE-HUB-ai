import React from 'react';
import { MOCK_STORIES } from '../services/mockData';
import { ArrowUpRight } from 'lucide-react';

const StyleLab: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-sl-cream">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <h1 className="font-serif text-6xl text-sl-charcoal mb-4">The Style Lab</h1>
          <p className="text-lg font-light text-sl-grey max-w-xl">
            A digital atelier of trends, influencer breakdowns, and cultural fusion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {MOCK_STORIES.map((story, idx) => (
            <div key={story.id} className={`group relative bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ${idx === 2 ? 'lg:col-span-2 flex flex-col md:flex-row' : ''}`}>
              <div className={`overflow-hidden relative ${idx === 2 ? 'md:w-1/2 h-96' : 'aspect-[4/3]'}`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                <img 
                  src={story.image} 
                  alt={story.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-white/90 backdrop-blur text-xs uppercase tracking-widest px-3 py-1 text-sl-charcoal">
                    {story.category}
                  </span>
                </div>
              </div>
              
              <div className={`p-8 flex flex-col justify-between ${idx === 2 ? 'md:w-1/2' : ''}`}>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-[1px] bg-sl-gold"></div>
                    <span className="text-xs uppercase tracking-wider text-sl-grey">Curated by {story.influencer}</span>
                  </div>
                  <h3 className="font-serif text-3xl text-sl-charcoal mb-4 group-hover:text-sl-gold transition-colors">
                    {story.title}
                  </h3>
                  <p className="font-light text-stone-600 leading-relaxed mb-6">
                    {story.excerpt}
                  </p>
                </div>
                
                <button className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-sl-charcoal group-hover:gap-4 transition-all">
                  Shop The Look <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter / CTA */}
        <div className="mt-24 bg-sl-charcoal text-white p-12 text-center md:text-left md:flex justify-between items-center">
          <div className="mb-8 md:mb-0">
            <h2 className="font-serif text-3xl mb-2">Join the Inner Circle</h2>
            <p className="font-light text-stone-400">Get early access to drops and exclusive style reports.</p>
          </div>
          <div className="flex w-full md:w-auto border-b border-white/30 focus-within:border-white transition-colors">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border-none focus:ring-0 text-white placeholder-stone-500 w-full md:w-80 py-3"
            />
            <button className="uppercase tracking-widest text-xs font-bold hover:text-sl-gold transition-colors">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleLab;