import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

const CATEGORIES = ['Dresses', 'Gowns', 'Jackets', 'Tops', 'Jumpsuits', 'Two-Piece', 'Shoes'];
const MATERIALS = ['Wax Print', 'Kente', 'Adire', 'Ankara', 'Bogolan', 'Silk Blend', 'Leather', 'Aso Oke'];

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  isOpen, 
  onClose, 
  products, 
  onAddProduct, 
  onUpdateProduct, 
  onDeleteProduct 
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [name, setName] = useState('');
  const [designer, setDesigner] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [material, setMaterial] = useState(MATERIALS[0]);
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [hoverImagePreview, setHoverImagePreview] = useState<string>('');
  
  const [isGenerating, setIsGenerating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const hoverFileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDesigner('');
    setPrice('');
    setCategory(CATEGORIES[0]);
    setMaterial(MATERIALS[0]);
    setDescription('');
    setImagePreview('');
    setHoverImagePreview('');
    setIsGenerating(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (hoverFileInputRef.current) hoverFileInputRef.current.value = '';
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setDesigner(product.designer);
    setPrice(product.price.toString());
    setCategory(product.category);
    setMaterial(product.material);
    setDescription(product.description);
    setImagePreview(product.image);
    setHoverImagePreview(product.hoverImage);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isHover: boolean) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      if (isHover) setHoverImagePreview(url);
      else setImagePreview(url);
    }
  };

  const handleGenerateMaterialImage = async () => {
    if (!process.env.API_KEY || !material) return;
    
    setIsGenerating(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `High resolution, photorealistic close-up texture of ${material} African fabric. Intricate details, vibrant colors, studio lighting. Flat lay swatch.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: prompt }] },
        });

        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    const base64EncodeString = part.inlineData.data;
                    const imageUrl = `data:image/png;base64,${base64EncodeString}`;
                    setImagePreview(imageUrl);
                    // Also set hover image to the same if empty
                    if (!hoverImagePreview) setHoverImagePreview(imageUrl);
                    break;
                }
            }
        }
    } catch (error) {
        console.error("Failed to generate material swatch", error);
        alert("Failed to generate image. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !price || !designer || !imagePreview) {
      alert("Please fill in all required fields and upload at least the main image.");
      return;
    }

    const productData: Product = {
      id: editingId || Date.now().toString(),
      name,
      designer,
      price: parseFloat(price),
      category,
      material,
      description,
      image: imagePreview,
      hoverImage: hoverImagePreview || imagePreview, // Fallback to main image
    };

    if (editingId) {
      onUpdateProduct(productData);
    } else {
      onAddProduct(productData);
    }
    
    resetForm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-luxury-black/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-6xl h-[90vh] shadow-2xl flex flex-col md:flex-row overflow-hidden rounded-sm animate-in zoom-in-95 duration-300">
        
        {/* Left Column: Form */}
        <div className="w-full md:w-1/3 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
          <div className="p-6 border-b border-gray-200 bg-white">
            <h2 className="font-serif text-2xl text-luxury-black">
              {editingId ? 'Edit Masterpiece' : 'Curate New Item'}
            </h2>
            <p className="text-xs text-gray-500 mt-1">Manage your boutique inventory</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Image Uploads */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Main Image</label>
                    {imagePreview && (
                        <button 
                            type="button" 
                            onClick={() => setImagePreview('')} 
                            className="text-[10px] text-red-500 hover:underline"
                        >
                            Clear
                        </button>
                    )}
                  </div>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-[3/4] bg-white border-2 border-dashed border-gray-300 hover:border-black cursor-pointer flex flex-col items-center justify-center transition-colors relative overflow-hidden group"
                  >
                    {isGenerating ? (
                         <div className="flex flex-col items-center gap-2">
                            <div className="w-6 h-6 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
                            <span className="text-[10px] text-gray-500">Weaving...</span>
                         </div>
                    ) : imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <span className="text-2xl text-gray-300 group-hover:text-black transition-colors">+</span>
                        <span className="text-[10px] text-gray-400 mt-1">Upload</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRef} onChange={(e) => handleImageUpload(e, false)} className="hidden" accept="image/*" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Hover Image</label>
                  <div 
                    onClick={() => hoverFileInputRef.current?.click()}
                    className="aspect-[3/4] bg-white border-2 border-dashed border-gray-300 hover:border-black cursor-pointer flex flex-col items-center justify-center transition-colors relative overflow-hidden"
                  >
                    {hoverImagePreview ? (
                      <img src={hoverImagePreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <span className="text-2xl text-gray-300">+</span>
                        <span className="text-[10px] text-gray-400 mt-1">Optional</span>
                      </>
                    )}
                  </div>
                   <input type="file" ref={hoverFileInputRef} onChange={(e) => handleImageUpload(e, true)} className="hidden" accept="image/*" />
                </div>
              </div>

              {/* Text Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">Product Name</label>
                  <input 
                    value={name} onChange={e => setName(e.target.value)} 
                    className="w-full border-gray-300 border p-2 text-sm focus:border-black focus:outline-none" 
                    placeholder="e.g. The Ashanti Gown"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1">Price (R)</label>
                    <input 
                      type="number" value={price} onChange={e => setPrice(e.target.value)} 
                      className="w-full border-gray-300 border p-2 text-sm focus:border-black focus:outline-none" 
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1">Designer</label>
                    <input 
                      value={designer} onChange={e => setDesigner(e.target.value)} 
                      className="w-full border-gray-300 border p-2 text-sm focus:border-black focus:outline-none" 
                      placeholder="Brand Name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1">Category</label>
                    <select 
                      value={category} onChange={e => setCategory(e.target.value)} 
                      className="w-full border-gray-300 border p-2 text-sm focus:border-black focus:outline-none bg-white"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1">Material</label>
                    <select 
                      value={material} onChange={e => setMaterial(e.target.value)} 
                      className="w-full border-gray-300 border p-2 text-sm focus:border-black focus:outline-none bg-white"
                    >
                       {MATERIALS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    {/* Generator Button */}
                    <button
                        type="button"
                        onClick={handleGenerateMaterialImage}
                        disabled={isGenerating}
                        className="mt-2 w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-black py-2 text-[10px] uppercase tracking-wider font-bold transition-colors border border-gray-300"
                    >
                        <span>✨</span>
                        {isGenerating ? 'Generating...' : `Generate ${material} Swatch`}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1">Description</label>
                  <textarea 
                    value={description} onChange={e => setDescription(e.target.value)} 
                    className="w-full border-gray-300 border p-2 text-sm focus:border-black focus:outline-none h-24 resize-none" 
                    placeholder="Describe the craftsmanship..."
                  />
                </div>
              </div>

            </form>
          </div>

          <div className="p-6 border-t border-gray-200 bg-white">
            <button 
              onClick={handleSubmit}
              className="w-full bg-luxury-black text-white py-3 uppercase text-xs tracking-widest font-bold hover:bg-neutral-800 transition-colors"
            >
              {editingId ? 'Update Collection' : 'Add to Collection'}
            </button>
            {editingId && (
               <button 
                onClick={resetForm}
                className="w-full mt-2 text-gray-500 text-xs hover:text-black underline"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </div>

        {/* Right Column: List */}
        <div className="w-full md:w-2/3 bg-white flex flex-col h-full relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black z-10">✕</button>
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-end">
               <div>
                  <h3 className="font-serif text-xl">Current Inventory</h3>
                  <p className="text-xs text-gray-500">{products.length} Items Listed</p>
               </div>
               {/* Search placeholder */}
               <input placeholder="Search..." className="border-b border-gray-300 pb-1 text-sm focus:outline-none focus:border-black w-48" />
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-4">
                {products.map(product => (
                  <div key={product.id} className="flex gap-4 p-3 border border-gray-100 hover:border-gray-300 transition-colors group rounded-sm items-center">
                    <img src={product.image} alt={product.name} className="w-16 h-20 object-cover bg-gray-100" />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                         <h4 className="font-serif font-medium truncate">{product.name}</h4>
                         <span className="text-sm font-bold">R{product.price}</span>
                      </div>
                      <p className="text-xs text-gray-500">{product.designer} • {product.category}</p>
                      <p className="text-xs text-gray-400 truncate mt-1">{product.description}</p>
                    </div>

                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="p-2 hover:bg-gray-100 rounded text-gray-600 hover:text-black"
                        title="Edit"
                      >
                        ✎
                      </button>
                      <button 
                        onClick={() => {
                          if(window.confirm('Are you sure you want to remove this item from the collection?')) {
                            onDeleteProduct(product.id);
                          }
                        }}
                        className="p-2 hover:bg-red-50 rounded text-gray-400 hover:text-red-600"
                        title="Delete"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </div>

      </div>
    </div>
  );
};