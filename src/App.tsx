/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  ArrowRight, 
  Heart, 
  Truck, 
  ShieldCheck, 
  RefreshCw,
  Plus,
  Minus,
  Instagram,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem, AppView } from './types';
import { PRODUCTS, CATEGORIES } from './constants';

// --- Utility Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }) => {
  const variants = {
    primary: 'bg-brand-red text-white hover:bg-opacity-90',
    secondary: 'bg-brand-dark text-white hover:bg-opacity-80',
    outline: 'border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'
  };
  
  return (
    <button 
      className={`px-8 py-3 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold uppercase tracking-tight ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// --- App Component ---

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  // Cart logic
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const addToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size && item.selectedColor === color)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, selectedSize: size, selectedColor: color, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string, size: string, color: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size && item.selectedColor === color)));
  };

  const updateQuantity = (id: string, size: string, color: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size && item.selectedColor === color) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo(0, 0);
  };

  const filteredProducts = useMemo(() => {
    if (filterCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === filterCategory);
  }, [filterCategory]);

  // --- Render Sections ---

  const Navbar = () => (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-brand-border py-4">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden text-brand-dark">
            <Menu size={24} />
          </button>
          <button 
            onClick={() => { setView('home'); window.scrollTo(0, 0); }}
            className="text-3xl font-bold tracking-tighter text-brand-red pr-8"
          >
            AURA
          </button>
          <div className="hidden lg:flex items-center gap-8 text-[13px] uppercase tracking-tight font-bold">
            <button onClick={() => { setView('shop'); setFilterCategory('all'); }} className="hover:text-brand-red transition-colors">Women</button>
            <button onClick={() => { setView('shop'); setFilterCategory('dresses'); }} className="hover:text-brand-red transition-colors">Dresses</button>
            <button onClick={() => setView('about')} className="hover:text-brand-red transition-colors">Our Story</button>
            <button onClick={() => setView('contact')} className="hover:text-brand-red transition-colors">Contact</button>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-12 hidden md:block">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="Search for products..." 
                className="w-full bg-brand-grey py-2.5 px-4 rounded-md text-sm outline-none focus:ring-1 focus:ring-brand-red/20 border border-transparent focus:border-brand-border"
              />
              <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20" />
            </div>
            <button className="bg-brand-dark text-white text-[11px] uppercase font-bold px-5 rounded-md hover:bg-brand-red transition-colors shadow-sm">Search</button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1 hover:text-brand-red transition-colors relative"
          >
            <ShoppingBag size={24} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
            <span className="hidden sm:block text-xs font-bold mt-1 ml-1">${cartTotal}</span>
          </button>
        </div>
      </div>
    </nav>
  );

  const HomeView = () => (
    <div className="pt-24">
      {/* Main Hero Slider (Simple) */}
      <section className="relative aspect-[21/9] w-full overflow-hidden mb-12">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover" 
          alt="Season Essentials"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center text-center px-6">
          <div className="max-w-xl">
            <h2 className="text-white text-4xl md:text-6xl font-bold mb-6 tracking-tight uppercase">New Season Arrivals</h2>
            <p className="text-white text-lg mb-8 opacity-90">Discover the latest trends in women's fashion.</p>
            <Button className="py-4 px-12" onClick={() => setView('shop')}>Shop Now</Button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 space-y-24 pb-24">
        {/* Simple Category Grid */}
        <section>
          <h2 className="text-2xl font-bold mb-8 uppercase tracking-tight">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map(cat => (
              <div 
                key={cat.id} 
                className="group cursor-pointer flex flex-col gap-3"
                onClick={() => { setView('shop'); setFilterCategory(cat.id); }}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-brand-grey rounded-lg group/img">
                  <img 
                    src={cat.image} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    alt={cat.name} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white text-brand-dark px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest rounded shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      Explore
                    </span>
                  </div>
                </div>
                <h3 className="text-sm font-bold uppercase tracking-tight text-center group-hover:text-brand-red transition-colors">{cat.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold uppercase tracking-tight">Best Sellers</h2>
            <button onClick={() => setView('shop')} className="hidden sm:block text-xs font-bold underline hover:text-brand-red">View All</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {PRODUCTS.slice(0, 6).map(product => (
              <div 
                key={product.id} 
                className="flex flex-col gap-2 group cursor-pointer"
                onClick={() => navigateToProduct(product)}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-brand-grey rounded-lg group/img">
                   {product.isNew && <span className="absolute top-2 left-2 bg-brand-red text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase">New</span>}
                   <img 
                    src={product.images[0]} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                    alt={product.name} 
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 lg:group-hover/img:opacity-100 transition-all lg:translate-y-2 lg:group-hover/img:translate-y-0">
                      <button 
                        className="w-full bg-white text-black py-2.5 text-[10px] font-bold uppercase rounded shadow-lg hover:bg-brand-dark hover:text-white transition-colors hidden lg:block"
                        onClick={(e) => { e.stopPropagation(); navigateToProduct(product); }}
                      >
                        Quick Shop
                      </button>
                   </div>
                </div>
                <h4 className="text-xs font-medium line-clamp-1 group-hover:text-brand-red transition-colors">{product.name}</h4>
                <p className="text-sm font-bold">${product.price}</p>
                <button 
                  className="w-full bg-brand-grey text-brand-dark py-2 text-[10px] font-bold uppercase rounded lg:hidden mt-1"
                  onClick={(e) => { e.stopPropagation(); navigateToProduct(product); }}
                >
                  Quick Shop
                </button>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button variant="outline" className="w-full md:w-auto px-12 py-4" onClick={() => setView('shop')}>
               See All Products
            </Button>
          </div>
        </section>

        {/* Sales Banner */}
        <section className="bg-brand-red py-12 px-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-white shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-4xl font-bold uppercase italic tracking-tighter">Big Summer Sale</h2>
            <p className="opacity-90 font-medium">Up to 50% discount on selected summer items.</p>
          </div>
          <button 
            className="bg-white text-brand-red px-12 py-4 rounded-md text-sm font-bold uppercase tracking-tight hover:bg-brand-grey transition-all shadow-lg active:scale-95 shrink-0"
            onClick={() => setView('shop')}
          >
            View All Offers
          </button>
        </section>

        {/* Newsletter Signup (Prominent Button) */}
        <section className="bg-brand-grey py-16 px-8 rounded-2xl text-center">
          <div className="max-w-xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight">Join the AURA Insider</h2>
            <p className="text-brand-dark/60 text-sm">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <NewsletterSignup />
          </div>
        </section>
      </div>
    </div>
  );

  const NewsletterSignup = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

    const handleSubscribe = (e: React.FormEvent) => {
      e.preventDefault();
      if (!email) return;
      
      setStatus('loading');
      // Simulate API call
      setTimeout(() => {
        setStatus('success');
      }, 1500);
    };

    if (status === 'success') {
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-lg border border-green-100 shadow-sm inline-block w-full max-w-md mx-auto"
        >
          <div className="w-12 h-12 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h3 className="text-lg font-bold text-brand-dark">You're on the list!</h3>
          <p className="text-sm text-brand-dark/60 mt-1">Check your inbox for a special 15% discount code.</p>
          <button 
            onClick={() => setStatus('idle')}
            className="mt-4 text-xs font-bold uppercase tracking-tight text-brand-red hover:underline"
          >
            Subscribe another email
          </button>
        </motion.div>
      );
    }

    return (
      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input 
          type="email" 
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email" 
          className="flex-1 px-5 py-3.5 rounded-md border border-brand-border outline-none focus:border-brand-red transition-colors text-sm"
          disabled={status === 'loading'}
        />
        <button 
          type="submit"
          disabled={status === 'loading'}
          className="bg-brand-dark text-white px-8 py-3.5 rounded-md text-sm font-bold uppercase tracking-tight hover:bg-brand-red transition-all flex items-center justify-center min-w-[140px]"
        >
          {status === 'loading' ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            'Subscribe'
          )}
        </button>
      </form>
    );
  };

  const ShopView = () => (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 pb-2 border-b border-brand-ink/10">Categories</h3>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setFilterCategory('all')} 
                className={`text-sm text-left transition-all ${filterCategory === 'all' ? 'font-bold underline underline-offset-4' : 'opacity-60 hover:opacity-100'}`}
              >
                All Products
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setFilterCategory(cat.id)}
                  className={`text-sm text-left transition-all ${filterCategory === cat.id ? 'font-bold underline underline-offset-4' : 'opacity-60 hover:opacity-100'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 pb-2 border-b border-brand-ink/10">Availability</h3>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded-none border-brand-ink focus:ring-0 accent-brand-ink" />
              <span className="text-sm opacity-60 group-hover:opacity-100">In Stock only</span>
            </label>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-ink/10">
            <p className="text-xs opacity-50 uppercase tracking-widest">{filteredProducts.length} Results Found</p>
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-widest font-semibold opacity-50">Sort by:</span>
              <select className="bg-transparent text-xs font-bold uppercase tracking-widest focus:outline-none cursor-pointer">
                <option>Featured</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {filteredProducts.map(product => (
              <motion.div 
                layout
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group flex flex-col"
              >
                <div 
                  className="relative aspect-[3/4] overflow-hidden bg-brand-accent/20 cursor-pointer"
                  onClick={() => navigateToProduct(product)}
                >
                  <img 
                    src={product.images[0]} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white p-2 rounded-full shadow-sm hover:bg-brand-ink hover:text-white transition-colors">
                      <Heart size={16} />
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-1">
                  <h3 className="text-sm font-medium">{product.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <p className="font-serif">${product.price}</p>
                    {product.originalPrice && <p className="text-xs line-through opacity-40">${product.originalPrice}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ProductView = () => {
    const [selectedSize, setSelectedSize] = useState(selectedProduct?.sizes[0] || '');
    const [selectedColor, setSelectedColor] = useState(selectedProduct?.colors[0] || '');
    const [activeImg, setActiveImg] = useState(0);

    if (!selectedProduct) return null;

    return (
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Images */}
          <div className="lg:col-span-7 flex flex-col-reverse lg:flex-row gap-4">
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto no-scrollbar lg:w-20 shrink-0">
              {selectedProduct.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImg(idx)}
                  className={`relative aspect-[3/4] w-20 shrink-0 border-b-2 overflow-hidden ${activeImg === idx ? 'border-brand-ink' : 'border-transparent opacity-60'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 aspect-[4/5] bg-brand-accent/10 overflow-hidden">
              <motion.img 
                key={activeImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={selectedProduct.images[activeImg]} 
                alt="" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-brand-ink">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} strokeWidth={1.5} />)}
                </div>
                <span className="text-xs font-semibold underline opacity-50 cursor-pointer">12 Reviews</span>
                {selectedProduct.inStock < 10 && (
                  <span className="ml-auto text-[10px] font-bold text-red-500 uppercase tracking-widest animate-pulse">Running Low: {selectedProduct.inStock} left</span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-serif mb-4">{selectedProduct.name}</h1>
              <p className="text-2xl font-light font-serif">${selectedProduct.price}</p>
            </div>

            <p className="text-brand-ink/70 leading-relaxed">{selectedProduct.description}</p>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest">Select Size</span>
                  <button className="text-[10px] uppercase underline tracking-widest opacity-50 font-bold">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-2 text-sm border transition-all ${selectedSize === size ? 'bg-brand-ink text-white border-brand-ink' : 'border-brand-accent hover:border-brand-ink'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest block mb-3">Colors: {selectedColor}</span>
                <div className="flex flex-wrap gap-3">
                  {selectedProduct.colors.map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border-2 p-1 transition-all ${selectedColor === color ? 'border-brand-ink scale-110' : 'border-transparent'}`}
                    >
                       <div className="w-full h-full rounded-full bg-gray-300" style={{ backgroundColor: color.toLowerCase().replace(' ', '') }} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <Button 
                  className="w-full py-5 text-sm font-bold tracking-[0.2em] uppercase"
                  onClick={() => addToCart(selectedProduct, selectedSize, selectedColor)}
                >
                  Add to Cart
                </Button>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-brand-accent/10">
                    <Truck size={20} strokeWidth={1} />
                    <div className="text-[10px] font-bold uppercase leading-tight tracking-widest">Free Express <br />Delivery</div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-brand-accent/10">
                    <RefreshCw size={20} strokeWidth={1} />
                    <div className="text-[10px] font-bold uppercase leading-tight tracking-widest">30 Day Easy <br />Returns</div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-brand-accent/30 list-none space-y-3">
                 {selectedProduct.details.map((detail, idx) => (
                   <li key={idx} className="text-xs opacity-70 flex items-center gap-3">
                     <div className="w-1.5 h-1.5 rounded-full bg-brand-ink opacity-20" />
                     {detail}
                   </li>
                 ))}
              </div>
            </div>
          </div>
        </div>

        {/* Upsell Section */}
        <section className="mt-32">
          <h2 className="text-3xl font-serif mb-12">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.filter(p => p.id !== selectedProduct.id).slice(0, 4).map(product => (
              <div key={product.id} className="cursor-pointer group" onClick={() => navigateToProduct(product)}>
                <div className="aspect-[3/4] overflow-hidden bg-brand-accent/20 mb-4">
                  <img src={product.images[0]} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <h4 className="text-sm font-medium">{product.name}</h4>
                <p className="text-sm opacity-50">${product.price}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };

  const CartDrawer = () => (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-brand-accent/20 flex items-center justify-between">
              <h2 className="text-xl font-serif">Your Shopping Bag ({cartCount})</h2>
              <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-4 pixel-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={48} strokeWidth={1} className="mb-4" />
                  <p className="text-sm uppercase tracking-widest font-bold">Your bag is empty</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); setView('shop'); }}
                    className="mt-6 text-xs uppercase tracking-widest font-bold border-b border-brand-ink"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex gap-6">
                      <div className="w-24 aspect-[3/4] bg-brand-accent/10 overflow-hidden">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between font-medium">
                          <h4 className="text-sm">{item.name}</h4>
                          <p className="text-sm">${item.price}</p>
                        </div>
                        <p className="text-[10px] uppercase opacity-40 mt-1 font-bold tracking-widest">
                          {item.selectedSize} / {item.selectedColor}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-4 border border-brand-accent/40 px-3 py-1">
                            <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, -1)}><Minus size={12} /></button>
                            <span className="text-xs font-bold leading-none">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, 1)}><Plus size={12} /></button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                            className="text-[10px] uppercase font-bold underline opacity-40 hover:opacity-100"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-brand-accent/20 bg-brand-paper/50 space-y-6">
                <div className="flex justify-between items-center text-lg font-serif">
                  <span>Subtotal</span>
                  <span>${cartTotal}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 font-semibold text-center italic">Shipping & taxes calculated at checkout</p>
                <div className="space-y-3">
                  <Button className="w-full py-4 tracking-[0.2em] font-bold text-xs uppercase" onClick={() => { setIsCartOpen(false); setView('checkout'); }}>Proceed to Checkout</Button>
                  <div className="flex items-center justify-center gap-4 opacity-30 grayscale saturate-0 scale-75">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const Footer = () => (
    <footer className="bg-brand-dark text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <h4 className="text-3xl font-bold tracking-tighter text-brand-red italic">AURA</h4>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">Elevating your daily rotation with timeless silhouettes and premium fabrics. Join us on our journey of minimal luxury.</p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all cursor-pointer group">
                <Instagram size={18} className="group-hover:scale-110 transition-transform" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all cursor-pointer group">
                <Facebook size={18} className="group-hover:scale-110 transition-transform" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all cursor-pointer group">
                <Twitter size={18} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
          
          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-brand-red">Shop</h5>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => { setView('shop'); window.scrollTo(0, 0); }}>Women Collection</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => { setView('shop'); setFilterCategory('dresses'); window.scrollTo(0, 0); }}>Silk Dresses</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => { setView('shop'); setFilterCategory('tops'); window.scrollTo(0, 0); }}>Modern Essentials</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => { setView('shop'); setFilterCategory('bags'); window.scrollTo(0, 0); }}>Bags & Accessories</li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-brand-red">Help</h5>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="hover:text-white cursor-pointer transition-colors">Shipping Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Returns & Exchanges</li>
              <li className="hover:text-white cursor-pointer transition-colors">Size Guide</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => { setView('contact'); window.scrollTo(0, 0); }}>Contact Us</li>
            </ul>
          </div>

          <div className="space-y-6 bg-white/5 p-8 rounded-xl border border-white/10">
            <h5 className="text-xs font-bold uppercase tracking-[0.2em]">Join the Insider</h5>
            <p className="text-xs text-white/50 leading-relaxed">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/10 flex-1 text-sm outline-none px-4 py-2.5 rounded-md focus:bg-white/20 transition-all" />
              <button className="bg-brand-red text-white p-2.5 rounded-md hover:bg-white hover:text-brand-red transition-all">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <p className="opacity-30">© 2024 Aura Minimal Chic. All rights reserved.</p>
            <p className="flex items-center gap-2">
              <span className="opacity-30">Developed by</span> 
              <a href="https://mahmoud-rabea.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-brand-red hover:underline decoration-brand-red/30 underline-offset-4 transition-all">Mahmoud Rabea</a>
              <span className="opacity-30 mx-1">|</span>
              <a href="https://www.linkedin.com/in/mahmoud-rabea-456547259/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center" title="LinkedIn Profile">
                <Linkedin size={14} fill="currentColor" />
              </a>
            </p>
          </div>
          <div className="flex gap-8 opacity-30">
            <span className="cursor-pointer hover:text-white transition-all">Terms</span>
            <span className="cursor-pointer hover:text-white transition-all">Privacy</span>
            <span className="cursor-pointer hover:text-white transition-all">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <CartDrawer />
      
      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomeView />
              
              {/* Trust Section */}
              <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4 p-8 bg-brand-muted rounded-3xl border border-brand-border group hover:bg-brand-paper transition-colors duration-500">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Truck size={20} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-xl italic">Worldwide Delivery</h3>
                    <p className="text-xs text-brand-ink/50 tracking-wider leading-relaxed">Fast, tracked shipping to over 80 countries worldwide directly to your door.</p>
                  </div>
                  <div className="space-y-4 p-8 bg-brand-muted rounded-3xl border border-brand-border group hover:bg-brand-paper transition-colors duration-500">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <ShieldCheck size={20} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-xl italic">Secure Payments</h3>
                    <p className="text-xs text-brand-ink/50 tracking-wider leading-relaxed">100% secure checkout with multiple payment options for your piece of mind.</p>
                  </div>
                  <div className="space-y-4 p-8 bg-brand-muted rounded-3xl border border-brand-border group hover:bg-brand-paper transition-colors duration-500">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Star size={20} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-xl italic">Premium Quality</h3>
                    <p className="text-xs text-brand-ink/50 tracking-wider leading-relaxed">Every piece is hand-checked for the highest standard of craftsmanship and finish.</p>
                  </div>
                </div>
              </section>

              {/* Instagram Section */}
              <section className="pb-24 max-w-7xl mx-auto px-6">
                <div className="flex items-end justify-between mb-8">
                  <h2 className="text-3xl font-bold uppercase tracking-tighter">As seen on <span className="text-brand-red">Instagram</span></h2>
                  <p className="text-xs uppercase tracking-widest font-bold opacity-40">#AuraMinimalChic</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {[
                    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f',
                    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b',
                    'https://images.unsplash.com/photo-1496747611176-843222e1e57c',
                    'https://images.unsplash.com/photo-1509631179647-0177331693ae',
                    'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc',
                    'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93'
                  ].map((url, i) => (
                    <div key={i} className="aspect-square bg-brand-grey rounded-lg overflow-hidden group relative">
                      <img 
                        src={`${url}?auto=format&fit=crop&q=80&w=400`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        alt="Instagram style" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Instagram size={20} className="text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {view === 'shop' && (
            <motion.div 
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ShopView />
            </motion.div>
          )}

          {view === 'product' && (
            <motion.div 
              key="product"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProductView />
            </motion.div>
          )}

          {view === 'about' && (
            <motion.div 
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32 pb-24 max-w-4xl mx-auto px-6"
            >
              <div className="text-center space-y-8">
                <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-40">Our Story</span>
                <h2 className="text-5xl md:text-7xl font-serif">Aura: Defined by <br /> <span className="italic text-brand-ink/40">Conscious Luxury</span></h2>
                <div className="aspect-video bg-brand-accent/20 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?auto=format&fit=crop&q=80&w=1600" alt="About Aura" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-6 text-lg text-brand-ink/70 leading-relaxed max-w-2xl mx-auto text-left">
                  <p>Founded in 2024, Aura was born from a desire to strip back the noise of the fast-fashion world and focus on what truly matters: quality, silhouette, and longevity.</p>
                  <p>We believe that luxury shouldn't be defined by a price tag, but by the intention behind the design. Every fiber, every stitch, and every silhouette is curated to empower the modern woman.</p>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'contact' && (
             <motion.div 
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32 pb-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24"
            >
              <div className="space-y-8">
                <span className="text-xs font-bold uppercase tracking-[0.3em] opacity-40">Contact Us</span>
                <h2 className="text-5xl md:text-6xl font-serif">Here to help you <br />find your aura.</h2>
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-widest font-bold">Email</p>
                  <p className="text-xl font-serif">hello@auraminimal.com</p>
                </div>
                <div className="space-y-4">
                  <p className="text-sm uppercase tracking-widest font-bold">Visit Our Showroom</p>
                  <p className="text-lg opacity-60">123 Minimalist Ave, Suite 404 <br />Milan, IT 20121</p>
                </div>
              </div>
              <div className="bg-white p-12 border border-brand-accent/30 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Full Name</label>
                  <input type="text" className="w-full border-b border-brand-ink/20 py-2 outline-none focus:border-brand-ink transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Email Address</label>
                  <input type="email" className="w-full border-b border-brand-ink/20 py-2 outline-none focus:border-brand-ink transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-40">Message</label>
                  <textarea rows={4} className="w-full border-b border-brand-ink/20 py-2 outline-none focus:border-brand-ink transition-colors resize-none" />
                </div>
                <Button className="w-full py-4 text-xs font-bold tracking-[0.2em] uppercase">Send Message</Button>
              </div>
            </motion.div>
          )}

          {view === 'checkout' && (
             <motion.div 
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32 pb-24 max-w-7xl mx-auto px-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                 <div className="lg:col-span-8 space-y-12">
                   <div className="space-y-6">
                     <h2 className="text-3xl font-serif">Shipping Information</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <input type="text" placeholder="First Name" className="w-full p-4 bg-white border border-brand-accent/30 text-sm outline-none focus:border-brand-ink" />
                       <input type="text" placeholder="Last Name" className="w-full p-4 bg-white border border-brand-accent/30 text-sm outline-none focus:border-brand-ink" />
                       <input type="email" placeholder="Email" className="w-full p-4 bg-white border border-brand-accent/30 text-sm outline-none focus:border-brand-ink md:col-span-2" />
                       <input type="text" placeholder="Address" className="w-full p-4 bg-white border border-brand-accent/30 text-sm outline-none focus:border-brand-ink md:col-span-2" />
                     </div>
                   </div>
                   <div className="space-y-6">
                     <h2 className="text-3xl font-serif">Payment Method</h2>
                     <div className="space-y-4">
                        <label className="flex items-center gap-4 p-6 bg-white border border-brand-ink cursor-pointer">
                          <input type="radio" name="payment" defaultChecked className="accent-brand-ink" />
                          <div className="flex-1">
                            <p className="text-sm font-bold">Credit / Debit Card</p>
                            <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">Pay with Visa, Mastercard or AMEX</p>
                          </div>
                        </label>
                        <label className="flex items-center gap-4 p-6 bg-white border border-brand-accent/30 opacity-50 cursor-not-allowed">
                          <input type="radio" name="payment" disabled />
                          <div className="flex-1">
                            <p className="text-sm font-bold">PayPal</p>
                          </div>
                        </label>
                     </div>
                   </div>
                   <Button className="w-full py-5 text-sm font-bold tracking-[0.2em] uppercase">Complete Purchase</Button>
                 </div>

                 <div className="lg:col-span-4 bg-white border border-brand-accent/30 p-8 h-fit space-y-8 sticky top-32">
                    <h3 className="text-xl font-serif">Order Summary</h3>
                    <div className="space-y-4">
                      {cart.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="opacity-60">{item.name} x {item.quantity}</span>
                          <span>${item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-8 border-t border-brand-accent/30 space-y-2">
                       <div className="flex justify-between text-sm">
                         <span className="opacity-60">Subtotal</span>
                         <span>${cartTotal}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                         <span className="opacity-60">Shipping</span>
                         <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest">Free</span>
                       </div>
                       <div className="flex justify-between text-xl font-serif pt-4">
                         <span>Total</span>
                         <span>${cartTotal}</span>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Floating Sticky CTA on scroll for mobile (Product Page) */}
      {view === 'product' && scrolled && (
         <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 w-full p-4 bg-white/80 backdrop-blur-md z-40 lg:hidden flex gap-4 items-center border-t border-brand-accent/20"
         >
           <div className="flex-1">
             <h4 className="text-xs font-bold truncate">{selectedProduct?.name}</h4>
             <p className="text-xs font-serif">${selectedProduct?.price}</p>
           </div>
           <Button className="flex-1 py-3 text-[10px]" onClick={() => setIsCartOpen(true)}>Add to Bag</Button>
         </motion.div>
      )}
    </div>
  );
}
