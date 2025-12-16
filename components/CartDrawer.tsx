import React from 'react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`fixed inset-0 z-50 pointer-events-none ${isOpen ? 'pointer-events-auto' : ''}`}>
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex justify-between items-center bg-white">
            <h2 className="font-serif text-2xl">Shopping Bag ({items.length})</h2>
            <button onClick={onClose} className="text-2xl font-light hover:rotate-90 transition-transform">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <span className="text-4xl opacity-20">👜</span>
                <p>Your bag is empty.</p>
                <button onClick={onClose} className="text-luxury-black underline underline-offset-4">Continue Shopping</button>
              </div>
            ) : (
              items.map((item) => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-24 h-32 object-cover" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-lg leading-snug">{item.name}</h3>
                        <p className="font-medium">R {item.price.toLocaleString()}</p>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{item.designer}</p>
                      <p className="text-sm text-gray-500">Size: {item.selectedSize}</p>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-xs text-gray-400 underline self-start hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="font-serif text-lg">Subtotal</span>
              <span className="font-medium text-lg">R {total.toLocaleString()}</span>
            </div>
            <p className="text-xs text-gray-500 mb-6 text-center">Shipping & taxes calculated at checkout.</p>
            <button className="w-full bg-luxury-black text-white py-4 font-medium tracking-wide hover:bg-neutral-800 transition-colors uppercase text-sm mb-4">
              Checkout
            </button>
            
            <div className="flex flex-col items-center gap-2">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">We Accept</p>
                <div className="flex gap-3 opacity-60">
                     {/* Visa Icon */}
                     <svg className="h-6" viewBox="0 0 48 32" fill="none">
                        <rect width="48" height="32" rx="2" fill="white" stroke="#E5E7EB"/>
                        <path d="M19.16 7.6H16.22C16.06 7.6 15.66 8.04 15.6 8.3L13.34 19.86L10.66 7.6H7.82C7.66 7.6 7.4 7.74 7.4 8C7.5 8.28 9.38 10.74 11.66 14.8C12.98 17.1 13.9 19.88 13.9 19.88H16.84L21.46 7.6H19.16ZM29.84 13.04C29.86 11.2 32.54 10.96 32.72 10.96C32.48 9.92 31.62 9.52 31.06 9.52C30.2 9.52 29.38 9.8 28.98 10.1L28.52 8.04C29.1 7.78 30.12 7.5 31.28 7.5C33.98 7.5 36.14 8.84 36.14 11.96C36.14 15.34 31.52 15.48 31.48 16.7C31.46 17.06 31.86 17.38 32.4 17.38C32.84 17.38 34.02 17.26 34.86 16.76L35.42 18.96C34.78 19.32 33.64 19.64 32.32 19.64C29.5 19.64 27.68 18.2 27.68 15.36C27.68 13.26 29.82 13.04 29.84 13.04ZM27.02 19.88H24.52L26.54 7.6H29.04L27.02 19.88ZM43.5 19.88H41.06C40.64 19.88 40.24 19.74 40.08 18.8L38.74 12.02L37.1 19.04C37.04 19.46 36.6 19.88 36.1 19.88H33.48L37.66 7.6H40.62L43.5 19.88Z" fill="#1A1F71"/>
                     </svg>
                     {/* Mastercard Icon */}
                     <svg className="h-6" viewBox="0 0 48 32" fill="none">
                        <rect width="48" height="32" rx="2" fill="white" stroke="#E5E7EB"/>
                        <circle cx="18" cy="16" r="9" fill="#EB001B"/>
                        <circle cx="30" cy="16" r="9" fill="#F79E1B"/>
                        <path d="M24 22.8C22.2 21.2 21.1 18.7 21.1 16C21.1 13.3 22.2 10.8 24 9.2C25.8 10.8 26.9 13.3 26.9 16C26.9 18.7 25.8 21.2 24 22.8Z" fill="#FF5F00"/>
                     </svg>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};