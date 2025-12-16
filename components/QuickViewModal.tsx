import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product & { selectedSize?: string }) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (product) {
        setActiveImage(product.image);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    onAddToCart({ ...product, selectedSize });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-6xl max-h-[90vh] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-300 rounded-sm">
        <button 
            onClick={onClose} 
            className="absolute top-4 right-4 z-20 p-2 bg-white/50 hover:bg-white rounded-full transition-colors backdrop-blur-sm md:hidden"
        >
            ✕
        </button>
        <button 
            onClick={onClose} 
            className="absolute top-6 right-6 z-20 hidden md:block text-gray-400 hover:text-black transition-colors"
        >
            ✕
        </button>

        {/* Image Section - Preserving 3:4 Aspect Ratio */}
        <div className="w-full md:w-1/2 bg-gray-50 flex flex-col justify-center bg-stone-100">
            <div className="relative w-full h-full flex flex-col">
                <div className="flex-1 relative overflow-hidden">
                    <img 
                        src={activeImage} 
                        alt={product.name} 
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>
                
                {/* Thumbnails */}
                <div className="flex gap-3 p-4 justify-center bg-white border-t border-gray-100 shrink-0">
                    <button 
                        onClick={() => setActiveImage(product.image)}
                        className={`border-2 transition-all ${activeImage === product.image ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                        <img src={product.image} className="w-12 h-16 object-cover" alt="Front" />
                    </button>
                    <button 
                        onClick={() => setActiveImage(product.hoverImage)}
                        className={`border-2 transition-all ${activeImage === product.hoverImage ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                        <img src={product.hoverImage} className="w-12 h-16 object-cover" alt="Detail" />
                    </button>
                </div>
            </div>
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col h-full overflow-y-auto bg-white">
            <div className="mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-accent">{product.designer}</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl mb-4 text-luxury-black leading-tight">{product.name}</h2>
            <p className="text-xl font-medium mb-6">R {product.price.toLocaleString()}</p>
            
            <div className="h-px w-full bg-gray-100 mb-6"></div>

            <div className="space-y-8 flex-1">
                <div className="text-sm text-gray-600 leading-relaxed">
                    {product.description}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Material</h4>
                        <p className="text-sm text-gray-800 font-medium">{product.material}</p>
                    </div>
                    <div>
                         <h4 className="text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Category</h4>
                        <p className="text-sm text-gray-800 font-medium">{product.category}</p>
                    </div>
                </div>

                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-3">Select Size</h4>
                    <div className="flex gap-3">
                        {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`w-12 h-12 text-xs border flex items-center justify-center transition-all duration-200
                                    ${selectedSize === size 
                                        ? 'border-black bg-black text-white shadow-md' 
                                        : 'border-gray-200 text-gray-600 hover:border-black'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2">Model is 5'10" and wearing size S.</p>
                </div>
            </div>

            <div className="mt-8 space-y-4 pt-6 border-t border-gray-100">
                <button 
                    onClick={handleAddToCart}
                    className="w-full bg-luxury-black text-white py-4 uppercase text-xs tracking-[0.25em] font-semibold hover:bg-neutral-800 transition-colors"
                >
                    Add to Bag
                </button>
                <div className="text-center">
                     <button className="text-xs text-gray-500 underline underline-offset-4 hover:text-black">View Product Details</button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};