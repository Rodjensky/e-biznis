'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { Product, WebsiteSection, WebsitePage } from '../../types';
import {
  Monitor,
  Eye,
  Plus,
  Trash2,
  MoveUp,
  MoveDown,
  Sparkles,
  CheckCircle,
  Layers,
  Palette,
  Type,
  Layout,
  Sliders,
  Image as ImageIcon,
  Phone,
  ShoppingCart,
  Star,
  Check,
  X,
  Share2,
  Copy,
  MessageCircle,
  Upload,
  ChevronLeft,
  ChevronRight,
  Download,
  ArrowRight,
  Wand2,
  FileText,
  HelpCircle,
  Zap,
  MapPin,
  Clock,
  ShieldCheck,
  Camera,
  FolderPlus,
  Pencil,
  AlignLeft,
  AlignCenter,
  AlignRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StorefrontCanvas } from './StorefrontCanvas';

// Pre-defined Haitian Business Niches for AI Content Generation
const AI_BUSINESS_PRESETS = [
  {
    id: 'tech_starlink',
    label: '📱 Tech, Starlink & Électronique',
    tagline: 'Équipements Starlink, Réseaux & Accessoires Certifiés en Haïti',
    primaryColor: '#00209F',
    heroTitle: 'Leader de la Connectivité Starlink & High-Tech en Haïti',
    heroSubtitle: 'Kits Starlink Standard & Mini en stock, routeurs Wi-Fi 6, smartphones et accessoires avec garantie officielle et livraison express à Port-au-Prince, Pétion-Ville et province.',
    heroImages: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&fit=crop'
    ],
    services: [
      { title: 'Installation Starlink Clé en Main', desc: 'Orientation satellite, fixation toiture et câblage blindé.' },
      { title: 'Réseaux Wi-Fi Mesh & Bureaux', desc: 'Couverture sans coupure pour villas, hôtels et entreprises.' },
      { title: 'Service Après-Vente & Dépannage', desc: 'Support technique 7j/7 avec pièces de rechange disponibles.' }
    ],
    testimonials: [
      { name: 'Dr. Reginald Pierre', role: 'Pétion-Ville', comment: 'Kit Starlink installé en 2h chrono. Connexion stable à 180 Mbps. Bravo pour le professionnalisme !' },
      { name: 'Vanessa Charles', role: 'Delmas 75', comment: 'Paiement MonCash fluide et reçu certifié par e-biznis. Je recommande à 100%.' }
    ]
  },
  {
    id: 'solar_energy',
    label: '⚡ Énergie Solaire & Inverters',
    tagline: 'Autonomie Électrique 24h/24 pour Résidences et Entreprises',
    primaryColor: '#F59E0B',
    heroTitle: 'Ne Subissez Plus les Coupures de Courant',
    heroSubtitle: 'Solutions solaires complètes avec onduleurs hybrides Deye/Growatt, panneaux solaires Tier-1 et batteries Lithium LiFePO4 haute durée de vie.',
    heroImages: [
      'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=1200&fit=crop'
    ],
    services: [
      { title: 'Dimensionnement Solaire sur-mesure', desc: 'Calcul précis de votre consommation électrique (kW/jour).' },
      { title: 'Installation Inverters Hybrides', desc: 'Bascule automatique instantanée sans coupure de vos appareils.' },
      { title: 'Maintenance & Monitoring à distance', desc: 'Suivi de production sur smartphone en temps réel.' }
    ],
    testimonials: [
      { name: 'Ing. Jean-Claude Moïse', role: 'Route de Frères', comment: 'Système 5kW installé avec 2 batteries lithium. Nous avons du courant continu 24h/24 sans groupe électrogène.' },
      { name: 'Clinique de l’Espoir', role: 'Tabarre', comment: 'Économie majeure de carburant et fonctionnement silencieux garanti.' }
    ]
  },
  {
    id: 'fashion_clothing',
    label: '👗 Mode, Prêt-à-porter & Chaussures',
    tagline: 'Tendances & Élégance Caribéenne au Meilleur Prix',
    primaryColor: '#D21034',
    heroTitle: 'Sublimez Votre Style au Quotidien',
    heroSubtitle: 'Nouvelle collection de vêtements, sneakers et accessoires de marque. Commandez en ligne avec livraison partout en Haïti et paiement à la livraison ou MonCash/NatCash.',
    heroImages: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&fit=crop'
    ],
    services: [
      { title: 'Livraison Rapide Moto & Pick-up', desc: 'Recevez vos commandes en 24h à Port-au-Prince et 48h en province.' },
      { title: 'Guide des Tailles & Essayage', desc: 'Échange gratuit en cas de taille non adaptée sous 3 jours.' },
      { title: 'Nouveautés Chaque Semaine', desc: 'Arrivages fréquents des dernières tendances internationales.' }
    ],
    testimonials: [
      { name: 'Mireille Dominique', role: 'Cap-Haïtien', comment: 'Robe magnifique et tissu de super qualité. Reçu par transport en 48h.' },
      { name: 'Frantz Calixte', role: 'Pétion-Ville', comment: 'Les sneakers sont 100% authentiques. Service client très réactif sur WhatsApp.' }
    ]
  },
  {
    id: 'food_restaurant',
    label: '🍔 Restaurant, Fast-Food & Traiteur',
    tagline: 'Saveurs Authentiques Créoles & Plats Gourmands',
    primaryColor: '#E65100',
    heroTitle: 'Le Meilleur de la Gastronomie à Votre Porte',
    heroSubtitle: 'Grillades au feu de bois, tassot cabrit, griot croustillant, burgers gourmets et jus naturels préparés avec des ingrédients frais du terroir.',
    heroImages: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&fit=crop'
    ],
    services: [
      { title: 'Commande en Ligne & Livraison Chaude', desc: 'Emballage isotherme pour une dégustation parfaite à domicile.' },
      { title: 'Service Traiteur Événements', desc: 'Mariages, anniversaires et cocktails d’entreprise sur devis.' },
      { title: 'Menu du Jour Spécial Midi', desc: 'Plats complets et équilibrés livrés au bureau.' }
    ],
    testimonials: [
      { name: 'Ketsia Bellegarde', role: 'Delmas 33', comment: 'Le griot et le diri ak djon djon sont tout simplement délicieux. Livraison en 30 minutes.' },
      { name: 'Marc-Arthur Joseph', role: 'Montagne Noire', comment: 'Portions généreuses et commande passée facilement sur le site.' }
    ]
  },
  {
    id: 'hardware_construction',
    label: '🏗️ Quincaillerie, Matériaux & BTP',
    tagline: 'Fournitures de Construction & Outillage Professionnel',
    primaryColor: '#1E293B',
    heroTitle: 'Construisez Solide avec des Matériaux Certifiés',
    heroSubtitle: 'Ciment, fer à béton, plomberie, peinture, outillage électroportatif et fournitures BTP avec livraison par camion sur vos chantiers.',
    heroImages: [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1200&fit=crop'
    ],
    services: [
      { title: 'Devis Chantier Express', desc: 'Estimation quantitative et prix dégressifs pour entrepreneurs.' },
      { title: 'Livraison Camion sur Chantier', desc: 'Déchargement sécurisé sur tout le département de l’Ouest.' },
      { title: 'Conseils Techniques & Matériaux', desc: 'Assistance par des professionnels du bâtiment qualifiés.' }
    ],
    testimonials: [
      { name: 'Entreprise BTP Caribéenne', role: 'Tabarre', comment: 'Fournisseur fiable depuis 3 ans pour tous nos chantiers. Prix transparents.' },
      { name: 'Jean-Baptiste Estimé', role: 'Carrefour', comment: 'Outillage Milwaukee et Dewalt de qualité supérieure avec garantie.' }
    ]
  },
  {
    id: 'grocery_supermarket',
    label: '🛒 Épicerie, Supermarché & Produits Frais',
    tagline: 'Vos Courses du Quotidien Livrées à Domicile',
    primaryColor: '#10B981',
    heroTitle: 'Faites Vos Courses en Ligne en Toute Simplicité',
    heroSubtitle: 'Produits d’épicerie, fruits et légumes frais, boissons, produits laitiers et articles d’hygiène au meilleur prix du marché.',
    heroImages: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1200&fit=crop',
      'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=1200&fit=crop'
    ],
    services: [
      { title: 'Paniers de Produits Locaux', desc: 'Légumes et fruits frais issus de nos producteurs partenaires.' },
      { title: 'Livraison Programmée', desc: 'Choisissez votre créneau horaire de livraison à domicile.' },
      { title: 'Paiement sans contact', desc: 'Réglez via MonCash, NatCash ou carte bancaire à la réception.' }
    ],
    testimonials: [
      { name: 'Sandra Laleau', role: 'Laboule', comment: 'Plus besoin de passer des heures dans les embouteillages pour faire les courses. Parfait !' },
      { name: 'Patrick Boulos', role: 'Pétion-Ville', comment: 'Produits frais impeccablement emballés. Très bon service.' }
    ]
  }
];

// Curated Photo Library presets for easy multi-image adding
const CURATED_GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&fit=crop', tag: 'Tech & Bureaux' },
  { url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1000&fit=crop', tag: 'Starlink & Réseau' },
  { url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=1000&fit=crop', tag: 'Solaire & Énergie' },
  { url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=1000&fit=crop', tag: 'Panneaux Solaires' },
  { url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&fit=crop', tag: 'Boutique & Mode' },
  { url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1000&fit=crop', tag: 'Collection Vêtements' },
  { url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&fit=crop', tag: 'Restaurant & Plats' },
  { url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&fit=crop', tag: 'Supermarché & Rayons' },
  { url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1000&fit=crop', tag: 'Quincaillerie & Matériaux' },
  { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&fit=crop', tag: 'Équipe & Service' }
];

export const WebsiteBuilder: React.FC = () => {
  const { websiteStatus, retryWebsiteLoad, business } = useBusiness();
  if (websiteStatus === 'loading') return <p role="status" className="p-6">Chargement de votre site…</p>;
  if (websiteStatus === 'error') return (
    <div role="alert" className="p-6">
      Impossible de charger la mise en page enregistrée.
      <button className="ml-3 underline" onClick={retryWebsiteLoad}>Réessayer</button>
    </div>
  );
  return <WebsiteEditor key={business.id} />;
};

const WebsiteEditor: React.FC = () => {
  const {
    business,
    products,
    addProduct,
    updateProduct,
    currency,
    exchangeRate,
    websiteConfig,
    updateWebsiteConfig,
    undoWebsiteChange,
    redoWebsiteChange,
    updateWebsiteSections,
    publishWebsite,
    setActiveTab,
    formatMoney,
    addNotification
  } = useBusiness();

  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isBlocksPanelOpen, setIsBlocksPanelOpen] = useState(false);
  const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isPublicPreview, setIsPublicPreview] = useState(false);
  const [activeTabPanel, setActiveTabPanel] = useState<'sections' | 'pages' | 'style'>('sections');
  const [selectedSectionId, setSelectedSectionId] = useState<string>('sec_hero');
  const [isFooterSelected, setIsFooterSelected] = useState(false);
  const [activePageId, setActivePageId] = useState<string>(websiteConfig.activePageId || 'home');
  const [imageIndexToReplace, setImageIndexToReplace] = useState<number | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Modals state
  const [isAddBlockModalOpen, setIsAddBlockModalOpen] = useState(false);
  const [isAddPageModalOpen, setIsAddPageModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [selectedNiche, setSelectedNiche] = useState(AI_BUSINESS_PRESETS[0].id);
  const [customAiPrompt, setCustomAiPrompt] = useState('');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [newCustomImageUrl, setNewCustomImageUrl] = useState('');
  const [isUploadingSectionImage, setIsUploadingSectionImage] = useState(false);
  const sectionImageInputRef = useRef<HTMLInputElement>(null);
  const [newFeaturedProductName, setNewFeaturedProductName] = useState('');
  const [newFeaturedProductPrice, setNewFeaturedProductPrice] = useState('');
  const [newFeaturedProductImage, setNewFeaturedProductImage] = useState<File | null>(null);
  const [isAddingFeaturedProduct, setIsAddingFeaturedProduct] = useState(false);
  const featuredProductImageInputRef = useRef<HTMLInputElement>(null);
  const [editingFeaturedProductId, setEditingFeaturedProductId] = useState<string | null>(null);
  const [editingFeaturedProductName, setEditingFeaturedProductName] = useState('');
  const [editingFeaturedProductPrice, setEditingFeaturedProductPrice] = useState('');
  const [editingFeaturedProductImage, setEditingFeaturedProductImage] = useState<File | null>(null);
  const [isSavingFeaturedProduct, setIsSavingFeaturedProduct] = useState(false);
  const editingFeaturedProductImageInputRef = useRef<HTMLInputElement>(null);
  const [newPageTitle, setNewPageTitle] = useState('');

  // Default multi-page fallback structure if not yet in websiteConfig
  const defaultPages: WebsitePage[] = [
    { id: 'home', title: 'Accueil', slug: '/', sections: websiteConfig.sections },
    { id: 'shop', title: 'Boutique', slug: '/boutique', sections: [
      { id: 'sec_shop_hero', type: 'hero', title: 'Notre Catalogue Complet', subtitle: 'Explorez l’ensemble de nos articles avec paiement MonCash & NatCash.', isVisible: true, order: 1, imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&fit=crop' },
      { id: 'sec_shop_products', type: 'featured_products', title: 'Tous les Produits Disponibles', subtitle: 'Commandez en direct avec livraison à domicile.', isVisible: true, order: 2 }
    ]},
    { id: 'services', title: 'Services', slug: '/services', sections: [
      { id: 'sec_serv_hero', type: 'hero', title: 'Nos Solutions & Expertises', subtitle: 'Un savoir-faire reconnu pour particuliers et entreprises en Haïti.', isVisible: true, order: 1, imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&fit=crop' },
      { id: 'sec_serv_list', type: 'services', title: 'Prestations & Accompagnement', subtitle: 'Découvrez nos domaines d’intervention.', isVisible: true, order: 2 }
    ]},
    { id: 'about', title: 'À Propos', slug: '/a-propos', sections: [
      { id: 'sec_about_hero', type: 'hero', title: `À Propos de ${business.name}`, subtitle: 'Pionniers du commerce moderne et de l’excellence de service en Haïti.', isVisible: true, order: 1, imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&fit=crop' },
      { id: 'sec_about_stats', type: 'stats', title: 'Notre Impact en Chiffres', subtitle: 'Plusieurs milliers de clients satisfaits à travers le pays.', isVisible: true, order: 2 },
      { id: 'sec_about_testimonials', type: 'testimonials', title: 'Ce que disent nos clients', subtitle: 'La voix de notre communauté.', isVisible: true, order: 3 }
    ]},
    { id: 'contact', title: 'Contact', slug: '/contact', sections: [
      { id: 'sec_contact_hero', type: 'hero', title: 'Contactez notre Équipe', subtitle: 'Nous sommes joignables par WhatsApp, téléphone et à notre adresse physique.', isVisible: true, order: 1, imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&fit=crop' },
      { id: 'sec_contact_form', type: 'contact', title: 'Nos Coordonnées Directes', subtitle: 'Écrivez-nous pour toute question ou demande de devis.', isVisible: true, order: 2 }
    ]}
  ];

  const currentPages = websiteConfig.pages && websiteConfig.pages.length > 0 ? websiteConfig.pages : defaultPages;
  const currentPage = currentPages.find((p) => p.id === activePageId) || currentPages[0];
  const pageSections = currentPage.sections || websiteConfig.sections;
  const isHomePage = currentPage.id === 'home' || currentPage.slug === '/';
  const activeSections = isHomePage
    ? pageSections.filter((section) => !(section.id === 'sec_contact' && section.type === 'contact'))
    : pageSections;
  const selectedSection = isFooterSelected ? undefined : activeSections.find((s) => s.id === selectedSectionId) || activeSections[0];
  const isProductPage = /boutique|catalogue|produits|shop/i.test(`${currentPage.title} ${currentPage.slug}`);
  const featuredProductLimit = isProductPage ? 20 : 4;
  const selectedFeaturedProductIds = selectedSection?.type === 'featured_products'
    ? selectedSection.productIds ?? products.slice(0, isProductPage ? featuredProductLimit : 3).map((product) => product.id)
    : [];
  const featuredProductLimitReached = selectedFeaturedProductIds.length >= featuredProductLimit;

  useEffect(() => {
    const homePage = websiteConfig.pages?.find((page) => page.id === 'home' || page.slug === '/');
    const legacyHomeSections = homePage?.sections || websiteConfig.sections;
    if (!legacyHomeSections.some((section) => section.id === 'sec_contact' && section.type === 'contact')) return;
    const cleanSections = (sections: WebsiteSection[]) => sections.filter((section) => !(section.id === 'sec_contact' && section.type === 'contact'));
    updateWebsiteConfig({
      sections: cleanSections(websiteConfig.sections),
      ...(websiteConfig.pages ? { pages: websiteConfig.pages.map((page) => page.id === homePage?.id ? { ...page, sections: cleanSections(page.sections) } : page) } : {}),
    });
  }, [websiteConfig, updateWebsiteConfig]);

  useEffect(() => {
    const handleEditorUndoRedo = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const key = event.key.toLowerCase();
      const isUndo = key === 'z' && !event.shiftKey;
      const isRedo = key === 'y' || (key === 'z' && event.shiftKey);
      if (!isUndo && !isRedo) return;

      const target = event.target instanceof HTMLElement ? event.target : null;
      const typingTarget = target?.closest('textarea, [contenteditable="true"], input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="file"])');
      if (typingTarget) return;

      event.preventDefault();
      if (isUndo) undoWebsiteChange();
      else redoWebsiteChange();
    };
    window.addEventListener('keydown', handleEditorUndoRedo);
    return () => window.removeEventListener('keydown', handleEditorUndoRedo);
  }, [undoWebsiteChange, redoWebsiteChange]);

  // Handler: Switch Active Page
  const handleSelectPage = (pageId: string) => {
    setIsFooterSelected(false);
    setActiveTabPanel('sections');
    setActivePageId(pageId);
    const targetPage = currentPages.find((p) => p.id === pageId);
    if (targetPage && targetPage.sections && targetPage.sections.length > 0) {
      setSelectedSectionId(targetPage.sections[0].id);
    }
  };

  const handleSelectSection = (sectionId: string) => {
    setIsFooterSelected(false);
    setActiveTabPanel('sections');
    setSelectedSectionId(sectionId);
  };

  const handleSelectFooter = () => {
    setSelectedSectionId('footer');
    setIsFooterSelected(true);
    setActiveTabPanel('sections');
    setIsSettingsPanelOpen(true);
  };

  // Handler: Add New Page
  const handleCreateNewPage = () => {
    if (!newPageTitle.trim()) return;
    const slug = '/' + newPageTitle.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const newPage: WebsitePage = {
      id: `page_${Math.random().toString(36).substr(2, 6)}`,
      title: newPageTitle.trim(),
      slug,
      sections: [
        {
          id: `sec_hero_${Math.random().toString(36).substr(2, 5)}`,
          type: 'hero',
          title: newPageTitle.trim(),
          subtitle: `Bienvenue sur la page ${newPageTitle.trim()} de ${business.name}.`,
          isVisible: true,
          order: 1,
          imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&fit=crop'
        },
        {
          id: `sec_content_${Math.random().toString(36).substr(2, 5)}`,
          type: 'services',
          title: `Nos Informations — ${newPageTitle.trim()}`,
          subtitle: 'Section personnalisable avec vos détails.',
          isVisible: true,
          order: 2
        }
      ]
    };

    const updatedPages = [...currentPages, newPage];
    updateWebsiteConfig({ pages: updatedPages, activePageId: newPage.id });
    setActivePageId(newPage.id);
    setSelectedSectionId(newPage.sections[0].id);
    setNewPageTitle('');
    setIsAddPageModalOpen(false);
  };

  // Handler: Delete Page
  const handleDeletePage = (pageId: string) => {
    if (currentPages.length <= 1) {
      alert('Vous devez conserver au moins une page principale (Accueil).');
      return;
    }
    const updatedPages = currentPages.filter((p) => p.id !== pageId);
    const nextActive = updatedPages[0].id;
    updateWebsiteConfig({ pages: updatedPages, activePageId: nextActive });
    setActivePageId(nextActive);
  };

  // Handler: Section Reordering for active page
  const handleReorder = (id: string, direction: 'up' | 'down') => {
    const idx = activeSections.findIndex((s) => s.id === id);
    if (idx === -1) return;
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === activeSections.length - 1) return;

    const newSections = [...activeSections];
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    const temp = newSections[idx];
    newSections[idx] = newSections[targetIdx];
    newSections[targetIdx] = temp;

    if (activePageId === 'home') {
      updateWebsiteSections(newSections);
    }
    const updatedPages = currentPages.map((p) =>
      p.id === activePageId ? { ...p, sections: newSections } : p
    );
    updateWebsiteConfig({
      ...(activePageId === 'home' ? { sections: newSections } : {}),
      pages: updatedPages,
    });
  };

  // Handler: Toggle Section Visibility
  const handleToggleVisibility = (id: string) => {
    const newSections = activeSections.map((s) =>
      s.id === id ? { ...s, isVisible: !s.isVisible } : s
    );
    if (activePageId === 'home') {
      updateWebsiteSections(newSections);
    }
    const updatedPages = currentPages.map((p) =>
      p.id === activePageId ? { ...p, sections: newSections } : p
    );
    updateWebsiteConfig({ pages: updatedPages });
  };

  // Handler: Delete Section
  const handleDeleteSection = (id: string) => {
    const newSections = activeSections.filter((s) => s.id !== id);
    if (activePageId === 'home') {
      updateWebsiteSections(newSections);
    }
    const updatedPages = currentPages.map((p) =>
      p.id === activePageId ? { ...p, sections: newSections } : p
    );
    updateWebsiteConfig({ pages: updatedPages });
  };

  // Handler: Add Block to active page
  const handleAddBlock = (type: WebsiteSection['type'], title: string, subtitle: string) => {
    const defaultButtonText: Partial<Record<WebsiteSection['type'], string>> = {
      hero: 'Nous contacter',
      featured_products: 'Voir tous les produits',
      services: 'En savoir plus',
      about: 'En savoir plus',
      contact: 'Nous contacter',
      cta: 'Découvrir',
    };
    const newSection: WebsiteSection = {
      id: `sec_${Math.random().toString(36).substr(2, 7)}`,
      type,
      title,
      subtitle,
      isVisible: true,
      order: activeSections.length + 1,
      ...(defaultButtonText[type] ? { buttonText: defaultButtonText[type], buttonLink: type === 'contact' ? '#contact' : '#' } : {}),
      ...(type === 'hero' ? {
        imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&fit=crop',
        images: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&fit=crop'],
      } : type === 'gallery' ? { images: [] } : {}),
    };

    const newSections = [...activeSections, newSection];
    if (activePageId === 'home') {
      updateWebsiteSections(newSections);
    }
    const updatedPages = currentPages.map((p) =>
      p.id === activePageId ? { ...p, sections: newSections } : p
    );
    updateWebsiteConfig({ pages: updatedPages });
    setSelectedSectionId(newSection.id);
    setIsAddBlockModalOpen(false);
  };

  // Handler: Update field in selected section
  const updateSelectedSectionFields = (updates: Partial<WebsiteSection>) => {
    const newSections = activeSections.map((s) =>
      s.id === selectedSectionId ? { ...s, ...updates } : s
    );
    const updatedPages = currentPages.map((p) =>
      p.id === activePageId ? { ...p, sections: newSections } : p
    );
    updateWebsiteConfig({
      ...(activePageId === 'home' ? { sections: newSections } : {}),
      pages: updatedPages,
    });
  };

  const updateSelectedSectionField = (field: keyof WebsiteSection, value: any) => {
    updateSelectedSectionFields({ [field]: value });
  };

  const getSelectedBlockItems = (key: string): Array<Record<string, string>> => {
    const value = selectedSection?.customSettings?.[key];
    return Array.isArray(value) ? value : [];
  };

  const updateSelectedBlockItems = (key: string, items: Array<Record<string, string>>) => {
    if (!selectedSection) return;
    updateSelectedSectionField('customSettings', { ...selectedSection.customSettings, [key]: items });
  };

  const handleReorderFeaturedProducts = (sectionId: string, productIds: string[]) => {
    const newSections = activeSections.map((section) =>
      section.id === sectionId ? { ...section, productIds } : section
    );
    const updatedPages = currentPages.map((page) =>
      page.id === activePageId ? { ...page, sections: newSections } : page
    );
    updateWebsiteConfig({
      ...(activePageId === 'home' ? { sections: newSections } : {}),
      pages: updatedPages,
    });
  };

  const handleUpdateSectionFields = (sectionId: string, updates: Partial<WebsiteSection>) => {
    const newSections = activeSections.map((section) =>
      section.id === sectionId ? { ...section, ...updates } : section
    );
    const updatedPages = currentPages.map((page) =>
      page.id === activePageId ? { ...page, sections: newSections } : page
    );
    updateWebsiteConfig({
      ...(activePageId === 'home' ? { sections: newSections } : {}),
      pages: updatedPages,
    });
  };

  const getSelectedPosition = (field: 'textPositionX' | 'textPositionY' | 'buttonPositionX' | 'buttonPositionY' | 'servicesPositionX' | 'servicesPositionY', fallback: number) =>
    selectedSection?.responsiveSettings?.[viewport]?.[field] ?? (selectedSection?.[field as keyof WebsiteSection] as number | undefined) ?? fallback;

  const updateSelectedPosition = (field: 'textPositionX' | 'textPositionY' | 'buttonPositionX' | 'buttonPositionY' | 'servicesPositionX' | 'servicesPositionY', value: number) => {
    if (!selectedSection) return;
    const responsiveSettings = selectedSection.responsiveSettings || {};
    updateSelectedSectionField('responsiveSettings', {
      ...responsiveSettings,
      [viewport]: { ...responsiveSettings[viewport], [field]: value },
    });
  };

  const updateSelectedTextAlignment = (alignment: 'left' | 'center' | 'right') => {
    if (!selectedSection) return;
    const responsiveSettings = selectedSection.responsiveSettings || {};
    const textPositionX = alignment === 'left' ? 0 : alignment === 'center' ? 50 : 100;
    updateSelectedSectionFields({
      textAlign: alignment,
      responsiveSettings: { ...responsiveSettings, [viewport]: { ...responsiveSettings[viewport], textPositionX } },
    });
  };

  // Multi-Image Manager: Add image to active section
  const handleAddImageToSection = (imgUrl: string) => {
    if (!selectedSection) return;
    const currentImgs = selectedSection.images || (selectedSection.imageUrl ? [selectedSection.imageUrl] : []);
    const updatedImgs = [...currentImgs, imgUrl];
    updateSelectedSectionField('images', updatedImgs);
    if (!selectedSection.imageUrl) {
      updateSelectedSectionField('imageUrl', imgUrl);
    }
  };

  const handleReplaceImageInSection = (imgIndex: number, imgUrl: string) => {
    if (!selectedSection) return;
    const currentImgs = selectedSection.images || (selectedSection.imageUrl ? [selectedSection.imageUrl] : []);
    const updatedImgs = currentImgs.map((img, idx) => idx === imgIndex ? imgUrl : img);
    updateSelectedSectionField('images', updatedImgs);
    if (imgIndex === 0 || !selectedSection.imageUrl) {
      updateSelectedSectionField('imageUrl', updatedImgs[0] || imgUrl);
    }
  };

  const handleMainImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length || !selectedSection) return;
    if (files.some((file) => !file.type.startsWith('image/') || file.size > 5 * 1024 * 1024)) {
      alert('Chaque image doit faire moins de 5 Mo.');
      event.target.value = '';
      return;
    }

    setIsUploadingSectionImage(true);
    try {
      const currentImages = selectedSection.images || (selectedSection.imageUrl ? [selectedSection.imageUrl] : []);
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('folder', 'website-sections');
        const response = await fetch('/api/upload', { method: 'POST', body: formData });
        const data = await response.json();
        if (!response.ok || !data.url) throw new Error(data.error || 'Impossible de téléverser cette image.');
        uploadedUrls.push(data.url);
      }
      if (selectedSection.type === 'gallery' || (selectedSection.type === 'hero' && isHomePage)) {
        updateSelectedSectionFields({
          images: [...currentImages, ...uploadedUrls],
          ...(selectedSection.type === 'hero' && !selectedSection.imageUrl ? { imageUrl: uploadedUrls[0] } : {}),
        });
      } else {
        const imageUrl = uploadedUrls[0];
        updateSelectedSectionFields({
          imageUrl,
          images: currentImages.length ? [imageUrl, ...currentImages.slice(1)] : [imageUrl],
        });
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Impossible de téléverser cette image.');
    } finally {
      setIsUploadingSectionImage(false);
      event.target.value = '';
    }
  };

  const handleAddFeaturedProduct = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSection || selectedSection.type !== 'featured_products' || !newFeaturedProductImage) return;
    const selectedProductIds = selectedSection.productIds ?? products.slice(-featuredProductLimit).map((product) => product.id);
    if (selectedProductIds.length >= featuredProductLimit) return;
    const priceMatch = newFeaturedProductPrice.trim().match(/^([\d\s.,]+)\s*(HTG|GDS?|GOURDES?|USD|\$)?$/i);
    if (!newFeaturedProductName.trim() || !priceMatch) return;
    const rawAmount = priceMatch[1].replace(/\s/g, '');
    const normalizedAmount = rawAmount.includes('.') && rawAmount.includes(',')
      ? rawAmount.replace(/,/g, '')
      : rawAmount.replace(',', '.');
    const enteredAmount = Number(normalizedAmount);
    if (!Number.isFinite(enteredAmount) || enteredAmount < 0) return;
    const enteredCurrency = priceMatch[2]?.toUpperCase();
    const isHTG = enteredCurrency ? /^(HTG|GDS?|GOURDES?)$/.test(enteredCurrency) : currency === 'HTG';
    const priceInUSD = isHTG ? enteredAmount / exchangeRate : enteredAmount;
    if (!newFeaturedProductImage.type.startsWith('image/') || newFeaturedProductImage.size > 5 * 1024 * 1024) {
      alert('Choose an image under 5 MB.');
      return;
    }
    setIsAddingFeaturedProduct(true);
    try {
      const formData = new FormData();
      formData.append('file', newFeaturedProductImage);
      formData.append('folder', 'products');
      const response = await fetch('/api/upload', { method: 'POST', body: formData });
      const result = await response.json();
      if (!response.ok || !result.url) throw new Error(result.error || 'Upload failed.');
      const slug = newFeaturedProductName.trim().toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const product: Omit<Product, 'id' | 'createdAt' | 'totalSold'> = {
        name: newFeaturedProductName.trim(), slug, sku: `WEB-${Date.now()}`, description: '',
        category: 'Général', brand: business.name, price: priceInUSD, cost: 0,
        stock: 0, minStockAlert: 5, images: [result.url], status: 'published',
        channels: ['website'], locationStocks: {},
      };
      const createdProduct = addProduct(product);
      updateSelectedSectionField('productIds', selectedProductIds.length < featuredProductLimit ? [...selectedProductIds, createdProduct.id] : selectedProductIds);
      setNewFeaturedProductName('');
      setNewFeaturedProductPrice('');
      setNewFeaturedProductImage(null);
      if (featuredProductImageInputRef.current) featuredProductImageInputRef.current.value = '';
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Upload failed.');
    } finally {
      setIsAddingFeaturedProduct(false);
    }
  };

  const handleSaveFeaturedProduct = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const product = products.find((item) => item.id === editingFeaturedProductId);
    if (!product || !editingFeaturedProductName.trim()) return;
    const priceMatch = editingFeaturedProductPrice.trim().match(/^([\d\s.,]+)\s*(HTG|GDS?|GOURDES?|USD|\$)?$/i);
    if (!priceMatch) return;
    const rawAmount = priceMatch[1].replace(/\s/g, '');
    const normalizedAmount = rawAmount.includes('.') && rawAmount.includes(',') ? rawAmount.replace(/,/g, '') : rawAmount.replace(',', '.');
    const enteredAmount = Number(normalizedAmount);
    if (!Number.isFinite(enteredAmount) || enteredAmount < 0) return;
    const enteredCurrency = priceMatch[2]?.toUpperCase();
    const isHTG = enteredCurrency ? /^(HTG|GDS?|GOURDES?)$/.test(enteredCurrency) : currency === 'HTG';
    const price = isHTG ? enteredAmount / exchangeRate : enteredAmount;

    setIsSavingFeaturedProduct(true);
    try {
      let images = product.images || [];
      if (editingFeaturedProductImage) {
        if (!editingFeaturedProductImage.type.startsWith('image/') || editingFeaturedProductImage.size > 5 * 1024 * 1024) {
          throw new Error('Choose an image under 5 MB.');
        }
        const formData = new FormData();
        formData.append('file', editingFeaturedProductImage);
        formData.append('folder', 'products');
        const response = await fetch('/api/upload', { method: 'POST', body: formData });
        const result = await response.json();
        if (!response.ok || !result.url) throw new Error(result.error || 'Image upload failed.');
        images = [result.url, ...images.slice(1)];
      }
      const slug = editingFeaturedProductName.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      updateProduct(product.id, { name: editingFeaturedProductName.trim(), slug, price, images });
      setEditingFeaturedProductId(null);
      setEditingFeaturedProductImage(null);
      if (editingFeaturedProductImageInputRef.current) editingFeaturedProductImageInputRef.current.value = '';
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Product update failed.');
    } finally {
      setIsSavingFeaturedProduct(false);
    }
  };

  // Multi-Image Manager: Remove image from active section
  const handleRemoveImageFromSection = (imgIndex: number) => {
    if (!selectedSection || !selectedSection.images) return;
    const updatedImgs = selectedSection.images.filter((_, idx) => idx !== imgIndex);
    if (selectedSection.type === 'hero') {
      updateSelectedSectionFields({ images: updatedImgs, imageUrl: updatedImgs[0] });
    } else {
      updateSelectedSectionField('images', updatedImgs);
      if (updatedImgs.length > 0) updateSelectedSectionField('imageUrl', updatedImgs[0]);
    }
  };

  // AI Generation Trigger
  const handleRunAiGenerator = () => {
    setIsAiGenerating(true);
    const preset = AI_BUSINESS_PRESETS.find((p) => p.id === selectedNiche) || AI_BUSINESS_PRESETS[0];

    setTimeout(() => {
      // 1. Generate Home Sections
      const generatedHomeSections: WebsiteSection[] = [
        {
          id: 'sec_hero',
          type: 'hero',
          title: preset.heroTitle,
          subtitle: preset.heroSubtitle,
          buttonText: 'Découvrir nos offres',
          buttonLink: '#products',
          imageUrl: preset.heroImages[0],
          images: preset.heroImages,
          isVisible: true,
          order: 1
        },
        {
          id: 'sec_featured',
          type: 'featured_products',
          title: 'Nos Meilleures Ventes & Nouveautés',
          subtitle: 'Articles certifiés disponibles immédiatement avec livraison rapide.',
          isVisible: true,
          order: 2
        },
        {
          id: 'sec_services',
          type: 'services',
          title: 'Pourquoi Choisir Notre Entreprise ?',
          subtitle: preset.tagline,
          isVisible: true,
          order: 3
        },
        {
          id: 'sec_gallery',
          type: 'gallery',
          title: 'Nos Installations & Vitrine en Images',
          subtitle: 'Découvrez notre savoir-faire et nos équipements de pointe.',
          images: preset.heroImages,
          isVisible: true,
          order: 4
        },
        {
          id: 'sec_testimonials',
          type: 'testimonials',
          title: 'Avis Clients Vérifiés en Haïti',
          subtitle: 'La satisfaction de notre clientèle à Port-au-Prince, Pétion-Ville et province.',
          isVisible: true,
          order: 5
        },
        {
          id: 'sec_contact',
          type: 'contact',
          title: 'Contactez-nous & Commandez en Direct',
          subtitle: 'Notre équipe est à votre disposition par WhatsApp, téléphone et en boutique.',
          isVisible: true,
          order: 6
        }
      ];

      // 2. Generate Multi-Pages
      const generatedPages: WebsitePage[] = [
        { id: 'home', title: 'Accueil', slug: '/', sections: generatedHomeSections },
        { id: 'shop', title: 'Boutique', slug: '/boutique', sections: [
          { id: 'sec_shop_h', type: 'hero', title: `Boutique Officielle ${business.name}`, subtitle: 'Paiement sécurisé par MonCash, NatCash et carte bancaire.', imageUrl: preset.heroImages[1], images: preset.heroImages, isVisible: true, order: 1 },
          { id: 'sec_shop_p', type: 'featured_products', title: 'Tous les Articles en Stock', subtitle: 'Livraison express à domicile et en point relais.', isVisible: true, order: 2 }
        ]},
        { id: 'services', title: 'Nos Services', slug: '/services', sections: [
          { id: 'sec_srv_h', type: 'hero', title: 'Expertises & Accompagnement Pro', subtitle: preset.tagline, imageUrl: preset.heroImages[2], images: preset.heroImages, isVisible: true, order: 1 },
          { id: 'sec_srv_l', type: 'services', title: 'Nos Prestations Détaillées', subtitle: 'Intervention rapide et garantie sur tous nos travaux.', isVisible: true, order: 2 }
        ]},
        { id: 'about', title: 'À Propos', slug: '/a-propos', sections: [
          { id: 'sec_abt_h', type: 'hero', title: `L'Histoire de ${business.name}`, subtitle: 'Entreprise haïtienne dévouée à l’innovation et à la satisfaction client.', imageUrl: preset.heroImages[0], images: preset.heroImages, isVisible: true, order: 1 },
          { id: 'sec_abt_t', type: 'testimonials', title: 'Témoignages & Références', subtitle: 'Nos clients témoignent.', isVisible: true, order: 2 }
        ]},
        { id: 'contact', title: 'Contact', slug: '/contact', sections: [
          { id: 'sec_cnt_h', type: 'hero', title: 'Entrer en Contact', subtitle: 'Écrivez-nous ou passez nous voir en succursale.', imageUrl: preset.heroImages[1], images: preset.heroImages, isVisible: true, order: 1 },
          { id: 'sec_cnt_f', type: 'contact', title: 'Formulaire & Téléphone Direct', subtitle: 'Réponse garantie sous 1 heure.', isVisible: true, order: 2 }
        ]}
      ];

      updateWebsiteSections(generatedHomeSections);
      updateWebsiteConfig({
        theme: {
          ...websiteConfig.theme,
          primaryColor: preset.primaryColor
        },
        header: {
          ...websiteConfig.header,
          menuLinks: generatedPages.map((p) => ({ label: p.title, url: p.slug }))
        },
        pages: generatedPages,
        activePageId: 'home'
      });

      setIsAiGenerating(false);
      setIsAiModalOpen(false);
      setActivePageId('home');
      setSelectedSectionId('sec_hero');

      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch (e) {}
    }, 1200);
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    updateWebsiteConfig({ pages: currentPages, activePageId });
    const published = await publishWebsite();
    setIsPublishing(false);
    if (!published) return;
    setIsShareModalOpen(true);
    try { confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } }); } catch (e) {}
  };

  const localStoreUrl = `/site/${business.slug || 'mon-entreprise'}`;
  const storeDomain = process.env.NEXT_PUBLIC_STORE_DOMAIN || 'ebiznis.ht';
  const publicStoreUrl = `https://${business.slug || websiteConfig.subdomain || 'mon-entreprise'}.${storeDomain}`;

  const copyStoreLink = () => {
    navigator.clipboard.writeText(publicStoreUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const sectionImages = selectedSection?.images && selectedSection.images.length > 0
    ? selectedSection.images
    : selectedSection?.imageUrl
    ? [selectedSection.imageUrl]
    : [
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&fit=crop',
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&fit=crop',
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&fit=crop'
      ];

  const canvasWidth = viewport === 'desktop' ? 'w-[1440px]' : viewport === 'tablet' ? 'w-[768px]' : 'w-[390px]';
  const canvasFrame = `mx-auto shrink-0 bg-white border border-slate-200 min-h-screen ${canvasWidth}`;

  if (isPublicPreview) {
    return (
      <div className="fixed inset-0 z-[110] flex flex-col bg-white">
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
          <span className="text-sm font-bold text-slate-800">Aperçu public</span>
          <button
            type="button"
            onClick={() => setIsPublicPreview(false)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-700"
          >
            Retour au constructeur
          </button>
        </div>
        <main className="min-h-0 flex-1 overflow-auto bg-white">
          <div className="w-full min-h-screen bg-white">
            <StorefrontCanvas
              business={business}
              config={{ ...websiteConfig, pages: currentPages }}
              page={{ ...currentPage, sections: activeSections }}
              products={products}
              viewport={viewport}
              previewMode={false}
              publicBasePath={localStoreUrl}
              onSelectPage={handleSelectPage}
            />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`${isFocusMode ? 'fixed inset-0 z-[100] h-screen w-screen' : 'relative h-[calc(100vh-4rem)]'} flex flex-col bg-slate-50 text-slate-900 overflow-hidden select-none`}>
      {/* Top Action Bar */}
      <div className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm tracking-tight text-slate-900">
              Constructeur de site
            </span>
            <span className="text-xs text-slate-400">
              <span className="text-slate-500 font-mono font-semibold">{business.slug || websiteConfig.subdomain || 'mon-entreprise'}.{storeDomain}</span>
            </span>
          </div>
        </div>

        {/* Viewport frame switchers */}
        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 gap-1">
          <button
            onClick={() => setViewport('desktop')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewport === 'desktop' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Aperçu Ordinateur"
          >
            Ordinateur
          </button>
          <button
            onClick={() => setViewport('tablet')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewport === 'tablet' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Aperçu Tablette"
          >
            Tablette
          </button>
          <button
            onClick={() => setViewport('mobile')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewport === 'mobile' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Aperçu Mobile"
          >
            Mobile
          </button>
        </div>



        {/* Action Controls: Fullscreen & Publish */}
        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={() => setIsPublicPreview(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Aperçu public</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFocusMode(!isFocusMode)}
            className="px-3 py-1.5 rounded-lg border border-[#D21034] bg-[#D21034] text-xs font-semibold text-white hover:bg-[#b00d2b]"
          >
            {isFocusMode ? 'Quitter le plein écran' : 'Plein écran'}
          </button>

          {/* Publish & Share Button (Green) */}
          <button
            onClick={handlePublish}
            disabled={isPublishing}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 disabled:opacity-60 text-white text-xs font-bold transition-all cursor-pointer"
          >
            <span>{isPublishing ? 'Publication…' : websiteConfig.published ? 'Enregistrer et publier' : 'Publier'}</span>
          </button>
        </div>
      </div>

      {/* Pages Multi-Tab Bar (Accueil, Boutique, À Propos, Services, Contact, etc.) */}
      <div className="h-10 bg-slate-950/70 border-b border-slate-800/80 px-4 flex items-center justify-between overflow-x-auto custom-scrollbar">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-amber-400" /> Pages :
          </span>

          {currentPages.map((page) => {
            const isActive = page.id === activePageId;
            return (
              <div
                key={page.id}
                onClick={() => handleSelectPage(page.id)}
                className={`flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span>{page.title}</span>
                {currentPages.length > 1 && page.id !== 'home' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePage(page.id);
                    }}
                    className="opacity-40 hover:opacity-100 hover:text-rose-400 p-0.5"
                    title="Supprimer cette page"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          <button
            onClick={() => setIsAddPageModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 ml-1 transition-colors"
          >
            <Plus className="w-3 h-3 text-amber-400" />
            <span>Nouvelle page</span>
          </button>
        </div>

      </div>

      {/* 3-Panel Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT PANEL: Sections Tree & Block Palette */}
        {isBlocksPanelOpen ? (
        <div className="w-72 bg-slate-950/90 border-r border-slate-800 flex flex-col justify-between">
          <div>
            <div className="p-3 border-b border-slate-800/80 space-y-2.5">
              <div className="min-w-0 text-xs font-bold text-slate-200 uppercase tracking-wider truncate">
                Blocs <span className="text-slate-400">· {currentPage.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddBlockModalOpen(true)}
                  className="flex-1 whitespace-nowrap rounded-lg bg-[#D21034] px-2.5 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#b00d2b]"
                >
                  Ajouter un bloc
                </button>
                <button type="button" onClick={() => setIsBlocksPanelOpen(false)} className="shrink-0 rounded-lg border border-slate-700 px-2.5 py-2 text-[11px] font-semibold text-slate-300 hover:bg-slate-800">Masquer</button>
              </div>
            </div>

            <div className="p-2 space-y-1.5 overflow-y-auto max-h-[calc(100vh-16rem)] custom-scrollbar">
              {activeSections.map((sec, idx) => {
                const isSelected = selectedSectionId === sec.id;
                return (
                  <div
                    key={sec.id}
                    onClick={() => handleSelectSection(sec.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl text-xs font-medium cursor-pointer border transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-amber-500 text-white shadow-sm ring-1 ring-amber-500/30'
                        : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/60'
                    } ${!sec.isVisible && 'opacity-50'}`}
                  >
                    <div className="flex min-w-0 items-center gap-2 truncate">
                      <span className="text-[10px] font-mono text-slate-500">{idx + 1}</span>
                      <span className="truncate">{sec.title || sec.type}</span>
                      <button
                        type="button"
                        onClick={(event) => { event.stopPropagation(); handleToggleVisibility(sec.id); }}
                        className={`shrink-0 rounded p-1 ${sec.isVisible ? 'text-emerald-400 hover:text-emerald-300' : 'text-slate-500 hover:text-slate-300'}`}
                        title={sec.isVisible ? 'Masquer ce bloc' : 'Afficher ce bloc'}
                        aria-label={sec.isVisible ? 'Masquer ce bloc' : 'Afficher ce bloc'}
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1 opacity-80 hover:opacity-100" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleReorder(sec.id, 'up')}
                        disabled={idx === 0}
                        className="p-1 text-slate-400 hover:text-white disabled:opacity-20"
                        title="Monter"
                      >
                        <MoveUp className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleReorder(sec.id, 'down')}
                        disabled={idx === activeSections.length - 1}
                        className="p-1 text-slate-400 hover:text-white disabled:opacity-20"
                        title="Descendre"
                      >
                        <MoveDown className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDeleteSection(sec.id)}
                        className="p-1 text-rose-400 hover:text-rose-300"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
              <button type="button" onClick={handleSelectFooter} className={`flex w-full items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-semibold transition-all ${isFooterSelected ? 'border-amber-500 bg-slate-800 text-white ring-1 ring-amber-500/30' : 'border-slate-800/80 bg-slate-900/60 text-slate-300 hover:bg-slate-800/60'}`}>
                <span className="text-[10px] font-mono text-slate-500">↓</span>
                <span className="flex-1">Footer du site</span>
                <span className="text-[10px] text-slate-500">Toutes les pages</span>
              </button>
            </div>
          </div>

          <div className="p-3 border-t border-slate-800/80 bg-slate-950 space-y-2">
            <button
              onClick={() => setIsAddBlockModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-slate-700 hover:border-amber-500 text-slate-300 hover:text-amber-400 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Insérer un nouveau bloc
            </button>
          </div>
        </div>
        ) : <aside className="w-12 shrink-0 border-r border-slate-200 bg-white flex items-start justify-center py-3"><button type="button" onClick={() => setIsBlocksPanelOpen(true)} className="[writing-mode:vertical-rl] rounded-md bg-[#D21034] px-2 py-3 text-xs font-semibold text-white hover:bg-[#b00d2b]">Afficher les blocs</button></aside>}

        {/* CENTER PANEL: same storefront renderer used by the published shop */}
        <div className="flex-1 min-w-0 bg-slate-100 p-4 md:p-6 overflow-auto flex items-start justify-start">
          <div className={`${canvasFrame} shadow-xl`}>
            <StorefrontCanvas
              business={business}
              config={{ ...websiteConfig, pages: currentPages }}
              page={{ ...currentPage, sections: activeSections }}
              products={products}
              viewport={viewport}
              editor
              selectedFooter={isFooterSelected}
              selectedSectionId={selectedSectionId}
              onSelectSection={handleSelectSection}
              onSelectFooter={handleSelectFooter}
              onSelectPage={handleSelectPage}
              onReorderFeaturedProducts={handleReorderFeaturedProducts}
              onUpdateSectionFields={handleUpdateSectionFields}
            />
          </div>
        </div>
        {/* RIGHT PANEL: Customizer & Styling */}
        {isSettingsPanelOpen ? (
        <div className="w-80 bg-slate-950/90 border-l border-slate-800 p-4 space-y-6 overflow-y-auto custom-scrollbar">
          <div className="flex justify-end"><button type="button" onClick={() => setIsSettingsPanelOpen(false)} className="px-2 py-1 rounded-md border border-slate-700 text-[10px] font-semibold text-slate-300 hover:bg-slate-800">Masquer</button></div>
          {/* Tabs switch */}
          <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveTabPanel('sections')}
              className={`flex-1 py-1.5 rounded-lg transition-colors ${
                activeTabPanel === 'sections' ? 'bg-[#D21034] text-white shadow-xs' : 'text-slate-400'
              }`}
            >
              Bloc Actif
            </button>
            <button
              onClick={() => setActiveTabPanel('style')}
              className={`flex-1 py-1.5 rounded-lg transition-colors ${
                activeTabPanel === 'style' ? 'bg-[#D21034] text-white shadow-xs' : 'text-slate-400'
              }`}
            >
              Style & Thème
            </button>
          </div>

          {/* TAB 1: SECTION CONTENT EDITOR */}
          {activeTabPanel === 'sections' && selectedSection && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Édition du Bloc : <strong className="text-amber-400">{selectedSection.type.toUpperCase()}</strong>
     
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Titre principal</label>
                <input
                  type="text"
                  value={selectedSection.title}
                  onChange={(e) => updateSelectedSectionField('title', e.target.value)}
                  className="website-font-selector w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-normal focus:border-amber-500 outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-slate-300">Sous-titre / Paragraphe</label>
                  <button
                    type="button"
                    onClick={() => updateSelectedSectionField('subtitleVisible', selectedSection.subtitleVisible === false)}
                    className={`rounded-md p-1 ${selectedSection.subtitleVisible !== false ? 'text-emerald-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-800'}`}
                    title={selectedSection.subtitleVisible !== false ? 'Masquer le sous-titre' : 'Afficher le sous-titre'}
                    aria-label={selectedSection.subtitleVisible !== false ? 'Masquer le sous-titre' : 'Afficher le sous-titre'}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={selectedSection.subtitle || ''}
                  onChange={(e) => updateSelectedSectionField('subtitle', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-amber-500 outline-none resize-none"
                />
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <p className="mb-2 text-xs font-semibold text-slate-200">Alignement du texte</p>
                <div className="flex gap-1 rounded-lg bg-slate-950 p-1">
                  {([
                    ['left', AlignLeft, 'Gauche'],
                    ['center', AlignCenter, 'Centre'],
                    ['right', AlignRight, 'Droite'],
                  ] as const).map(([alignment, Icon, label]) => <button key={alignment} type="button" aria-label={label} title={label} onClick={() => updateSelectedTextAlignment(alignment)} className={`flex flex-1 justify-center rounded-md py-2 ${(selectedSection.textAlign || 'left') === alignment ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}><Icon className="h-4 w-4" /></button>)}
                </div>
              </div>

              {(selectedSection.type === 'about' || selectedSection.type === 'cta') && <label className="block text-xs font-semibold text-slate-300">Texte
                <textarea rows={5} value={selectedSection.content || ''} onChange={(event) => updateSelectedSectionField('content', event.target.value)} className="mt-1.5 w-full resize-y rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
              </label>}

              {selectedSection.type === 'services' && <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-200">Services ({Math.min(8, getSelectedBlockItems('serviceItems').length)}/8)</p><button type="button" disabled={getSelectedBlockItems('serviceItems').length >= 8} onClick={() => updateSelectedBlockItems('serviceItems', [...getSelectedBlockItems('serviceItems'), { id: `service_${Date.now()}`, title: 'Nouveau service', description: '' }].slice(0, 8))} className="rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"><Plus className="mr-1 inline h-3 w-3" />Ajouter</button></div>
                {getSelectedBlockItems('serviceItems').slice(0, 8).map((item, index, items) => <div key={item.id || index} className="space-y-2 rounded-lg bg-slate-900 p-2">
                  <div className="flex gap-2"><input value={item.title || ''} onChange={(event) => updateSelectedBlockItems('serviceItems', items.map((entry, i) => i === index ? { ...entry, title: event.target.value } : entry))} placeholder="Service" className="min-w-0 flex-1 rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /><button type="button" aria-label="Supprimer le service" onClick={() => updateSelectedBlockItems('serviceItems', items.filter((_, i) => i !== index))} className="text-slate-400 hover:text-rose-400"><X className="h-4 w-4" /></button></div>
                  <textarea rows={2} value={item.description || ''} onChange={(event) => updateSelectedBlockItems('serviceItems', items.map((entry, i) => i === index ? { ...entry, description: event.target.value } : entry))} placeholder="Description" className="w-full resize-y rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" />
                </div>)}
              </div>}

              {selectedSection.type === 'stats' && <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-200">Chiffres clés</p><button type="button" onClick={() => updateSelectedBlockItems('statItems', [...getSelectedBlockItems('statItems'), { id: `stat_${Date.now()}`, value: '0', label: 'Nouveau chiffre' }])} className="rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold text-white"><Plus className="mr-1 inline h-3 w-3" />Ajouter</button></div>
                {getSelectedBlockItems('statItems').map((item, index, items) => <div key={item.id || index} className="flex gap-2 rounded-lg bg-slate-900 p-2"><input value={item.value || ''} onChange={(event) => updateSelectedBlockItems('statItems', items.map((entry, i) => i === index ? { ...entry, value: event.target.value } : entry))} placeholder="Valeur" className="w-20 rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /><input value={item.label || ''} onChange={(event) => updateSelectedBlockItems('statItems', items.map((entry, i) => i === index ? { ...entry, label: event.target.value } : entry))} placeholder="Libellé" className="min-w-0 flex-1 rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /><button type="button" aria-label="Supprimer le chiffre" onClick={() => updateSelectedBlockItems('statItems', items.filter((_, i) => i !== index))} className="text-slate-400 hover:text-rose-400"><X className="h-4 w-4" /></button></div>)}
                <label className="block pt-1 text-[11px] text-slate-300">Taille des chiffres · {selectedSection.customSettings?.statValueSize || 36}px<input type="range" min="24" max="72" step="2" value={selectedSection.customSettings?.statValueSize || 36} onChange={(event) => updateSelectedSectionField('customSettings', { ...selectedSection.customSettings, statValueSize: Number(event.target.value) })} className="w-full accent-amber-500" /></label>
              </div>}

              {selectedSection.type === 'testimonials' && <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-200">Avis clients</p><button type="button" onClick={() => updateSelectedBlockItems('testimonialItems', [...getSelectedBlockItems('testimonialItems'), { id: `review_${Date.now()}`, name: '', role: '', comment: '' }])} className="rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold text-white"><Plus className="mr-1 inline h-3 w-3" />Ajouter</button></div>
                {getSelectedBlockItems('testimonialItems').map((item, index, items) => <div key={item.id || index} className="space-y-2 rounded-lg bg-slate-900 p-2"><div className="flex gap-2"><input value={item.name || ''} onChange={(event) => updateSelectedBlockItems('testimonialItems', items.map((entry, i) => i === index ? { ...entry, name: event.target.value } : entry))} placeholder="Nom" className="min-w-0 flex-1 rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /><input value={item.role || ''} onChange={(event) => updateSelectedBlockItems('testimonialItems', items.map((entry, i) => i === index ? { ...entry, role: event.target.value } : entry))} placeholder="Rôle" className="min-w-0 flex-1 rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /><button type="button" aria-label="Supprimer l’avis" onClick={() => updateSelectedBlockItems('testimonialItems', items.filter((_, i) => i !== index))} className="text-slate-400 hover:text-rose-400"><X className="h-4 w-4" /></button></div><div className="flex items-center gap-2"><span className="text-[11px] text-slate-400">Étoiles</span><select value={item.rating || '5'} onChange={(event) => updateSelectedBlockItems('testimonialItems', items.map((entry, i) => i === index ? { ...entry, rating: event.target.value } : entry))} className="rounded-md border border-slate-800 bg-slate-950 px-2 py-1 text-xs text-white">{[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} / 5</option>)}</select></div><textarea rows={2} value={item.comment || ''} onChange={(event) => updateSelectedBlockItems('testimonialItems', items.map((entry, i) => i === index ? { ...entry, comment: event.target.value } : entry))} placeholder="Avis" className="w-full resize-y rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /></div>)}
              </div>}

              {selectedSection.type === 'contact' && <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <p className="text-xs font-semibold text-slate-200">Champs du formulaire</p>
                {([
                  ['name', 'Nom', true], ['phone', 'Téléphone', true], ['email', 'Email', false], ['message', 'Message', true],
                ] as const).map(([field, label, defaultVisible]) => <label key={field} className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" checked={selectedSection.customSettings?.contactFields?.[field] ?? defaultVisible} onChange={(event) => updateSelectedSectionField('customSettings', { ...selectedSection.customSettings, contactFields: { ...selectedSection.customSettings?.contactFields, [field]: event.target.checked } })} className="accent-amber-500" />{label}</label>)}
                <p className="text-[10px] leading-relaxed text-slate-400">Les messages seront envoyés par WhatsApp, ou par email si WhatsApp n’est pas configuré.</p>
              </div>}

              {selectedSection.type === 'faq' && <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-200">Questions / réponses</p><button type="button" onClick={() => updateSelectedBlockItems('faqItems', [...getSelectedBlockItems('faqItems'), { id: `faq_${Date.now()}`, question: '', answer: '' }])} className="rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold text-white"><Plus className="mr-1 inline h-3 w-3" />Ajouter</button></div>
                {getSelectedBlockItems('faqItems').map((item, index, items) => <div key={item.id || index} className="space-y-2 rounded-lg bg-slate-900 p-2"><div className="flex gap-2"><input value={item.question || ''} onChange={(event) => updateSelectedBlockItems('faqItems', items.map((entry, i) => i === index ? { ...entry, question: event.target.value } : entry))} placeholder="Question" className="min-w-0 flex-1 rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /><button type="button" aria-label="Supprimer la question" onClick={() => updateSelectedBlockItems('faqItems', items.filter((_, i) => i !== index))} className="text-slate-400 hover:text-rose-400"><X className="h-4 w-4" /></button></div><textarea rows={2} value={item.answer || ''} onChange={(event) => updateSelectedBlockItems('faqItems', items.map((entry, i) => i === index ? { ...entry, answer: event.target.value } : entry))} placeholder="Réponse" className="w-full resize-y rounded-md border border-slate-800 bg-slate-950 px-2 py-1.5 text-xs text-white" /></div>)}
              </div>}

              {selectedSection.type === 'featured_products' && (
                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                  <p className="text-xs font-semibold text-slate-200">Produits phares (max. {featuredProductLimit})</p>
                  {featuredProductLimitReached && <p role="status" className="rounded-lg bg-amber-500/10 px-2.5 py-2 text-[11px] font-semibold text-amber-300">{selectedFeaturedProductIds.length} produits phares sont déjà sélectionnés. Retirez-en un pour en ajouter un autre.</p>}
                  <div className="max-h-36 space-y-1.5 overflow-y-auto">
                    {products.map((product) => {
                      const selectedProductIds = selectedSection.productIds ?? products.slice(0, isProductPage ? featuredProductLimit : 3).map((item) => item.id);
                      const isSelected = selectedProductIds.includes(product.id);
                      const limitReached = selectedProductIds.length >= featuredProductLimit;
                      const minimumReached = isProductPage || selectedProductIds.length > 3;
                      return <div key={product.id} className="flex items-center gap-2 rounded-lg bg-slate-800/70 px-2 py-1.5 text-xs">
                        <label className={`flex min-w-0 flex-1 items-center gap-2 ${(!isSelected && limitReached) || (isSelected && !minimumReached) ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
                          <input type="checkbox" checked={isSelected} disabled={false} onChange={() => {
                            if (isSelected && !minimumReached) {
                              addNotification('warning', 'Minimum de favoris atteint', 'Vous devez conserver au moins 3 produits favoris.');
                              return;
                            }
                            if (!isSelected && limitReached) {
                              addNotification('warning', 'Maximum de favoris atteint', `Vous ne pouvez pas avoir plus de ${featuredProductLimit} produits favoris.`);
                              return;
                            }
                            updateSelectedSectionField('productIds', (isSelected ? selectedProductIds.filter((id) => id !== product.id) : [...selectedProductIds, product.id]).slice(0, featuredProductLimit));
                          }} className="accent-amber-500" />
                          <span className="min-w-0 truncate text-slate-200">{product.name}</span>
                        </label>
                        <button type="button" title="Modifier le produit" aria-label={`Modifier ${product.name}`} onClick={() => { setEditingFeaturedProductId(product.id); setEditingFeaturedProductName(product.name); setEditingFeaturedProductPrice(formatMoney(product.price)); setEditingFeaturedProductImage(null); }} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-700 hover:text-white"><Pencil className="h-3.5 w-3.5" /></button>
                      </div>;
                    })}
                  </div>
                  {editingFeaturedProductId && <form onSubmit={handleSaveFeaturedProduct} className="space-y-2 rounded-lg border border-slate-700 bg-slate-900 p-2.5">
                    <input required value={editingFeaturedProductName} onChange={(event) => setEditingFeaturedProductName(event.target.value)} placeholder="Nom" className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                    <input required type="text" inputMode="decimal" value={editingFeaturedProductPrice} onChange={(event) => setEditingFeaturedProductPrice(event.target.value)} placeholder="Prix et devise" className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                    <input ref={editingFeaturedProductImageInputRef} type="file" accept="image/*" onChange={(event) => setEditingFeaturedProductImage(event.target.files?.[0] || null)} className="w-full text-[10px] text-slate-300 file:mr-2 file:rounded-md file:border-0 file:bg-slate-800 file:px-2 file:py-2 file:text-[10px] file:text-white" />
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditingFeaturedProductId(null)} className="flex-1 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300">Annuler</button>
                      <button type="submit" disabled={isSavingFeaturedProduct} className="flex-1 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 disabled:opacity-50">{isSavingFeaturedProduct ? 'Enregistrement…' : 'Enregistrer'}</button>
                    </div>
                  </form>}
                  <form onSubmit={handleAddFeaturedProduct} className={`space-y-2 border-t border-slate-800 pt-3 ${featuredProductLimitReached ? 'opacity-45' : ''}`}>
                    <fieldset disabled={featuredProductLimitReached || isAddingFeaturedProduct} className="space-y-2 disabled:cursor-not-allowed">
                    <input required value={newFeaturedProductName} onChange={(event) => setNewFeaturedProductName(event.target.value)} placeholder="Nom" className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                    <div className="flex gap-2">
                      <input required type="text" inputMode="decimal" value={newFeaturedProductPrice} onChange={(event) => setNewFeaturedProductPrice(event.target.value)} placeholder="Prix (ex. 500 HTG)" className="min-w-0 flex-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                      <input ref={featuredProductImageInputRef} required type="file" accept="image/*" onChange={(event) => setNewFeaturedProductImage(event.target.files?.[0] || null)} className="min-w-0 flex-1 text-[10px] text-slate-300 file:mr-2 file:rounded-md file:border-0 file:bg-slate-800 file:px-2 file:py-2 file:text-[10px] file:text-white" />
                    </div>
                    <button type="submit" disabled={featuredProductLimitReached || isAddingFeaturedProduct || !newFeaturedProductImage} className="w-full rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400">{featuredProductLimitReached ? 'Maximum atteint' : isAddingFeaturedProduct ? 'Upload…' : '+ Ajouter'}</button>
                    </fieldset>
                  </form>
                  <label className="block text-xs font-semibold text-slate-300">Texte du bouton
                    <input type="text" value={selectedSection.buttonText || 'Voir tous les produits'} onChange={(event) => updateSelectedSectionField('buttonText', event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                  </label>
                  <button type="button" onClick={() => updateSelectedSectionField('buttonVisible', selectedSection.buttonVisible === false)} className="w-full rounded-lg border border-slate-800 px-3 py-2 text-xs font-semibold text-slate-200">{selectedSection.buttonVisible === false ? 'Afficher le bouton' : 'Masquer le bouton'}</button>
                  <div className="space-y-3 border-t border-slate-800 pt-3">
                    <p className="text-xs font-semibold text-slate-200">Position du texte · {viewport === 'desktop' ? 'Ordinateur' : viewport === 'tablet' ? 'Tablette' : 'Mobile'}</p>
                    {(['textPositionX', 'textPositionY'] as const).map((field) => <label key={field} className="block text-[11px] text-slate-300">{field.endsWith('X') ? 'Horizontal' : 'Vertical'} · {getSelectedPosition(field, 50)}%<input type="range" min="0" max="100" value={getSelectedPosition(field, 50)} onChange={(event) => updateSelectedPosition(field, Number(event.target.value))} className="w-full accent-amber-500" /></label>)}
                    <p className="text-xs font-semibold text-slate-200">Position du bouton</p>
                    {(['buttonPositionX', 'buttonPositionY'] as const).map((field) => <label key={field} className="block text-[11px] text-slate-300">{field.endsWith('X') ? 'Horizontal' : 'Vertical'} · {getSelectedPosition(field, 50)}%<input type="range" min="0" max="100" value={getSelectedPosition(field, 50)} onChange={(event) => updateSelectedPosition(field, Number(event.target.value))} className="w-full accent-amber-500" /></label>)}
                  </div>
                </div>
              )}
              {selectedSection.type === 'hero' && isHomePage && <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <div className="flex items-center justify-between gap-3"><p className="text-xs font-semibold text-slate-200">Carrousel</p><input type="checkbox" checked={selectedSection.customSettings?.heroCarouselEnabled !== false} onChange={(event) => updateSelectedSectionField('customSettings', { ...selectedSection.customSettings, heroCarouselEnabled: event.target.checked })} aria-label="Activer le carrousel" className="accent-amber-500" /></div>
                {selectedSection.customSettings?.heroCarouselEnabled !== false && <label className="block text-[11px] text-slate-300">Durée par image · {selectedSection.customSettings?.heroCarouselInterval || 5} s<input type="range" min="2" max="12" value={selectedSection.customSettings?.heroCarouselInterval || 5} onChange={(event) => updateSelectedSectionField('customSettings', { ...selectedSection.customSettings, heroCarouselInterval: Number(event.target.value) })} className="w-full accent-amber-500" /></label>}
                <p className="text-[10px] text-slate-400">Ajoute plusieurs images pour créer le carrousel.</p>
              </div>}

              {selectedSection.type === 'hero' && (
                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                  <p className="text-xs font-semibold text-slate-200">
                    Position du titre et du sous-titre — {viewport === 'desktop' ? 'Ordinateur' : viewport === 'tablet' ? 'Tablette' : 'Mobile'}
                  </p>
                  <label className="block text-xs font-semibold text-slate-300">
                    Horizontale : {getSelectedPosition('textPositionX', 20)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={getSelectedPosition('textPositionX', 20)}
                    onChange={(e) => updateSelectedPosition('textPositionX', Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                  <label className="block text-xs font-semibold text-slate-300">
                    Verticale : {getSelectedPosition('textPositionY', 50)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={getSelectedPosition('textPositionY', 50)}
                    onChange={(e) => updateSelectedPosition('textPositionY', Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              )}

              {selectedSection.type !== 'hero' && selectedSection.type !== 'featured_products' && (
                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                  <p className="text-xs font-semibold text-slate-200">Position du texte · {viewport === 'desktop' ? 'Ordinateur' : viewport === 'tablet' ? 'Tablette' : 'Mobile'}</p>
                  {(['textPositionX', 'textPositionY'] as const).map((field) => <label key={field} className="block text-[11px] text-slate-300">{field.endsWith('X') ? 'Horizontal' : 'Vertical'} · {getSelectedPosition(field, 0)}%<input type="range" min="0" max="100" value={getSelectedPosition(field, 0)} onChange={(event) => updateSelectedPosition(field, Number(event.target.value))} className="w-full accent-amber-500" /></label>)}
                </div>
              )}

              {selectedSection.type === 'services' && <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                <p className="text-xs font-semibold text-slate-200">Position des services · {viewport === 'desktop' ? 'Ordinateur' : viewport === 'tablet' ? 'Tablette' : 'Mobile'}</p>
                {(['servicesPositionX', 'servicesPositionY'] as const).map((field) => <label key={field} className="block text-[11px] text-slate-300">{field.endsWith('X') ? 'Horizontal' : 'Vertical'} · {getSelectedPosition(field, field.endsWith('X') ? 50 : 0)}%<input type="range" min="0" max="100" value={getSelectedPosition(field, field.endsWith('X') ? 50 : 0)} onChange={(event) => updateSelectedPosition(field, Number(event.target.value))} className="w-full accent-amber-500" /></label>)}
                <p className="text-[10px] text-slate-400">Tu peux aussi faire glisser la grille directement sur la page.</p>
              </div>}

              {['hero', 'services', 'about', 'contact', 'cta'].includes(selectedSection.type) && (
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label className="block text-xs font-semibold text-slate-300">Texte du bouton CTA</label>
                    <button
                      type="button"
                      onClick={() => updateSelectedSectionField('buttonVisible', selectedSection.buttonVisible === false)}
                      className={`rounded-md p-1 ${selectedSection.buttonVisible !== false ? 'text-emerald-400 hover:bg-slate-800' : 'text-slate-500 hover:bg-slate-800'}`}
                      title={selectedSection.buttonVisible !== false ? 'Masquer le bouton' : 'Afficher le bouton'}
                      aria-label={selectedSection.buttonVisible !== false ? 'Masquer le bouton' : 'Afficher le bouton'}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={selectedSection.buttonText || ({ hero: 'Nous contacter', services: 'En savoir plus', about: 'En savoir plus', contact: 'Nous contacter', cta: 'Découvrir' } as Record<string, string>)[selectedSection.type]}
                    onChange={(e) => updateSelectedSectionField('buttonText', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-amber-500 outline-none"
                  />
                  {selectedSection.type !== 'contact' && <label className="mt-3 block text-xs font-semibold text-slate-300">Lien du bouton
                    <input type="text" value={selectedSection.buttonLink || ''} onChange={(event) => updateSelectedSectionField('buttonLink', event.target.value)} placeholder="#contact ou https://…" className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
                  </label>}
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <label htmlFor="section-button-color" className="text-xs font-semibold text-slate-300">Couleur du bouton</label>
                    <input
                      id="section-button-color"
                      type="color"
                      value={selectedSection.buttonColor || websiteConfig.theme.primaryColor || '#00209F'}
                      onChange={(e) => updateSelectedSectionField('buttonColor', e.target.value)}
                      className="h-8 w-12 cursor-pointer rounded border border-slate-700 bg-slate-900 p-1"
                    />
                  </div>
                  {selectedSection.type !== 'contact' && <div className="mt-3 space-y-3">
                    <p className="text-xs font-semibold text-slate-200">
                      Position du bouton — {viewport === 'desktop' ? 'Ordinateur' : viewport === 'tablet' ? 'Tablette' : 'Mobile'}
                    </p>
                    <label className="block text-xs font-semibold text-slate-300">
                      Position horizontale : {getSelectedPosition('buttonPositionX', 20)}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={getSelectedPosition('buttonPositionX', 20)}
                      onChange={(e) => updateSelectedPosition('buttonPositionX', Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                    <label className="block text-xs font-semibold text-slate-300">
                      Position verticale : {getSelectedPosition('buttonPositionY', 80)}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={getSelectedPosition('buttonPositionY', 80)}
                      onChange={(e) => updateSelectedPosition('buttonPositionY', Number(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>}
                </div>
              )}

              {(['hero', 'about', 'gallery'].includes(selectedSection.type) && (selectedSection.type !== 'hero' || isHomePage)) && <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">{selectedSection.type === 'gallery' || (selectedSection.type === 'hero' && isHomePage) ? selectedSection.type === 'gallery' ? 'Ajouter des images' : 'Images du carrousel' : 'Image principale'}</label>
                <input
                  ref={sectionImageInputRef}
                  type="file"
                  accept="image/*"
                  multiple={(selectedSection.type === 'hero' && isHomePage) || selectedSection.type === 'gallery'}
                  onChange={handleMainImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => sectionImageInputRef.current?.click()}
                  disabled={isUploadingSectionImage}
                  className="mt-2 w-full rounded-xl border border-amber-500 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 disabled:opacity-60"
                >
                  {isUploadingSectionImage ? 'Téléversement en cours…' : selectedSection.type === 'gallery' || (selectedSection.type === 'hero' && isHomePage) ? 'Ajouter des images depuis mon appareil' : 'Téléverser une image depuis mon appareil'}
                </button>
                {(selectedSection.type === 'gallery' || (selectedSection.type === 'hero' && isHomePage)) && <div className="mt-3 grid grid-cols-3 gap-2">{(selectedSection.images || (selectedSection.imageUrl ? [selectedSection.imageUrl] : [])).map((image, index) => <div key={`${image}-${index}`} className="relative"><img src={image} alt={`Image ${index + 1}`} className="h-16 w-full rounded-md object-cover" />{selectedSection.type === 'hero' && <button type="button" onClick={() => { const current = selectedSection.images || (selectedSection.imageUrl ? [selectedSection.imageUrl] : []); const reordered = [current[index], ...current.filter((_, itemIndex) => itemIndex !== index)]; updateSelectedSectionFields({ images: reordered, imageUrl: reordered[0] }); }} className="absolute bottom-1 left-1 rounded bg-slate-950/80 px-1.5 py-0.5 text-[9px] font-semibold text-white">{index === 0 ? 'Principale' : 'Définir'}</button>}<button type="button" aria-label="Supprimer l’image" onClick={() => handleRemoveImageFromSection(index)} className="absolute right-1 top-1 rounded bg-slate-950/80 p-1 text-white hover:text-rose-400"><X className="h-3 w-3" /></button></div>)}</div>}
              </div>}
            </div>
          )}

          {/* TAB 3: THEME & STYLING */}
          {activeTabPanel === 'sections' && isFooterSelected && (
            <div className="space-y-4 animate-fade-in">
              <div><p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Édition du bloc : <strong className="text-amber-400">FOOTER</strong></p><p className="mt-1 text-[11px] leading-relaxed text-slate-400">Les changements s’appliquent au footer de toutes les pages.</p></div>
              <label className="block text-xs font-semibold text-slate-300">Texte de présentation
                <textarea rows={3} value={websiteConfig.footer?.aboutText || ''} onChange={(event) => updateWebsiteConfig({ footer: { ...websiteConfig.footer, aboutText: event.target.value } })} className="mt-1.5 w-full resize-y rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
              </label>
              <label className="block text-xs font-semibold text-slate-300">Texte de copyright
                <input type="text" value={websiteConfig.footer?.copyrightText || ''} onChange={(event) => updateWebsiteConfig({ footer: { ...websiteConfig.footer, copyrightText: event.target.value } })} className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none focus:border-amber-500" />
              </label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-xs font-semibold text-slate-300"><span>Afficher les réseaux sociaux</span><input type="checkbox" checked={websiteConfig.footer?.showSocials !== false} onChange={(event) => updateWebsiteConfig({ footer: { ...websiteConfig.footer, showSocials: event.target.checked } })} className="accent-amber-500" /></label>
              {([['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok']] as const).map(([network, label]) => <label key={network} className="block text-xs font-semibold text-slate-300">Lien {label}
                <input type="url" placeholder={`https://${network}.com/...`} value={websiteConfig.footer?.socialLinks?.[network] ?? business.socialLinks?.[network] ?? ''} onChange={(event) => updateWebsiteConfig({ footer: { ...websiteConfig.footer, socialLinks: { ...(websiteConfig.footer?.socialLinks || business.socialLinks || {}), [network]: event.target.value } } })} className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white outline-none placeholder:text-slate-500 focus:border-amber-500" />
              </label>)}
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3"><p className="text-xs font-semibold text-slate-200">Liens de pages</p><p className="mt-1 text-[10px] text-slate-400">Ajoutés automatiquement au footer.</p><div className="mt-2 flex flex-wrap gap-1.5">{currentPages.map((page) => <span key={page.id} className="rounded-md bg-slate-800 px-2 py-1 text-[10px] text-slate-300">{page.title}</span>)}</div></div>
            </div>
          )}

          {activeTabPanel === 'style' && (
            <div className="space-y-5 animate-fade-in">

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Police de Caractères</label>
                <select
                  value={websiteConfig.theme.fontFamily}
                  onChange={(e) =>
                    updateWebsiteConfig({
                      theme: { ...websiteConfig.theme, fontFamily: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-amber-500 outline-none"
                >
                  <option value="Inter">Inter — Neutre & optimisé pour les interfaces</option>
                  <option value="Plus Jakarta Sans">Plus Jakarta Sans — Géométrique & corporate</option>
                  <option value="Outfit">Outfit — Arrondi & contemporain</option>
                  <option value="Manrope">Manrope — Moderne & équilibré</option>
                  <option value="DM Sans">DM Sans — Sobre & lisible</option>
                  <option value="Source Sans 3">Source Sans 3 — Clair & éditorial</option>
                  <option value="Lato">Lato — Chaleureux & polyvalent</option>
                  <option value="Montserrat">Montserrat — Géométrique & affirmé</option>
                  <option value="Roboto">Roboto — Neutre & fonctionnel</option>
                  <option value="Open Sans">Open Sans — Classique & très lisible</option>
                  <option value="Nunito Sans">Nunito Sans — Accueillant & doux</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Style des Boutons</label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {['rounded', 'pill', 'square'].map((style) => (
                    <button
                      key={style}
                      onClick={() =>
                        updateWebsiteConfig({
                          theme: { ...websiteConfig.theme, buttonStyle: style as any },
                        })
                      }
                      className={`py-2 border text-center capitalize rounded-lg cursor-pointer ${
                        websiteConfig.theme.buttonStyle === style
                          ? 'bg-[#D21034] text-white border-[#D21034] font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>


              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-[11px] font-semibold text-white">Domaine & Hébergement</p>
                <p className="text-[10px] text-slate-400">
                  Adresse proposée : <strong>{business.slug || 'mon-entreprise'}.{storeDomain}</strong>. Elle sera accessible après configuration du domaine et de ses sous-domaines sur l’hébergement.
                </p>
              </div>
            </div>
          )}
        </div>
        ) : <aside className="w-12 shrink-0 border-l border-slate-200 bg-white flex items-start justify-center py-3"><button type="button" onClick={() => setIsSettingsPanelOpen(true)} className="[writing-mode:vertical-rl] rounded-md bg-[#D21034] px-2 py-3 text-xs font-semibold text-white hover:bg-[#b00d2b]">Afficher les options</button></aside>}
      </div>

      {/* MODAL 1: AI WEBSITE CONTENT GENERATOR */}
      {isAiModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={() => !isAiGenerating && setIsAiModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Générateur de Contenu IA (Haïti)</h3>
                  <p className="text-xs text-slate-400">
                    Générez automatiquement les pages, textes, slogans et photos adaptés à votre secteur.
                  </p>
                </div>
              </div>
              {!isAiGenerating && (
                <button
                  onClick={() => setIsAiModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-300">
                1. Choisissez le secteur d'activité de votre entreprise :
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto custom-scrollbar pr-1">
                {AI_BUSINESS_PRESETS.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedNiche(p.id)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                      selectedNiche === p.id
                        ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500/30 text-white'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <p className="font-bold text-xs">{p.label}</p>
                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-1">{p.tagline}</p>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-300 space-y-1">
                <p className="font-bold text-amber-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Ce que l'IA va créer :
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-400 text-[10px]">
                  <li>5 pages complètes : Accueil, Boutique, Services, À Propos, Contact</li>
                  <li>Textes et accroches avec adresses réelles en Haïti (Pétion-Ville, Delmas, Cap-Haïtien)</li>
                  <li>Galerie de photos haute résolution adaptées</li>
                  <li>Configuration des moyens de paiement MonCash & NatCash</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isAiGenerating}
                onClick={handleRunAiGenerator}
                className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-75 text-white text-xs font-black shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isAiGenerating ? (
                  <>
                    <Wand2 className="w-4 h-4 animate-spin text-amber-300" />
                    <span>Génération des pages en cours avec l'IA...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Générer mon site complet maintenant</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD NEW PAGE */}
      {isAddPageModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsAddPageModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Ajouter une nouvelle page</h3>
                <p className="text-xs text-slate-400">Créez une page supplémentaire sur votre site</p>
              </div>
              <button
                onClick={() => setIsAddPageModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Titre de la page</label>
                <input
                  type="text"
                  value={newPageTitle}
                  onChange={(e) => setNewPageTitle(e.target.value)}
                  placeholder="Ex: FAQ, Galerie, Blog, Tarifs, Événements..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs outline-none focus:border-amber-500"
                />
              </div>

              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['FAQ & Questions', 'Galerie Photos', 'Événements', 'Promotions', 'Partenaires'].map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => setNewPageTitle(sug)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 font-medium"
                  >
                    + {sug}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleCreateNewPage}
                disabled={!newPageTitle.trim()}
                className="flex-1 py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer"
              >
                Créer la page
              </button>
              <button
                type="button"
                onClick={() => setIsAddPageModalOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD NEW BLOCK */}
      {isAddBlockModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsAddBlockModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Insérer un nouveau bloc</h3>
                <p className="text-xs text-slate-400">Choisissez une section prête à l'emploi</p>
              </div>
              <button
                onClick={() => setIsAddBlockModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { type: 'hero', title: isHomePage ? 'Bannière Intro & Carrousel' : 'Bannière Intro', desc: isHomePage ? 'Accroche visuelle avec slider et bouton' : 'Accroche visuelle avec image et bouton' },
                { type: 'featured_products', title: 'Catalogue & Produits', desc: 'Grille de vos meilleurs articles' },
                { type: 'services', title: 'Services & Pôles', desc: 'Présentation de vos spécialités métiers' },
                { type: 'gallery', title: 'Galerie & Multi-Photos', desc: 'Grille d’images et réalisations' },
                { type: 'testimonials', title: 'Témoignages & Avis', desc: 'Retours de clients avec étoiles' },
                { type: 'contact', title: 'Formulaire de Contact', desc: 'Téléphone, WhatsApp et coordonnées' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() =>
                    handleAddBlock(
                      item.type as any,
                      item.title,
                      'Description personnalisable de cette nouvelle section.'
                    )
                  }
                  className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-amber-500 cursor-pointer transition-all hover:scale-[1.02] group"
                >
                  <h4 className="font-bold text-xs text-white group-hover:text-amber-400">{item.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: SHARE & SOCIAL NETWORKS MODAL UPON PUBLICATION */}
      {isShareModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={() => setIsShareModalOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-black shadow-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
                    <span>Site Publié avec Succès !</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Votre boutique est maintenant prête et accessible.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsShareModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Local Preview Action Box */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5" />
                  Aperçu Direct sur votre Machine (Local)
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  En direct
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Vous pouvez tester et commander vos produits en local sur ce lien :
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 truncate">
                  {typeof window !== 'undefined' ? window.location.origin : ''}{localStoreUrl}
                </div>
                <a
                  href={localStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>Ouvrir en Local</span>
                </a>
              </div>
            </div>

            {/* Public Link Box with Copy Button */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">
                🌐 Adresse Web Officielle de votre Boutique :
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-white truncate">
                  {publicStoreUrl}
                </div>
                <button
                  type="button"
                  onClick={copyStoreLink}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isCopied
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>Copié !</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 1-Click Social Media Share Buttons */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-[#D21034]" />
                <span>Partager directement sur vos Réseaux Sociaux :</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Bonjour ! Venez découvrir la boutique officielle de ${business.name} sur ebiznis.ht : ${publicStoreUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicStoreUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Facebook</span>
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Découvrez notre boutique officielle ${business.name} sur ebiznis.ht : ${publicStoreUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-black hover:bg-slate-950 border border-slate-700 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Twitter / X</span>
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(publicStoreUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#0A66C2] hover:bg-[#095196] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Quick POS Return Option */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  setIsShareModalOpen(false);
                  setActiveTab('pos');
                }}
                className="flex-1 py-3 rounded-2xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Accéder à la Caisse POS</span>
              </button>
              <button
                onClick={() => setIsShareModalOpen(false)}
                className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
