import { Product, DesignerProfile } from './types';

export const HERO_IMAGE = "https://images.unsplash.com/photo-1523825036634-aab3cce05919?q=80&w=2940&auto=format&fit=crop";

export const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1523825036634-aab3cce05919?q=80&w=2940&auto=format&fit=crop",
    title: "Bold Patterns.\nModern Soul.",
    subtitle: "The Heritage Collection"
  },
  {
    image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=2000&auto=format&fit=crop",
    title: "Elegance in\nEvery Thread.",
    subtitle: "Hand-Woven Luxury"
  },
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop",
    title: "The New\nAvant-Garde.",
    subtitle: "Dakar to The World"
  }
];

export const DESIGNERS: DesignerProfile[] = [
  {
    id: 'd1',
    name: 'Lisa Folawiyo',
    location: 'Lagos, Nigeria',
    trend: 'Embellished Ankara',
    description: 'Known for perfecting the art of wearing Ankara (wax resist dyed fabrics) through the use of intricate hand embellishment. She transforms traditional textiles into modern, structured silhouettes.',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'd2',
    name: 'Tongoro',
    location: 'Dakar, Senegal',
    trend: 'Oversized Geometrics',
    description: 'Focusing on airy, oversized structures that celebrate the free-flowing nature of West African dress. The brand is synonymous with powerful black-and-white graphic prints produced in Dakar.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'd3',
    name: 'Christie Brown',
    location: 'Accra, Ghana',
    trend: 'Neo-Traditionalism',
    description: 'A "neo-African" culture brand that infuses modernism into traditional African aesthetics. Famous for statement accessories and intricate corset work using rich Kente blends.',
    image: 'https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?q=80&w=1000&auto=format&fit=crop'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Zaria Strapless Maxi',
    designer: 'Ohemaa Ohene',
    price: 22500,
    category: 'Dresses',
    material: 'Wax Print',
    description: 'A structural masterpiece featuring a kaleidoscope of amber and emerald wax print patterns. Boned bodice for support.',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Ashanti Gold Woven Gown',
    designer: 'Heritage Threads',
    price: 61200,
    category: 'Gowns',
    material: 'Kente',
    description: 'Authentic hand-woven Kente cloth from the Volta region. Each strip tells a story of royalty and resilience.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Lagos Midnight Wrap',
    designer: 'Studio 189',
    price: 16100,
    category: 'Dresses',
    material: 'Adire',
    description: 'Indigo-dyed Adire cotton using traditional Yoruba resist-dyeing techniques. Modern wrap silhouette.',
    image: 'https://images.unsplash.com/photo-1589465885857-44edb59ef9f6?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Serengeti Column Dress',
    designer: 'Lisa Folawiyo',
    price: 29700,
    category: 'Dresses',
    material: 'Ankara',
    description: 'Embellished Ankara featuring hand-beaded details along the neckline. A modern take on the column dress.',
    image: 'https://images.unsplash.com/photo-1509319117193-518da7277289?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Dakar Structured Blazer',
    designer: 'Tongoro',
    price: 9900,
    category: 'Jackets',
    material: 'Bogolan',
    description: 'Mud cloth inspired print on heavy silk blend. Oversized shoulders for a powerful silhouette.',
    image: 'https://images.unsplash.com/photo-1550614000-4b9519e02a48?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1584273143981-41c01ad75b4a?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Cape Coast Silk Tunic',
    designer: 'Christie Brown',
    price: 12950,
    category: 'Tops',
    material: 'Silk Blend',
    description: 'Digital print inspired by Fante canoe motifs. Lightweight and breathable for tropical luxury.',
    image: 'https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1583391724648-5c1269984e72?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '7',
    name: 'Jeweled Ankara Mini',
    designer: 'Lisa Folawiyo',
    price: 19800,
    category: 'Dresses',
    material: 'Ankara',
    description: 'A playful yet structured mini dress featuring the signature hand-embellished beads on vibrant wax print.',
    image: 'https://images.unsplash.com/photo-1575027878839-49e0a248f220?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '8',
    name: 'Malo Jumpsuit',
    designer: 'Tongoro',
    price: 8600,
    category: 'Jumpsuits',
    material: 'Silk Blend',
    description: 'Wide-leg jumpsuit with dramatic sleeves in a custom black and white geometric print.',
    image: 'https://images.unsplash.com/photo-1560762834-8b65375543c7?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1552874869-5c1269984e72?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '9',
    name: 'Kumasi Corset Set',
    designer: 'Christie Brown',
    price: 17100,
    category: 'Two-Piece',
    material: 'Kente',
    description: 'A structured corset top paired with a flowing maxi skirt, utilizing mixed Kente patterns.',
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1563178406-4f4693158c97?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '10',
    name: 'Royal Beaded Mules',
    designer: 'Shekudo',
    price: 5750,
    category: 'Shoes',
    material: 'Aso Oke',
    description: 'Hand-woven Aso Oke fabric mules featuring intricate beadwork and a sculptural wooden heel.',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '11',
    name: 'Zebra Print Platform',
    designer: 'Tongoro',
    price: 7380,
    category: 'Shoes',
    material: 'Leather',
    description: 'Statement platforms with black and white geometric patterns, made by local artisans in Dakar.',
    image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf6e?q=80&w=1000&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
  }
];