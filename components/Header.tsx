import React from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAtelier: () => void;
  onOpenAdmin: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onShopAll: () => void;
  onShoes: () => void;
  onEditorial: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  cartCount, 
  onOpenCart, 
  onOpenAtelier,
  onOpenAdmin, 
  onOpenSearch,
  onOpenAccount,
  onShopAll,
  onShoes,
  onEditorial 
}) => {
  const scrollToDesigners = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById('designers-section');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-sm transition-all duration-300">
      <div className="bg-gradient-to-r from-vibrant-red via-electric-blue to-magenta text-white text-center py-3 text-xs uppercase tracking-widest font-bold">
        ✨ Complimentary Shipping to RSA on Orders Over R9000 ✨
      </div>
      <div className="container mx-auto px-6 py-5 flex justify-between items-center">
        {/* Left Nav */}
        <nav className="hidden md:flex space-x-10 text-sm font-semibold tracking-wide">
          <button onClick={onOpenAtelier} className="text-gray-800 hover:text-vibrant-red hover:scale-105 transition-all duration-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-vibrant-red rounded-full"></span>
            Atelier
          </button>
          <a href="#designers" onClick={scrollToDesigners} className="text-gray-800 hover:text-electric-blue hover:scale-105 transition-all duration-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-electric-blue rounded-full"></span>
            Designers
          </a>
          <button onClick={onShopAll} className="text-gray-800 hover:text-vibrant-orange hover:scale-105 transition-all duration-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-vibrant-orange rounded-full"></span>
            Clothing
          </button>
          <button onClick={onShoes} className="text-gray-800 hover:text-magenta hover:scale-105 transition-all duration-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-magenta rounded-full"></span>
            Shoes
          </button>
          <button onClick={onEditorial} className="text-gray-800 hover:text-gold-accent hover:scale-105 transition-all duration-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-gold-accent rounded-full"></span>
            Editorial
          </button>
        </nav>

        {/* Mobile Menu Icon (Placeholder) */}
        <div className="md:hidden flex items-center gap-4">
            <button className="text-3xl text-luxury-black">≡</button>
            <button onClick={onOpenAtelier} className="text-xs uppercase tracking-widest border-2 border-vibrant-red text-vibrant-red px-4 py-2 rounded-full font-bold hover:bg-vibrant-red hover:text-white transition-all">Atelier</button>
        </div>

        {/* Logo LUA */}
        <div className="absolute left-1/2 transform -translate-x-1/2 cursor-pointer flex flex-col items-center" onClick={onShopAll}>
          <div className="flex items-center gap-2">
             <span className="font-serif text-4xl font-bold tracking-tighter text-luxury-black">L</span>
             <div className="relative">
                <span className="font-serif text-4xl font-bold tracking-tighter bg-gradient-to-r from-vibrant-red to-electric-blue bg-clip-text text-transparent">U</span>
                {/* Crescent Moon Accent */}
                <svg className="absolute -top-2 -right-3 w-4 h-4 text-vibrant-red animate-pulse" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
                </svg>
             </div>
             <span className="font-serif text-4xl font-bold tracking-tighter text-luxury-black">A</span>
          </div>
          <span className="text-[0.6rem] uppercase tracking-[0.4em] text-gray-500 mt-2 font-bold">LUMIÈRE AFRIQUE</span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-8 text-sm">
          <button onClick={onOpenAdmin} className="hidden md:block text-gray-600 hover:text-vibrant-red hover:scale-105 transition-all duration-300 font-medium">Dashboard</button>
          <button onClick={onOpenSearch} className="hidden md:block text-gray-600 hover:text-electric-blue hover:scale-105 transition-all duration-300">Search</button>
          <button onClick={onOpenAccount} className="hidden md:block text-gray-600 hover:text-magenta hover:scale-105 transition-all duration-300">Account</button>
          <button onClick={onOpenCart} className="relative group">
            <div className="flex items-center gap-2 bg-gradient-to-r from-gray-100 to-gray-200 px-5 py-3 rounded-full hover:from-vibrant-red/10 hover:to-vibrant-orange/10 transition-all duration-300 border border-gray-300/50">
              <span className="text-lg font-bold text-luxury-black">Shopping Bag</span>
              {cartCount > 0 && (
                <span className="bg-gradient-to-r from-vibrant-red to-vibrant-orange text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-lg">
                  {cartCount}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
