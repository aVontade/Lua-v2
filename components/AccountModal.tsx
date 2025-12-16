import React, { useState } from 'react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div 
            className="absolute inset-0 bg-luxury-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
            onClick={onClose} 
        />
        
        {/* Modal */}
        <div className="relative bg-white w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-300">
            <button 
                onClick={onClose} 
                className="absolute top-4 right-4 text-gray-400 hover:text-black hover:rotate-90 transition-all p-2"
            >
                ✕
            </button>
            
            <div className="p-8 md:p-12">
                <div className="text-center mb-10">
                    <h2 className="font-serif text-3xl mb-3 text-luxury-black">
                        {mode === 'signin' ? 'Welcome Back' : 'Join the Atelier'}
                    </h2>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">
                        {mode === 'signin' ? 'Access your curated wishlist' : 'Begin your journey'}
                    </p>
                </div>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    {mode === 'register' && (
                         <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                            <input 
                                type="text" 
                                className="w-full border-b border-gray-300 py-2 text-sm focus:border-black focus:outline-none transition-colors placeholder:text-gray-300"
                                placeholder="Enter your name"
                            />
                        </div>
                    )}
                    <div className="space-y-1">
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                        <input 
                            type="email" 
                            className="w-full border-b border-gray-300 py-2 text-sm focus:border-black focus:outline-none transition-colors placeholder:text-gray-300"
                            placeholder="name@example.com"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500">Password</label>
                        <input 
                            type="password" 
                            className="w-full border-b border-gray-300 py-2 text-sm focus:border-black focus:outline-none transition-colors placeholder:text-gray-300"
                            placeholder="••••••••"
                        />
                    </div>

                    <button className="w-full bg-luxury-black text-white py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-neutral-800 transition-colors mt-4">
                        {mode === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-500 space-y-4">
                    {mode === 'signin' ? (
                        <>
                            <p className="hover:text-black cursor-pointer underline underline-offset-4 decoration-gray-300 hover:decoration-black transition-all">Forgot Password?</p>
                            <div className="border-t border-gray-100 pt-6">
                                <p>New to Lumière?</p>
                                <button onClick={() => setMode('register')} className="text-black font-bold uppercase text-xs tracking-wider mt-2 hover:opacity-70 transition-opacity">Create an account</button>
                            </div>
                        </>
                    ) : (
                        <div className="border-t border-gray-100 pt-6">
                            <p>Already a member?</p>
                            <button onClick={() => setMode('signin')} className="text-black font-bold uppercase text-xs tracking-wider mt-2 hover:opacity-70 transition-opacity">Sign in</button>
                        </div>
                    )}
                </div>
            </div>
            
            {/* Footer decoration */}
            <div className="h-1 w-full bg-gold-accent"></div>
        </div>
    </div>
  );
};