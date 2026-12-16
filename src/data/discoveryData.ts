import { BusinessProfile, Product, WebsiteConfig } from '../types';
import { initialBusiness, initialProducts, initialWebsiteConfig } from './initialData';

export interface DiscoveryProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  image: string;
  inStock: boolean;
  rating: number;
}

export interface DiscoveryService {
  id: string;
  name: string;
  description: string;
  priceStartingAt: number;
}

export interface DiscoveryBusiness {
  id: string;
  name: string;
  slug: string;
  category: string;
  subcategories: string[];
  brands: string[];
  tagline: string;
  description: string;
  rating: number;
  reviewsCount: number;
  score: number;
  isVerified: boolean;
  department: string;
  commune: string;
  address: string;
  openingHours: string;
  phone: string;
  whatsapp: string;
  website: string;
  logo: string;
  coverImage: string;
  latitude: number;
  longitude: number;
  productsCount: number;
  size: 'PME' | 'Établie' | 'Grande Entreprise' | 'Artisan';
  tags: string[];
  topProducts: DiscoveryProduct[];
  services: DiscoveryService[];
}

export const HAITI_DEPARTMENTS = [
  'Ouest',
  'Nord',
  'Artibonite',
  'Sud',
  'Sud-Est',
  'Centre',
  'Nord-Est',
  'Nord-Ouest',
  'Grand\'Anse',
  'Nippes'
];

export const HAITI_BUSINESS_CATEGORIES = [
  'Technologie & Informatique',
  'Énergie Solaire & Batteries',
  'Alimentation & Supermarché',
  'Imprimerie & Graphisme',
  'Musique & Sonorisation',
  'Fleurs & Événementiel',
  'Magasin de Jouets & Bébés',
  'Quincaillerie & Matériaux',
  'Automobile & Transport',
  'Artisanat & Décoration'
];

export function businessProfileToDiscovery(
  business: BusinessProfile,
  products: Product[] = [],
  website?: WebsiteConfig
): DiscoveryBusiness {
  const topProducts: DiscoveryProduct[] = (products || []).map((p) => {
    let img = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&fit=crop';
    const rawImages = p.images as unknown;
    if (Array.isArray(rawImages) && rawImages.length > 0) {
      img = rawImages[0];
    } else if (typeof rawImages === 'string' && rawImages.trim()) {
      try {
        const parsed = JSON.parse(rawImages);
        if (Array.isArray(parsed) && parsed.length > 0) {
          img = parsed[0];
        } else {
          img = rawImages;
        }
      } catch (e) {
        img = rawImages;
      }
    }

    return {
      id: p.id,
      name: p.name,
      price: p.price,
      category: p.category,
      brand: p.brand || business.name,
      image: img,
      inStock: p.stock > 0,
      rating: 5.0,
    };
  });

  let sectionsList: any[] = [];
  if (website?.sections) {
    if (Array.isArray(website.sections)) {
      sectionsList = website.sections;
    } else if (typeof website.sections === 'string') {
      try {
        const parsed = JSON.parse(website.sections);
        if (Array.isArray(parsed)) sectionsList = parsed;
      } catch (e) {}
    }
  }

  const servicesSection = sectionsList.find((s: any) => s.type === 'services');
  const services: DiscoveryService[] = servicesSection
    ? [
        {
          id: `srv-1-${business.id}`,
          name: servicesSection.title || 'Services & Prestations',
          description: servicesSection.subtitle || 'Services professionnels et accompagnement',
          priceStartingAt: 0,
        }
      ]
    : [
        {
          id: `srv-default-${business.id}`,
          name: 'Service Client & Vente Directe',
          description: 'Commandes, support et assistance personnalisée',
          priceStartingAt: 0,
        }
      ];

  const subcats = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
  const brands = Array.from(new Set(products.map((p) => p.brand).filter(Boolean) as string[]));

  const isPublished = Boolean(website && website.published);

  return {
    id: business.id || 'biz_01',
    name: business.name || 'Mon Entreprise',
    slug: business.slug || 'mon-entreprise',
    category: business.category || 'Technologie & Électronique',
    subcategories: subcats.length > 0 ? subcats : ['Commerce Général'],
    brands: brands.length > 0 ? brands : [business.name],
    tagline: business.tagline || 'Entreprise certifiée sur le réseau ebiznis.ht',
    description: business.description || 'Solutions commerciales et services professionnels digitalisés.',
    rating: 5.0,
    reviewsCount: 1,
    score: business.communityScore || 950,
    isVerified: business.isVerified ?? true,
    department: business.department || 'Ouest',
    commune: business.commune || business.city || 'Pétion-Ville',
    address: business.address || 'Pétion-Ville, Haïti',
    openingHours: typeof business.openingHours === 'string' ? business.openingHours : 'Lun - Sam: 08:30 - 17:30',
    phone: business.phone || '+509 3800-0000',
    whatsapp: business.whatsapp || '+509 3800-0000',
    website: isPublished ? (business.websiteUrl || `https://${business.slug || 'mon-entreprise'}.ebiznis.ht`) : '',
    logo: business.logo || '',
    coverImage: business.coverImage || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
    latitude: 18.5122,
    longitude: -72.2852,
    productsCount: products.length,
    size: 'PME',
    tags: [business.category, business.commune, business.department].filter(Boolean) as string[],
    topProducts,
    services,
  };
}

export const mockDiscoveryBusinesses: DiscoveryBusiness[] = [
  businessProfileToDiscovery(initialBusiness, initialProducts, initialWebsiteConfig)
];

export interface SearchIntent {
  intentType: 'all' | 'products' | 'businesses' | 'services';
  category?: string;
  brand?: string;
  commune?: string;
  department?: string;
  maxPrice?: number;
  onlyVerified?: boolean;
  detectedKeywords: string[];
}

export function parseNaturalLanguageQuery(query: string): SearchIntent {
  const q = query.toLowerCase();
  const detectedKeywords: string[] = [];
  const intent: SearchIntent = {
    intentType: 'all',
    detectedKeywords: [],
  };

  // Detect Categories
  if (q.includes('fleur') || q.includes('bouquet') || q.includes('plante') || q.includes('rose')) {
    intent.category = 'Fleurs & Événementiel';
    detectedKeywords.push('Fleurs & Fleuristes');
  } else if (q.includes('imprimer') || q.includes('impression') || q.includes('t-shirt') || q.includes('sérigraphie') || q.includes('banner')) {
    intent.category = 'Imprimerie & Graphisme';
    detectedKeywords.push('Imprimerie & Graphisme');
  } else if (q.includes('musique') || q.includes('instrument') || q.includes('guitare') || q.includes('clavier') || q.includes('sono') || q.includes('micro')) {
    intent.category = 'Musique & Sonorisation';
    detectedKeywords.push('Musique & Sonorisation');
  } else if (q.includes('nourriture') || q.includes('supermarché') || q.includes('aliment') || q.includes('riz') || q.includes('huile')) {
    intent.category = 'Alimentation & Supermarché';
    detectedKeywords.push('Alimentation & Supermarché');
  } else if (q.includes('laptop') || q.includes('ordinateur') || q.includes('pc') || q.includes('dell') || q.includes('hp') || q.includes('starlink')) {
    intent.category = 'Technologie & Informatique';
    detectedKeywords.push('Technologie & Informatique');
  } else if (q.includes('solaire') || q.includes('batterie') || q.includes('onduleur') || q.includes('ecoflow')) {
    intent.category = 'Énergie Solaire & Batteries';
    detectedKeywords.push('Énergie Solaire & Batteries');
  }

  // Detect 10 Departments
  for (const dept of HAITI_DEPARTMENTS) {
    if (q.includes(dept.toLowerCase())) {
      intent.department = dept;
      detectedKeywords.push(`Dép. ${dept}`);
      break;
    }
  }

  intent.detectedKeywords = detectedKeywords;
  return intent;
}
