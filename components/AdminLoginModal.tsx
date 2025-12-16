import React, { useState } from 'react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded credentials for demo
    if (username === 'admin' && password === 'lua123') {
        onLogin();
        onClose();
        setUsername('');
        setPassword('');
        setError('');
    } else {
        setError('Invalid credentials provided.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
            onClick={onClose} 
        />
        
        <div className="relative bg-luxury-black border border-gray-800 w-full max-w-sm p-8 shadow-2xl animate-in zoom-in-95 duration-300">
             <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">✕</button>
             
             <div className="text-center mb-8">
                <div className="inline-block border border-gray-600 p-3 mb-4 rounded-full text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                </div>
                <h2 className="font-serif text-2xl text-white">LUA Dashboard</h2>
                <p className="text-xs text-gray-400 mt-2">Restricted Access</p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Username</label>
                    <input 
                        type="text" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:border-white focus:outline-none transition-colors placeholder-gray-600"
                        placeholder="Enter admin ID"
                    />
                </div>
                <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-2">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:border-white focus:outline-none transition-colors placeholder-gray-600"
                        placeholder="••••••••"
                    />
                </div>
                
                {error && <p className="text-[#FF2800] text-xs text-center">{error}</p>}

                <button className="w-full bg-white text-black py-3 uppercase text-xs tracking-[0.2em] font-bold hover:bg-gray-200 transition-colors mt-2">
                    Authenticate
                </button>
             </form>
        </div>
    </div>
  );
};