import React from 'react';
import { DESIGNERS } from '../constants';

interface FeaturedDesignersProps {
  onExploreCollection: (designerName: string) => void;
}

export const FeaturedDesigners: React.FC<FeaturedDesignersProps> = ({ onExploreCollection }) => {
  return (
    <section id="designers-section" className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-accent mb-3 block">The Vanguard</span>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Designers Shaping <br/><span className="italic text-gray-400">The New Narrative</span>
            </h2>
          </div>
          <button className="hidden md:block border-b border-black pb-1 text-sm uppercase tracking-widest hover:text-gray-600 transition-colors">
            View All Talent
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {DESIGNERS.map((designer) => (
            <div 
              key={designer.id} 
              className="group cursor-pointer"
              onClick={() => onExploreCollection(designer.name)}
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-8">
                <img 
                  src={designer.image} 
                  alt={designer.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-wider">
                  {designer.location}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-3">
                  <h3 className="font-serif text-2xl group-hover:text-gold-accent transition-colors">
                    {designer.name}
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 border border-gray-200 px-2 py-1 rounded-full">
                    {designer.trend}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {designer.description}
                </p>
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider underline underline-offset-4 decoration-gray-300 group-hover:decoration-black transition-all">
                    Explore Collection
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="md:hidden mt-12 text-center">
             <button className="border-b border-black pb-1 text-sm uppercase tracking-widest hover:text-gray-600 transition-colors">
            View All Talent
          </button>
        </div>
      </div>
    </section>
  );
};
