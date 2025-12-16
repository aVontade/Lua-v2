import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { GeminiStylist } from './components/GeminiStylist';
import { DesignStudio } from './components/DesignStudio';
import { FeaturedDesigners } from './components/FeaturedDesigners';
import { QuickViewModal } from './components/QuickViewModal';
import { EditorialModal } from './components/EditorialModal';
import { AdminPanel } from './components/AdminPanel';
import { AdminLoginModal } from './components/AdminLoginModal';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';
import { PRODUCTS, HERO_SLIDES } from './constants';
import { Product, CartItem, FilterState, Design } from './types';

const App: React.FC = () => {
  // Product State initialization
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [savedDesigns, setSavedDesigns] = useState<Design[]>([]);
  
  // Modals & Drawers State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAtelierOpen, setIsAtelierOpen] = useState(false);
  const [isEditorialOpen, setIsEditorialOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  // Filters State
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeDesigner, setActiveDesigner] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-scroll Hero Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Admin Actions
  const handleAdminClick = () => {
    if (isAdminLoggedIn) {
        setIsAdminOpen(true);
    } else {
        setIsAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    setIsAdminOpen(true);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addToCart = (product: Product & { selectedSize?: string }) => {
    const sizeToAdd = product.selectedSize || 'M';
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === sizeToAdd);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === sizeToAdd)
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: sizeToAdd }]; 
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSaveDesign = (design: Design) => {
    setSavedDesigns(prev => [design, ...prev]);
  };

  const handleCategorySelect = (category: string | null) => {
    setActiveCategory(category);
    setActiveDesigner(null);
    if (!category) return;
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDesignerSelect = (designer: string | null) => {
    setActiveDesigner(designer);
    setActiveCategory(null);
    if (!designer) return;
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleShopAll = () => {
    setActiveCategory(null);
    setActiveDesigner(null);
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleShoes = () => {
    setActiveCategory('Shoes');
    setActiveDesigner(null);
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEditorial = () => {
    document.getElementById('editorial-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    let result = products;
    if (activeDesigner) {
      result = result.filter(p => p.designer === activeDesigner);
    }
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }
    return result;
  }, [products, activeCategory, activeDesigner]);

  const categories: string[] = Array.from(new Set(products.map(p => p.category)));
  const allDesigners: string[] = Array.from(new Set(products.map(p => p.designer)));

  return (
    <div className="min-h-screen bg-white text-luxury-black font-sans antialiased selection:bg-black selection:text-white">
      <Header 
        cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenAtelier={() => setIsAtelierOpen(true)}
        onOpenAdmin={handleAdminClick}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onShopAll={handleShopAll}
        onShoes={handleShoes}
        onEditorial={handleEditorial}
      />
      
      {/* Hero Section - Slider */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-gray-900">
        {HERO_SLIDES.map((slide, index) => (
            <div 
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            >
                <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-black/20" /> 
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-6">
                    <span className="text-sm uppercase tracking-[0.3em] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                        {slide.subtitle}
                    </span>
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 italic whitespace-pre-line animate-in fade-in zoom-in-95 duration-1000">
                        {slide.title}
                    </h2>
                    <div className="flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                        <button 
                        onClick={() => {
                            handleCategorySelect(null);
                            handleDesignerSelect(null);
                            document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-gradient-to-r from-vibrant-red to-vibrant-orange text-white px-12 py-5 uppercase text-xs tracking-widest font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                        Shop The Runway
                        </button>
                        <button 
                        onClick={() => setIsAtelierOpen(true)}
                        className="border-2 border-white text-white px-12 py-5 uppercase text-xs tracking-widest font-bold hover:bg-white hover:text-black hover:border-electric-blue transition-all duration-300 backdrop-blur-xs"
                        >
                        Design Your Own
                        </button>
                    </div>
                </div>
            </div>
        ))}
        
        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
            {HERO_SLIDES.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/80'}`}
                />
            ))}
        </div>
      </section>

      {/* Main Content Area */}
      <main className="container mx-auto px-6 py-16" id="product-grid">
        
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-12 sticky top-32 self-start hidden md:block">
            <div>
              <h3 className="font-serif text-lg mb-6 border-b pb-2">Categories</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li 
                  className={`cursor-pointer hover:text-black transition-colors ${activeCategory === null && activeDesigner === null ? 'font-bold text-black' : ''}`}
                  onClick={() => { handleCategorySelect(null); handleDesignerSelect(null); }}
                >
                  All Items
                </li>
                {categories.map(cat => (
                  <li 
                    key={cat}
                    className={`cursor-pointer hover:text-black transition-colors ${activeCategory === cat ? 'font-bold text-black' : ''}`}
                    onClick={() => handleCategorySelect(cat)}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg mb-6 border-b pb-2">Designers</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                {allDesigners.map(designer => (
                  <li 
                    key={designer}
                    className={`cursor-pointer hover:text-black transition-colors ${activeDesigner === designer ? 'font-bold text-black' : ''}`}
                    onClick={() => handleDesignerSelect(designer)}
                  >
                    {designer}
                  </li>
                ))}
              </ul>
            </div>

             <div>
              <h3 className="font-serif text-lg mb-6 border-b pb-2">Materials</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="cursor-pointer hover:text-black">Kente</li>
                <li className="cursor-pointer hover:text-black">Ankara (Wax)</li>
                <li className="cursor-pointer hover:text-black">Adire (Indigo)</li>
                <li className="cursor-pointer hover:text-black">Bogolan</li>
              </ul>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <div className="flex flex-col">
                <span className="text-sm text-gray-500">{filteredProducts.length} Results</span>
                {(activeDesigner || activeCategory) && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-serif italic text-xl">
                      {activeDesigner ? `Collection: ${activeDesigner}` : `Category: ${activeCategory}`}
                    </span>
                    <button 
                      onClick={() => { handleCategorySelect(null); handleDesignerSelect(null); }}
                      className="text-xs text-gray-400 underline ml-2"
                    >
                      Clear Filter
                    </button>
                  </div>
                )}
              </div>
              <div className="flex gap-4 text-sm font-medium">
                <span>Sort by:</span>
                <select className="bg-transparent border-none focus:ring-0 cursor-pointer">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
                <div className="py-24 text-center">
                    <p className="text-xl font-serif text-gray-400">No treasures found in this collection.</p>
                    <button onClick={handleShopAll} className="mt-4 text-sm underline">View all items</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map(product => (
                    <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart}
                    onQuickView={setQuickViewProduct}
                    />
                ))}
                </div>
            )}

            {/* Pagination Placeholder */}
            {filteredProducts.length > 6 && (
              <div className="mt-20 flex justify-center space-x-2">
                <span className="w-8 h-8 flex items-center justify-center border border-black bg-black text-white text-xs cursor-pointer">1</span>
                <span className="w-8 h-8 flex items-center justify-center border border-gray-200 text-gray-500 text-xs hover:border-black hover:text-black transition-colors cursor-pointer">2</span>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Featured Designers Section */}
      <FeaturedDesigners onExploreCollection={handleDesignerSelect} />

      {/* Editorial / Brand Story */}
      <section id="editorial-section" className="bg-neutral-50 py-32 mt-0">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/2">
                    <div className="relative p-4 border border-gray-200">
                        <img src="https://images.unsplash.com/photo-1577239031121-66c3a51f92c3?q=80&w=1000&auto=format&fit=crop" alt="The Weaver" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700" />
                        <div className="absolute -bottom-6 -right-6 bg-luxury-black text-white p-6 hidden md:block">
                            <p className="font-serif italic text-xl">"Tradition is not the worship of ashes,<br/>but the preservation of fire."</p>
                        </div>
                    </div>
                </div>
                <div className="lg:w-1/2 max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-accent mb-4 block">Editorial • Vol. 04</span>
                    <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">The Weaver's Hand: <br/>A Love Letter to Tradition</h2>
                    <div className="space-y-6 text-gray-600 leading-relaxed font-light text-lg">
                        <p>
                            In the quiet villages of Bonwire, the rhythm of the loom is the heartbeat of the community. Here, Kente is not merely fabric; it is a written language, a history book woven in vibrant strands of silk and cotton. Each geometric pattern holds a proverb, a whisper of royalty, a prayer for the future.
                        </p>
                        <p>
                            At Lumière Afrique, we believe that true luxury lies in this continuity. When you wear a garment from our collection, you are not just wearing a trend. You are wearing the legacy of the Adire dyers of Abeokuta, who paint the cosmos with indigo resist dye. You are wearing the strength of the Bogolan artisans of Mali, who use the earth itself to dye their cloth.
                        </p>
                        <p>
                            We invite you to step beyond the aesthetic. To touch the texture of history. To wear the stories of a continent rising, reinventing, and reclaiming its narrative on the global stage. This is not just fashion. This is heritage, reborn.
                        </p>
                    </div>
                    <div className="mt-10">
                        <button 
                            onClick={() => setIsEditorialOpen(true)}
                            className="border-b-2 border-black pb-2 uppercase text-xs tracking-[0.2em] font-bold hover:text-gold-accent hover:border-gold-accent transition-colors"
                        >
                            Read Full Story
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-luxury-black text-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
          <div className="space-y-4">
            <h4 className="font-serif text-lg">LUMIÈRE AFRIQUE</h4>
            <p className="text-gray-400">Curating the finest contemporary African luxury fashion for the global citizen.</p>
          </div>
          <div>
            <h5 className="font-bold uppercase tracking-wider mb-4 text-xs text-gray-500">Customer Care</h5>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white">Size Guide</a></li>
              <li><a href="#" className="hover:text-white">Track Order</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold uppercase tracking-wider mb-4 text-xs text-gray-500">Company</h5>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Sustainability</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold uppercase tracking-wider mb-4 text-xs text-gray-500">Connect</h5>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-white">IG</a>
              <a href="#" className="hover:text-white">FB</a>
              <a href="#" className="hover:text-white">PI</a>
            </div>
            <p className="text-gray-500 text-xs">© 2024 Lumière Afrique. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Components */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onRemove={removeFromCart} 
      />
      <DesignStudio 
        isOpen={isAtelierOpen}
        onClose={() => setIsAtelierOpen(false)}
        savedDesigns={savedDesigns}
        onSaveDesign={handleSaveDesign}
      />
      <QuickViewModal 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
        product={quickViewProduct}
        onAddToCart={addToCart}
      />
      <EditorialModal 
        isOpen={isEditorialOpen}
        onClose={() => setIsEditorialOpen(false)}
      />
      <AdminLoginModal 
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLogin={handleAdminLoginSuccess}
      />
      <AdminPanel 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
      />
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
        products={products}
        onProductClick={setQuickViewProduct}
      />
      <AccountModal 
        isOpen={isAccountOpen} 
        onClose={() => setIsAccountOpen(false)} 
      />
      <GeminiStylist onOpenAtelier={() => setIsAtelierOpen(true)} />
    </div>
  );
};

export default App;
