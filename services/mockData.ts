import { Product, StyleStory, Testimonial } from '../types';

// Updated images to be reliable product shots
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Lagos Loafer Deluxe',
    brand: 'Eko Walk',
    price: 350,
    category: 'Formal',
    region: 'Africa',
    image: 'https://images.unsplash.com/photo-1549652127-1e582e98716b?auto=format&fit=crop&w=800&q=80', // African male handmade shoe style
    isNew: true
  },
  {
    id: 'p2',
    name: 'Savannah Chelsea Boot',
    brand: 'Velluto',
    price: 420,
    category: 'Boots',
    region: 'Africa',
    image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80', // Chelsea boot
  },
  {
    id: 'p3',
    name: 'Nairobi High-Top',
    brand: 'NeoTokyo',
    price: 220,
    category: 'Sneakers',
    region: 'Asia',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80', // Nike Sneakers
  },
  {
    id: 'p4',
    name: 'Dakar Slide',
    brand: 'Nomad',
    price: 180,
    category: 'Sandals',
    region: 'Africa',
    image: 'https://images.unsplash.com/photo-1603487742131-4160d6986ba2?auto=format&fit=crop&w=800&q=80', // Slides
  },
  {
    id: 'p5',
    name: 'Oxford Classic',
    brand: 'Bond St.',
    price: 450,
    category: 'Formal',
    region: 'Europe',
    image: 'https://images.unsplash.com/photo-1614791333792-6d2c48408f6d?auto=format&fit=crop&w=800&q=80', // Formal Shoe
    isNew: true
  },
  {
    id: 'p6',
    name: 'Urban Runner',
    brand: 'TechStep',
    price: 300,
    category: 'Sneakers',
    region: 'Global',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80', // White Sneakers
  }
];

export const MOCK_STORIES: StyleStory[] = [
  {
    id: 's1',
    title: 'The Renaissance of Ankara',
    influencer: 'Amara N.',
    category: 'Ankara Fusion',
    image: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Blending traditional fabrics with modern luxury footwear silhouettes.',
    linkedProducts: ['p1', 'p4']
  },
  {
    id: 's2',
    title: 'Afro-Corporate Minimalism',
    influencer: 'Julian V.',
    category: 'Corporate Chic',
    image: 'https://images.unsplash.com/photo-1504199367641-aba8151af406?auto=format&fit=crop&w=800&q=80',
    excerpt: 'How to navigate the boardroom with understated elegance and heritage.',
    linkedProducts: ['p5', 'p2']
  },
  {
    id: 's3',
    title: 'Night City Lights',
    influencer: 'Kenji O.',
    category: 'Alternative Edge',
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Reflective materials and bold shapes for the nocturnal explorer.',
    linkedProducts: ['p3', 'p6']
  }
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Zainab Balogun',
    role: 'Fashion Curator',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80',
    text: "SHOELIFESTYLE isn't just a store; it's a movement. The Chelsea boots I bought are the perfect blend of comfort and Lagos street chic."
  },
  {
    id: 't2',
    name: 'Kwame Mensah',
    role: 'Architect',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    text: "The style concierge helped me find the perfect loafers for my gallery opening. The service is impeccable and truly understands modern African luxury."
  },
  {
    id: 't3',
    name: 'Adebayo O.',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1522512115668-c09775d6f424?auto=format&fit=crop&w=200&q=80',
    text: "Finally, a platform that celebrates our aesthetic without compromising on global standards. The user experience is buttery smooth."
  }
];