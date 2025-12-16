import React from 'react';

interface EditorialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EditorialModal: React.FC<EditorialModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-luxury-black/90 backdrop-blur-sm transition-opacity animate-in fade-in duration-500"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative bg-[#fffbf7] w-full max-w-4xl h-full md:h-[90vh] shadow-2xl overflow-y-auto animate-in slide-in-from-bottom-10 duration-500 md:rounded-sm">
        
        {/* Close Button */}
        <button 
            onClick={onClose} 
            className="fixed md:absolute top-6 right-6 z-50 bg-white/50 hover:bg-white text-black p-2 rounded-full backdrop-blur-md transition-all border border-gray-200"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        {/* Content Wrapper */}
        <div className="max-w-2xl mx-auto px-8 py-20 md:py-24">
            
            {/* Header */}
            <div className="text-center mb-16 space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-gold-accent block">Editorial • Vol. 04</span>
                <h1 className="font-serif text-5xl md:text-6xl leading-tight text-luxury-black">
                    The Weaver's Hand:<br/>
                    <span className="italic text-4xl md:text-5xl text-gray-500">A Love Letter to Tradition</span>
                </h1>
                <div className="h-1 w-20 bg-black mx-auto mt-8"></div>
            </div>

            {/* Article Body */}
            <article className="font-serif text-lg md:text-xl leading-relaxed text-gray-800 space-y-12">
                
                {/* Intro */}
                <p className="first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:leading-[0.8]">
                    In an age of instant gratification and fast fashion, there remains a sacred rhythm in the villages of West Africa. It is the rhythmic clatter of the wooden loom, the soft splash of indigo dye, and the earthy scent of fermented mud. These are not merely sounds and smells; they are the heartbeat of a continent’s history, preserved in thread and pigment.
                </p>

                {/* Chapter 1 */}
                <section>
                    <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-6 text-gray-400 border-b pb-2">Chapter I: The Spider's Lesson</h3>
                    <p className="mb-6">
                        Legend has it that in the 17th century, two brothers from the Ashanti village of Bonwire went hunting and stumbled upon a spider weaving its web. Mesmerized by the intricate geometry, they returned home determined to replicate the beauty of nature. Thus, <span className="italic font-bold">Kente</span> was born.
                    </p>
                    <p>
                        Originally reserved for royalty, every color in Kente cloth holds a specific frequency. Gold represents status and serenity. Green symbolizes growth and renewal. When you drape yourself in a Kente garment from our collection, you are not simply wearing a pattern; you are wearing a prayer for prosperity woven by hands that have inherited centuries of muscle memory.
                    </p>
                    <blockquote className="border-l-2 border-gold-accent pl-6 py-2 my-8 italic text-2xl text-gray-600 font-light">
                        "The cloth speaks a language that the tongue cannot pronounce."
                    </blockquote>
                </section>

                {/* Image Break */}
                <div className="my-12 -mx-8 md:-mx-16 relative h-96">
                     <img 
                        src="https://images.unsplash.com/photo-1605218427368-46fb4440076c?q=80&w=2000&auto=format&fit=crop" 
                        alt="Loom weaving" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4 text-white text-[10px] uppercase tracking-widest bg-black/50 px-2 py-1">Bonwire, Ghana</div>
                </div>

                {/* Chapter 2 */}
                <section>
                    <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-6 text-gray-400 border-b pb-2">Chapter II: Painting with Starlight</h3>
                    <p className="mb-6">
                        Travel west to Abeokuta, Nigeria, and the air changes. Here, the art of <span className="italic font-bold">Adire</span> (tie and dye) reigns supreme. Using resist techniques with raffia or cassava starch, Yoruba women turn plain cotton into canvases of deep, celestial blue.
                    </p>
                    <p>
                        The indigo pits are often centuries old, passed down from mother to daughter. The patterns are not random abstraction; they are maps of the cosmos, symbols of fertility, and records of local events. To wear Adire is to wrap yourself in the night sky, capturing the mystery and depth of the Yoruba worldview.
                    </p>
                </section>

                {/* Chapter 3 */}
                <section>
                    <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-6 text-gray-400 border-b pb-2">Chapter III: The Earth Speaks</h3>
                    <p className="mb-6">
                        Further north, in the arid lands of Mali, the Bambara people developed <span className="italic font-bold">Bogolanfini</span>, or Mud Cloth. This is perhaps the most alchemical of all textiles. The fabric is dyed with tea from the n'gallama tree, which acts as a fixative, before being painstakingly painted with fermented river mud.
                    </p>
                    <p>
                        A chemical reaction occurs between the tannins in the tea and the iron oxide in the mud, turning the yellow fabric a rich, indelible black. It is a partnership between the artisan and the earth itself.
                    </p>
                </section>

                {/* Conclusion */}
                <section className="bg-stone-100 p-8 md:p-12 mt-16 text-center">
                    <h3 className="font-serif text-2xl italic mb-4">The Future of Heritage</h3>
                    <p className="text-base md:text-lg mb-8">
                        At <span className="font-bold">Lumière Afrique</span>, we stand at the intersection of this profound history and the avant-garde future. Our designers do not simply use these fabrics; they honor them. They deconstruct traditional silhouettes to create gowns that belong on the runways of Paris and Milan, yet their soul remains firmly rooted in the soil of the continent.
                    </p>
                    <p className="font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-8">
                        Join us in weaving the next chapter.
                    </p>
                    <button 
                        onClick={onClose}
                        className="bg-luxury-black text-white px-10 py-4 uppercase text-xs tracking-[0.2em] font-bold hover:bg-neutral-800 transition-colors"
                    >
                        Shop The Collection
                    </button>
                </section>

            </article>
        </div>
      </div>
    </div>
  );
};