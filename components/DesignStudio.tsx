import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Design } from '../types';

interface DesignStudioProps {
  isOpen: boolean;
  onClose: () => void;
  savedDesigns: Design[];
  onSaveDesign: (design: Design) => void;
}

const STYLE_CHIPS = [
  "Kente Cloth",
  "Ankara Wax Print",
  "Mermaid Silhouette",
  "Puff Sleeves",
  "Gold Embroidery",
  "Asymmetrical Hem",
  "Floor Length",
  "Off-shoulder",
  "Silk Adire"
];

const TEXTILES = [
  "Kente", "Ankara", "Adire", "Bogolan", "Aso Oke", "Shweshwe", "Kuba Cloth", "Barkcloth"
];

export const DesignStudio: React.FC<DesignStudioProps> = ({ isOpen, onClose, savedDesigns, onSaveDesign }) => {
  const [activeTab, setActiveTab] = useState<'create' | 'textile' | 'collection'>('create');
  const [prompt, setPrompt] = useState('');
  
  // generatedImage is the temporary one just created.
  // previewImage is what is shown on the right (could be generated OR from gallery).
  const [generatedResult, setGeneratedResult] = useState<{imageUrl: string; prompt: string} | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [previewPrompt, setPreviewPrompt] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (isTextileMode: boolean = false) => {
    if (!prompt.trim() || !process.env.API_KEY) return;

    setIsLoading(true);
    setError(null);
    setPreviewImage(null);
    setPreviewPrompt(null);
    setGeneratedResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let enhancedPrompt = '';
      
      if (isTextileMode) {
        enhancedPrompt = `Extreme close-up macro photography of ${prompt} African fabric texture. 
        Highly detailed weaving and thread visible. Photorealistic, 8k resolution, cinematic lighting. 
        No garments, just the flat textile pattern.`;
      } else {
        enhancedPrompt = `Create a high-fashion, photorealistic full-body runway shot of a luxury dress. 
        The design features: ${prompt}. 
        The style should be avant-garde and elegant, incorporating authentic African textures. 
        Lighting should be cinematic studio lighting. 8k resolution.`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: enhancedPrompt }],
        },
      });

      let imageFound = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64EncodeString}`;
            
            setGeneratedResult({ imageUrl, prompt });
            setPreviewImage(imageUrl);
            setPreviewPrompt(prompt);
            imageFound = true;
            break;
          }
        }
      }

      if (!imageFound) {
        throw new Error("No image generated");
      }

    } catch (err) {
      console.error(err);
      setError("Our digital artisans are currently busy. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const saveToLookbook = () => {
    if (generatedResult) {
      const newDesign: Design = {
        id: Date.now().toString(),
        imageUrl: generatedResult.imageUrl,
        prompt: generatedResult.prompt,
        createdAt: Date.now(),
      };
      onSaveDesign(newDesign);
      setGeneratedResult(null); // Clear "unsaved" state
      setActiveTab('collection');
    }
  };

  const addChip = (chip: string) => {
    setPrompt(prev => prev ? `${prev}, ${chip}` : chip);
  };

  const handleGalleryClick = (design: Design) => {
    setPreviewImage(design.imageUrl);
    setPreviewPrompt(design.prompt);
    setGeneratedResult(null); // Clear unsaved work if viewing gallery
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-6xl h-[90vh] rounded-none shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Left Control Panel */}
        <div className="w-full md:w-1/3 p-8 border-r border-gray-100 flex flex-col bg-white z-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-3xl italic">Lumière Atelier</h2>
            <button onClick={onClose} className="md:hidden text-2xl">✕</button>
          </div>

          {/* Tabs */}
          <div className="flex border-b mb-6 overflow-x-auto no-scrollbar gap-6">
            <button 
              className={`pb-2 whitespace-nowrap text-sm uppercase tracking-widest transition-colors ${activeTab === 'create' ? 'border-b-2 border-black font-bold' : 'text-gray-400 hover:text-black'}`}
              onClick={() => setActiveTab('create')}
            >
              Couture
            </button>
             <button 
              className={`pb-2 whitespace-nowrap text-sm uppercase tracking-widest transition-colors ${activeTab === 'textile' ? 'border-b-2 border-black font-bold' : 'text-gray-400 hover:text-black'}`}
              onClick={() => setActiveTab('textile')}
            >
              Textile Lab
            </button>
            <button 
              className={`pb-2 whitespace-nowrap text-sm uppercase tracking-widest transition-colors ${activeTab === 'collection' ? 'border-b-2 border-black font-bold' : 'text-gray-400 hover:text-black'}`}
              onClick={() => setActiveTab('collection')}
            >
              Lookbook
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto no-scrollbar">
            {activeTab === 'create' && (
              <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Co-create your dream garment with our AI couturier. Describe your vision, blending traditional African textiles with modern silhouettes.
                </p>

                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Describe your Vision</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g. A flowing emerald green silk gown with gold Kente accents on the bodice..."
                  className="w-full h-32 p-4 border border-gray-300 focus:border-black focus:ring-0 text-sm resize-none mb-4"
                />

                <div className="mb-6">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-gray-400">Inspiration Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {STYLE_CHIPS.map(chip => (
                      <button
                        key={chip}
                        onClick={() => addChip(chip)}
                        className="px-3 py-1 border border-gray-200 text-xs text-gray-600 hover:border-black hover:text-black transition-colors"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleGenerate(false)}
                  disabled={isLoading || !prompt}
                  className="w-full bg-luxury-black text-white py-4 uppercase text-xs tracking-[0.2em] hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all mb-4"
                >
                  {isLoading ? 'Weaving Digital Threads...' : 'Generate Design'}
                </button>
              </div>
            )}

            {activeTab === 'textile' && (
              <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  Generate high-definition fabric swatches. Perfect for visualizing new patterns or exploring traditional weaves.
                </p>

                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Material Type</label>
                <div className="grid grid-cols-2 gap-2 mb-6">
                    {TEXTILES.map(textile => (
                        <button
                            key={textile}
                            onClick={() => setPrompt(textile)}
                            className={`p-3 border text-xs text-center transition-all ${prompt.includes(textile) ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'}`}
                        >
                            {textile}
                        </button>
                    ))}
                </div>

                <label className="block text-xs font-bold uppercase tracking-wider mb-2">Custom Detail</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g. Vintage Kente cloth with faded gold threads..."
                  className="w-full h-24 p-4 border border-gray-300 focus:border-black focus:ring-0 text-sm resize-none mb-4"
                />

                <button
                  onClick={() => handleGenerate(true)}
                  disabled={isLoading || !prompt}
                  className="w-full bg-luxury-black text-white py-4 uppercase text-xs tracking-[0.2em] hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all mb-4"
                >
                  {isLoading ? 'Weaving Fabric...' : 'Generate Swatch'}
                </button>
              </div>
            )}

            {activeTab === 'collection' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-4">
                {savedDesigns.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <p className="font-serif italic text-lg mb-2">Your lookbook is empty.</p>
                    <p className="text-xs">Create a design to start your collection.</p>
                  </div>
                ) : (
                  savedDesigns.map((design) => (
                    <div 
                      key={design.id}
                      onClick={() => handleGalleryClick(design)}
                      className={`flex gap-4 p-2 cursor-pointer border rounded-sm transition-all hover:bg-gray-50 ${previewImage === design.imageUrl ? 'border-black bg-gray-50' : 'border-transparent'}`}
                    >
                      <img src={design.imageUrl} alt="Thumbnail" className="w-16 h-20 object-cover bg-gray-100" />
                      <div className="flex-1 overflow-hidden">
                        <p className="text-xs text-gray-800 line-clamp-2 font-medium mb-1">"{design.prompt}"</p>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wide">
                          {new Date(design.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Common Save Button */}
            {(activeTab === 'create' || activeTab === 'textile') && generatedResult && (
               <button
                onClick={saveToLookbook}
                className="w-full border border-black text-black py-4 uppercase text-xs tracking-[0.2em] hover:bg-black hover:text-white transition-all"
              >
                Save to Lookbook
              </button>
            )}

            {error && (
              <p className="mt-4 text-red-500 text-xs text-center">{error}</p>
            )}
          </div>
          
          <div className="mt-auto border-t pt-6">
            <h3 className="font-serif text-lg mb-2">Bespoke Service</h3>
            <p className="text-xs text-gray-500 mb-4">
              Love your generated design? Our master tailors in Lagos and Accra can bring it to life.
            </p>
            <button disabled={!previewImage} className="text-xs underline underline-offset-4 decoration-gray-300 disabled:text-gray-300 hover:text-black">
              Inquire about this piece
            </button>
          </div>
        </div>

        {/* Right Preview Panel */}
        <div className="w-full md:w-2/3 bg-stone-100 relative flex items-center justify-center p-8">
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/50 hover:bg-white rounded-full flex items-center justify-center transition-all hidden md:flex"
          >
            ✕
          </button>

          {previewImage ? (
            <div className="relative w-full h-full flex items-center justify-center">
               <img 
                src={previewImage} 
                alt="AI Designed Dress" 
                className="max-h-full max-w-full object-contain shadow-2xl animate-in zoom-in-95 duration-500"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <a 
                  href={previewImage} 
                  download="lumiere-design.png"
                  className="bg-white px-4 py-2 text-xs uppercase tracking-wider hover:bg-gray-50 shadow-lg"
                >
                  Download Sketch
                </a>
              </div>
              {/* Optional Prompt Overlay */}
              <div className="absolute top-4 left-4 max-w-sm bg-white/80 backdrop-blur-sm p-4 text-xs text-gray-600 shadow-sm hidden md:block">
                <span className="font-bold block mb-1">VISION:</span>
                "{previewPrompt}"
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 max-w-sm">
              {isLoading ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
                  <p className="font-serif italic">The atelier is sketching...</p>
                </div>
              ) : (
                <>
                  <span className="text-6xl block mb-4 opacity-20">✎</span>
                  <p className="font-serif text-xl italic mb-2">The canvas is empty</p>
                  <p className="text-sm">Enter a prompt to start your bespoke journey.</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};