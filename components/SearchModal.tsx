import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, products, onProductClick }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
        // Focus input after animation
        setTimeout(() => inputRef.current?.focus(), 100);
    } else {
        // Clear query on close delay to avoid flickering
        setTimeout(() => setQuery(''), 300);
    }
  }, [isOpen]);

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.designer.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery) ||
      p.material.toLowerCase().includes(lowerQuery)
    );
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white/95 backdrop-blur-md animate-in slide-in-from-top-4 duration-300">
      <div className="container mx-auto px-6 py-8 h-full flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 shrink-0">
             <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500">Search Collection</h2>
             <button onClick={onClose} className="text-2xl hover:rotate-90 transition-transform p-2">✕</button>
        </div>
        
        {/* Input */}
        <div className="shrink-0">
            <input 
                ref={inputRef}
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for items, designers, or inspiration..."
                className="w-full text-3xl md:text-5xl font-serif border-b border-gray-200 py-4 focus:outline-none focus:border-luxury-black bg-transparent placeholder:text-gray-300 transition-colors"
            />
        </div>

        {/* Results Area */}
        <div className="mt-12 overflow-y-auto flex-1 no-scrollbar pb-12">
            {query.trim() === '' ? (
                <div className="text-gray-400 text-sm">
                    <p className="mb-6 text-xs font-bold uppercase tracking-wider text-gray-300">Trending Now</p>
                    <div className="flex flex-wrap gap-3">
                        {['Kente', 'Silk', 'Maxi Dress', 'Tongoro', 'Gold', 'Blazer'].map(term => (
                            <button 
                                key={term} 
                                onClick={() => setQuery(term)}
                                className="px-5 py-2 border border-gray-200 rounded-full hover:border-black hover:text-black hover:bg-white transition-all duration-300"
                            >
                                {term}
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    <p className="text-xs text-gray-400 mb-8">{filteredProducts.length} results found</p>
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
                            {filteredProducts.map(product => (
                                <div 
                                    key={product.id} 
                                    className="group cursor-pointer"
                                    onClick={() => {
                                        onProductClick(product);
                                        onClose();
                                    }}
                                >
                                    <div className="aspect-[3/4] overflow-hidden mb-4 bg-gray-100 relative">
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{product.designer}</h4>
                                        <h3 className="font-serif text-sm truncate group-hover:underline underline-offset-4">{product.name}</h3>
                                        <p className="text-sm font-medium">R {product.price.toLocaleString()}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-gray-400">
                            <span className="text-4xl block mb-4 opacity-30">⚲</span>
                            <p className="font-serif italic text-xl">No treasures found.</p>
                            <p className="text-sm mt-2">Try adjusting your search terms or browse our categories.</p>
                        </div>
                    )}
                </>
            )}
        </div>
      </div>
    </div>
  );
};