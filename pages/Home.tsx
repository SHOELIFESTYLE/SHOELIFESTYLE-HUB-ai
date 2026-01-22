import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { MOCK_PRODUCTS, MOCK_STORIES, MOCK_TESTIMONIALS } from '../services/mockData';

const Home: React.FC = () => {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="bg-sl-cream min-h-screen">
      {/* Hero Section with Image - Handmade Ankle Boots */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1920&q=80"
            alt="Handmade ankle boots details"
            className="w-full h-full object-cover brightness-[0.7] animate-in fade-in duration-1000"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          {/* Removed Text Header */}
          
          <div className="flex flex-col md:flex-row gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 mt-32">
            <Link 
              to="/shop" 
              className="bg-green-600 text-white px-10 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-green-600 transition-colors duration-300 shadow-xl font-bold rounded-sm"
            >
              Shop Collection
            </Link>
            <Link 
              to="/style-lab" 
              className="border-2 border-white bg-transparent backdrop-blur-sm text-white px-10 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-sl-charcoal transition-colors duration-300 rounded-sm font-bold"
            >
              Discover Trends
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products (The Collector) */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="text-green-600 uppercase tracking-widest text-xs font-bold">Curated Selection</span>
            <h2 className="font-serif text-4xl text-sl-charcoal mt-2">Latest Arrivals</h2>
          </div>
          <Link to="/shop" className="group flex items-center text-sm uppercase tracking-widest text-sl-charcoal hover:text-green-600 transition-colors">
            View All 
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Style Lab Teaser (The Trend Hunter) */}
      <section className="py-24 bg-white text-sl-charcoal relative overflow-hidden border-t border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 order-2 lg:order-1">
              <span className="text-green-600 uppercase tracking-widest text-xs font-bold">The Style Lab</span>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight text-sl-charcoal">
                Deconstructing Global Aesthetics
              </h2>
              <p className="text-sl-grey font-light text-lg leading-relaxed max-w-md">
                From the bustling streets of Lagos to the runways of Milan. Explore our editorial deep dives into the trends shaping the footwear industry today.
              </p>
              <Link 
                to="/style-lab" 
                className="inline-block border-b-2 border-green-600 pb-1 uppercase tracking-widest text-sm hover:text-green-600 transition-colors font-bold"
              >
                Read the Stories
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-4 order-1 lg:order-2">
              <img src={MOCK_STORIES[0].image} alt="Story 1" className="w-full h-80 object-cover mt-12 rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500 brightness-105" />
              <img src={MOCK_STORIES[1].image} alt="Story 2" className="w-full h-80 object-cover rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500 delay-75 brightness-105" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-sl-cream border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-green-600 uppercase tracking-widest text-xs font-bold">Community Voices</span>
            <h2 className="font-serif text-4xl text-sl-charcoal mt-2">What People Are Saying</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-stone-100">
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-green-500 p-0.5"
                  />
                  <div>
                    <h4 className="font-serif text-lg text-sl-charcoal font-bold">{testimonial.name}</h4>
                    <p className="text-xs uppercase tracking-wider text-green-600 font-semibold">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4 text-green-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sl-charcoal font-light italic leading-relaxed">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <h3 className="font-serif text-xl mb-3 font-bold">Expert Curated</h3>
            <p className="text-sm text-sl-grey font-light">Every item is hand-picked by our seasoned fashion directors.</p>
          </div>
          <div className="p-6 md:border-l md:border-r border-stone-200">
            <h3 className="font-serif text-xl mb-3 font-bold">Global Access</h3>
            <p className="text-sm text-sl-grey font-light">Direct connections to premium regional brands worldwide.</p>
          </div>
          <div className="p-6">
            <h3 className="font-serif text-xl mb-3 font-bold">Secure Commerce</h3>
            <p className="text-sm text-sl-grey font-light">Encrypted transactions and guaranteed authenticity.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;