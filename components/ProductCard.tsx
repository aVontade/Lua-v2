import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Quick View button shows on hover for all items

  return (
    <div 
      className="group cursor-pointer flex flex-col gap-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-300 rounded-2xl p-1 shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-vibrant-red/20 via-electric-blue/20 to-magenta/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative w-full h-full rounded-xl overflow-hidden">
          {/* Main Image - Always visible */}
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
          
          {/* Hover Image - Overlays main image on hover */}
          {product.hoverImage && (
            <img 
              src={product.hoverImage} 
              alt={`${product.name} alternate view`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          
          {/* Center Quick View Button - Shows on hover for all items */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isHovered ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none'}`}>
              {/* Semi-transparent overlay to separate button from image */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] rounded-xl"></div>
              <button
                  onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                  }}
                  className="relative bg-vibrant-red text-white px-10 py-4 uppercase text-xs tracking-widest font-bold hover:bg-vibrant-orange hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-xl rounded-full"
              >
                  Quick View
              </button>
          </div>

          {/* Quick Add Overlay */}
          <div className={`absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-md p-4 transform transition-transform duration-500 border-t border-gray-200/50 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="w-full bg-gradient-to-r from-luxury-black to-gray-800 text-white py-4 text-xs uppercase tracking-widest font-bold hover:from-vibrant-red hover:to-vibrant-orange transition-all duration-300 rounded-lg shadow-md"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2 px-2">
        <h4 className="text-xs font-bold uppercase tracking-widest text-electric-blue">{product.designer}</h4>
        <h3 className="font-serif text-xl text-gray-900 leading-tight group-hover:text-vibrant-red transition-colors duration-300">{product.name}</h3>
        <p className="text-sm text-gray-600 italic border-l-4 border-gold-accent pl-3 py-1">{product.material}</p>
        <div className="flex justify-between items-center">
          <p className="text-2xl font-bold text-luxury-black">R {product.price.toLocaleString()}</p>
          <span className="text-xs font-semibold uppercase tracking-wide bg-gradient-to-r from-vibrant-red/10 to-vibrant-orange/10 text-vibrant-red px-3 py-1 rounded-full">
            Exclusive
          </span>
        </div>
      </div>
    </div>
  );
};
