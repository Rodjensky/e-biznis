(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/initialData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialBusiness",
    ()=>initialBusiness,
    "initialCustomers",
    ()=>initialCustomers,
    "initialDeliveries",
    ()=>initialDeliveries,
    "initialEmployees",
    ()=>initialEmployees,
    "initialLocations",
    ()=>initialLocations,
    "initialOrders",
    ()=>initialOrders,
    "initialProducts",
    ()=>initialProducts,
    "initialStockMovements",
    ()=>initialStockMovements,
    "initialWebsiteConfig",
    ()=>initialWebsiteConfig
]);
const initialBusiness = {
    id: 'biz_01',
    name: 'Mon Entreprise Haïti',
    legalName: 'Mon Entreprise S.A.',
    slug: 'mon-entreprise',
    tagline: 'Entreprise certifiée sur le réseau ebiznis.ht',
    description: 'Solutions commerciales et services professionnels digitalisés sur la plateforme ebiznis.ht.',
    category: 'Technologie & Électronique',
    logo: '/images/rodjensky-pay-logo.png?v=2',
    coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
    email: 'contact@mon-entreprise.ht',
    phone: '+509 3800-0000',
    whatsapp: '+509 3800-0000',
    websiteUrl: 'https://mon-entreprise.ebiznis.ht',
    address: 'Pétion-Ville, Haïti',
    city: 'Pétion-Ville',
    commune: 'Pétion-Ville',
    department: 'Ouest',
    openingHours: {
        'Lun - Ven': '08:30 - 17:30',
        'Samedi': '09:00 - 14:00',
        'Dimanche': 'Fermé'
    },
    socialLinks: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com'
    },
    completionPercentage: 80,
    isVerified: true,
    communityScore: 0,
    plan: 'premium',
    moncashPhone: '+509 3800-0000',
    natcashPhone: '+509 3800-0000'
};
const initialLocations = [
    {
        id: 'loc_petionville',
        name: 'Boutique Principale — Pétion-Ville',
        type: 'store',
        address: '42, Rue Rebecca',
        commune: 'Pétion-Ville',
        phone: '+509 3844-9000',
        managerName: 'Jean-Marc Toussaint',
        isActive: true,
        stockCount: 420
    },
    {
        id: 'loc_delmas',
        name: 'Succursale Delmas 33',
        type: 'store',
        address: 'Boulevard de Delmas, Carrefour de l’Aéroport',
        commune: 'Delmas',
        phone: '+509 3711-2299',
        managerName: 'Fabienne Mentor',
        isActive: true,
        stockCount: 280
    },
    {
        id: 'loc_cap',
        name: 'Boutique Cap-Haïtien',
        type: 'store',
        address: 'Rue 18 Boulevard du Bord de Mer',
        commune: 'Cap-Haïtien',
        phone: '+509 3722-3344',
        managerName: 'Rodolphe Pierre',
        isActive: true,
        stockCount: 190
    },
    {
        id: 'loc_warehouse',
        name: 'Entrepôt Central Tabarre',
        type: 'warehouse',
        address: 'Tabarre 27, Zone Industrielle',
        commune: 'Tabarre',
        phone: '+509 3800-1122',
        managerName: 'Gérald Alcindor',
        isActive: true,
        stockCount: 1450
    }
];
const initialProducts = [
    {
        id: 'prod_01',
        name: 'Starlink Standard Kit V4 (Haïti)',
        slug: 'starlink-standard-kit-v4',
        sku: 'STRL-V4-HT',
        description: 'Kit satellite officiel Starlink pour connexion Internet ultra-rapide partout en Haïti.',
        category: 'Internet & Réseaux',
        brand: 'SpaceX / Starlink',
        price: 475,
        cost: 390,
        stock: 24,
        minStockAlert: 5,
        images: [
            'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 8,
            loc_delmas: 4,
            loc_cap: 2,
            loc_warehouse: 10
        },
        totalSold: 48,
        createdAt: '2026-08-01'
    },
    {
        id: 'prod_02',
        name: 'Apple iPhone 15 Pro Max 256GB',
        slug: 'apple-iphone-15-pro-max-256gb',
        sku: 'APL-IP15PM-256',
        description: 'Titane Naturel, Puce A17 Pro, Appareil photo 48 Mpx avec zoom optique 5x.',
        category: 'Smartphones & Tablettes',
        brand: 'Apple',
        price: 1149,
        cost: 980,
        stock: 12,
        minStockAlert: 3,
        images: [
            'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 5,
            loc_delmas: 3,
            loc_cap: 1,
            loc_warehouse: 3
        },
        totalSold: 32,
        createdAt: '2026-08-05'
    },
    {
        id: 'prod_03',
        name: 'Dell XPS 15 9530 (i7 / 32GB / 1TB SSD)',
        slug: 'dell-xps-15-9530',
        sku: 'DELL-XPS15-321',
        description: 'Ordinateur portable professionnel haute performance pour créateurs et ingénieurs.',
        category: 'Ordinateurs & Portables',
        brand: 'Dell',
        price: 1799,
        cost: 1520,
        stock: 7,
        minStockAlert: 2,
        images: [
            'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 2,
            loc_delmas: 2,
            loc_cap: 0,
            loc_warehouse: 3
        },
        totalSold: 14,
        createdAt: '2026-08-10'
    },
    {
        id: 'prod_04',
        name: 'Système Solaire Hybride EcoFlow Delta Pro 3.6kWh',
        slug: 'ecoflow-delta-pro-3600wh',
        sku: 'ECO-DLT-PRO-36',
        description: 'Centrale électrique de secours portable 3600W, idéale pour coupures EDH.',
        category: 'Énergie & Solaire',
        brand: 'EcoFlow',
        price: 2350,
        cost: 1990,
        stock: 4,
        minStockAlert: 2,
        images: [
            'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 1,
            loc_delmas: 1,
            loc_cap: 0,
            loc_warehouse: 2
        },
        totalSold: 19,
        createdAt: '2026-08-12'
    },
    {
        id: 'prod_05',
        name: 'Apple AirPods Pro 2ème Génération USB-C',
        slug: 'apple-airpods-pro-2-usbc',
        sku: 'APL-APP2-USBC',
        description: 'Réduction active du bruit 2x plus efficace, Audio spatial personnalisé.',
        category: 'Audio & Accessoires',
        brand: 'Apple',
        price: 229,
        cost: 185,
        stock: 35,
        minStockAlert: 10,
        images: [
            'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 12,
            loc_delmas: 8,
            loc_cap: 5,
            loc_warehouse: 10
        },
        totalSold: 65,
        createdAt: '2026-08-15'
    },
    {
        id: 'prod_06',
        name: 'Samsung Galaxy S24 Ultra 512GB',
        slug: 'samsung-galaxy-s24-ultra-512gb',
        sku: 'SAM-S24U-512',
        description: 'Cadre en Titane, Galaxy AI intégré, stylet S-Pen et zoom optique Quad Telephoto.',
        category: 'Smartphones & Tablettes',
        brand: 'Samsung',
        price: 1299,
        cost: 1090,
        stock: 9,
        minStockAlert: 2,
        images: [
            'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 3,
            loc_delmas: 2,
            loc_cap: 1,
            loc_warehouse: 3
        },
        totalSold: 21,
        createdAt: '2026-08-18'
    },
    {
        id: 'prod_07',
        name: 'Routeur Wi-Fi 6 Mesh TP-Link Deco X50 (Pack de 3)',
        slug: 'tplink-deco-x50-pack3',
        sku: 'TPL-DECO-X50-3',
        description: 'Couverture Wi-Fi intégrale jusqu’à 600 m², idéal pour grandes résidences et bureaux.',
        category: 'Internet & Réseaux',
        brand: 'TP-Link',
        price: 259,
        cost: 205,
        stock: 16,
        minStockAlert: 4,
        images: [
            'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 4,
            loc_delmas: 4,
            loc_cap: 2,
            loc_warehouse: 6
        },
        totalSold: 28,
        createdAt: '2026-08-20'
    },
    {
        id: 'prod_08',
        name: 'Génératrice Inverter Silencieuse Champion 4500W',
        slug: 'champion-inverter-4500w',
        sku: 'CHAMP-INV-4500',
        description: 'Technologie Inverter ultra-silencieuse, démarrage électrique et télécommande sans fil.',
        category: 'Énergie & Solaire',
        brand: 'Champion',
        price: 980,
        cost: 810,
        stock: 6,
        minStockAlert: 2,
        images: [
            'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=500&h=500&fit=crop'
        ],
        status: 'published',
        channels: [
            'website',
            'pos',
            'marketplace'
        ],
        locationStocks: {
            loc_petionville: 1,
            loc_delmas: 2,
            loc_cap: 1,
            loc_warehouse: 2
        },
        totalSold: 12,
        createdAt: '2026-08-22'
    }
];
const initialOrders = [];
const initialCustomers = [];
const initialStockMovements = [
    {
        id: 'mov_01',
        productId: 'prod_01',
        productName: 'Starlink Standard Kit V4 (Haïti)',
        type: 'web_sale',
        quantity: -1,
        previousStock: 25,
        newStock: 24,
        sourceLocation: 'Boutique Principale — Pétion-Ville',
        reference: 'RK-1024',
        performedBy: 'Système Web E-commerce',
        timestamp: '2026-08-27T14:32:00Z'
    },
    {
        id: 'mov_02',
        productId: 'prod_02',
        productName: 'Apple iPhone 15 Pro Max 256GB',
        type: 'pos_sale',
        quantity: -1,
        previousStock: 5,
        newStock: 4,
        sourceLocation: 'Boutique Principale — Pétion-Ville',
        reference: 'RK-1023',
        performedBy: 'Jean-Marc Toussaint (Caisse #1)',
        timestamp: '2026-08-27T12:15:00Z'
    },
    {
        id: 'mov_03',
        productId: 'prod_03',
        productName: 'Dell XPS 15 9530',
        type: 'transfer',
        quantity: 3,
        previousStock: 6,
        newStock: 9,
        sourceLocation: 'Entrepôt Drouillard',
        targetLocation: 'Succursale Delmas 33',
        reference: 'TRF-2026-084',
        performedBy: 'Samuel Étienne (Resp. Stock)',
        timestamp: '2026-08-26T10:00:00Z',
        reason: 'Réapprovisionnement demandé par Delmas'
    },
    {
        id: 'mov_04',
        productId: 'prod_05',
        productName: 'Apple AirPods Pro 2ème Génération',
        type: 'in',
        quantity: 20,
        previousStock: 15,
        newStock: 35,
        sourceLocation: 'Fournisseur Apple Distributeur Miami',
        targetLocation: 'Entrepôt Drouillard',
        reference: 'RECEP-9931',
        performedBy: 'Samuel Étienne',
        timestamp: '2026-08-25T15:30:00Z',
        reason: 'Réception cargaison fret aérien'
    }
];
const initialDeliveries = [
    {
        id: 'del_01',
        orderId: 'ord_1024',
        orderNumber: 'RK-1024',
        customerName: 'Widler Jean-Baptiste',
        customerPhone: '+509 3712-4488',
        address: '15, Rue Faubert, Morne Brun',
        commune: 'Pétion-Ville',
        driverId: 'drv_01',
        driverName: 'Marc-Arthur Joseph',
        driverPhone: '+509 3801-4477',
        status: 'ready',
        deliveryFee: 15,
        deliveryType: 'home',
        pickupLocation: 'Boutique Principale — Pétion-Ville',
        estimatedDeliveryTime: '35 mins',
        notes: 'Appeler avant d’arriver.',
        updatedAt: '2026-08-27T14:45:00Z'
    },
    {
        id: 'del_02',
        orderId: 'ord_1022',
        orderNumber: 'RK-1022',
        customerName: 'Cabinet Notarial Saint-Fort',
        customerPhone: '+509 3677-1122',
        address: 'Rue Louissaint, Delmas 75',
        commune: 'Delmas',
        driverId: 'drv_02',
        driverName: 'Fritznel Raymond',
        driverPhone: '+509 3411-9922',
        status: 'in_delivery',
        deliveryFee: 25,
        deliveryType: 'home',
        pickupLocation: 'Succursale Delmas 33',
        estimatedDeliveryTime: '15 mins',
        notes: 'Facture originale jointe au colis.',
        updatedAt: '2026-08-27T11:15:00Z'
    }
];
const initialEmployees = [
    {
        id: 'emp_01',
        name: 'Rodjensky Emmanuel Piton',
        email: 'r.piton@technozi.ht',
        phone: '+509 3844-9000',
        role: 'owner',
        status: 'active',
        lastActive: 'En ligne maintenant',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop'
    },
    {
        id: 'emp_02',
        name: 'Jean-Marc Toussaint',
        email: 'jm.toussaint@technozi.ht',
        phone: '+509 3722-1100',
        role: 'manager',
        assignedLocationId: 'loc_petionville',
        status: 'active',
        lastActive: 'Il y a 10 minutes',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
    },
    {
        id: 'emp_03',
        name: 'Fabienne Mentor',
        email: 'f.mentor@technozi.ht',
        phone: '+509 3711-2299',
        role: 'manager',
        assignedLocationId: 'loc_delmas',
        status: 'active',
        lastActive: 'Il y a 32 minutes',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop'
    },
    {
        id: 'emp_04',
        name: 'Samuel Étienne',
        email: 's.etienne@technozi.ht',
        phone: '+509 3899-4455',
        role: 'stock_manager',
        assignedLocationId: 'loc_warehouse',
        status: 'active',
        lastActive: 'Il y a 1 heure',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
    },
    {
        id: 'emp_05',
        name: 'Marc-Arthur Joseph',
        email: 'ma.joseph@technozi.ht',
        phone: '+509 3801-4477',
        role: 'delivery_manager',
        status: 'active',
        lastActive: 'En mission livraison',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&h=150&fit=crop'
    },
    {
        id: 'emp_06',
        name: 'Nathalie Joseph',
        email: 'n.joseph@technozi.ht',
        phone: '+509 3644-8822',
        role: 'cashier',
        assignedLocationId: 'loc_petionville',
        status: 'active',
        lastActive: 'En service Caisse #1',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop'
    }
];
const initialWebsiteConfig = {
    published: false,
    siteName: 'Mon Entreprise Haïti',
    subdomain: 'mon-entreprise',
    customDomain: 'mon-entreprise.ht',
    theme: {
        primaryColor: '#00209F',
        accentColor: '#D21034',
        fontFamily: 'Inter',
        backgroundColor: '#ffffff',
        darkMode: false,
        headerStyle: 'modern',
        buttonStyle: 'rounded'
    },
    header: {
        showLogo: true,
        showPhone: true,
        showCart: true,
        menuLinks: [
            {
                label: 'Accueil',
                url: '#hero'
            },
            {
                label: 'Catalogue',
                url: '#products'
            },
            {
                label: 'Services',
                url: '#services'
            },
            {
                label: 'À Propos',
                url: '#about'
            },
            {
                label: 'Contact',
                url: '#contact'
            }
        ]
    },
    sections: [
        {
            id: 'sec_hero',
            type: 'hero',
            title: 'Bienvenue sur notre Espace Commercial en Haïti',
            subtitle: 'Découvrez nos produits et services avec commande en direct, livraison rapide et paiements sécurisés par MonCash & NatCash.',
            buttonText: 'Explorer le catalogue',
            buttonLink: '#products',
            imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&fit=crop',
            isVisible: true,
            order: 1
        },
        {
            id: 'sec_featured',
            type: 'featured_products',
            title: 'Produits Vedettes & Nouveautés',
            subtitle: 'Les équipements et articles les plus demandés.',
            isVisible: true,
            order: 2
        },
        {
            id: 'sec_services',
            type: 'services',
            title: 'Nos Services & Expertises',
            subtitle: 'Un accompagnement de qualité pour tous vos besoins en Haïti.',
            isVisible: true,
            order: 3
        },
        {
            id: 'sec_stats',
            type: 'stats',
            title: 'Notre Entreprise en Chiffres',
            subtitle: 'La confiance de nos clients partout en Haïti.',
            isVisible: true,
            order: 4
        },
        {
            id: 'sec_testimonials',
            type: 'testimonials',
            title: 'Avis Clients Vérifiés',
            subtitle: 'Retours d’expérience de notre communauté.',
            isVisible: true,
            order: 5
        }
    ],
    footer: {
        aboutText: '',
        showSocials: true,
        copyrightText: '© 2026 Mon Entreprise S.A. Propulsé par ebiznis.ht Business OS.'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/discoveryData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HAITI_BUSINESS_CATEGORIES",
    ()=>HAITI_BUSINESS_CATEGORIES,
    "HAITI_DEPARTMENTS",
    ()=>HAITI_DEPARTMENTS,
    "businessProfileToDiscovery",
    ()=>businessProfileToDiscovery,
    "mockDiscoveryBusinesses",
    ()=>mockDiscoveryBusinesses,
    "parseNaturalLanguageQuery",
    ()=>parseNaturalLanguageQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/initialData.ts [app-client] (ecmascript)");
;
const HAITI_DEPARTMENTS = [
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
const HAITI_BUSINESS_CATEGORIES = [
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
function businessProfileToDiscovery(business) {
    let products = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [], website = arguments.length > 2 ? arguments[2] : void 0;
    const topProducts = (products || []).map((p)=>{
        let img = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&fit=crop';
        const rawImages = p.images;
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
            rating: 5.0
        };
    });
    let sectionsList = [];
    if (website === null || website === void 0 ? void 0 : website.sections) {
        if (Array.isArray(website.sections)) {
            sectionsList = website.sections;
        } else if (typeof website.sections === 'string') {
            try {
                const parsed = JSON.parse(website.sections);
                if (Array.isArray(parsed)) sectionsList = parsed;
            } catch (e) {}
        }
    }
    const servicesSection = sectionsList.find((s)=>s.type === 'services');
    const services = servicesSection ? [
        {
            id: "srv-1-".concat(business.id),
            name: servicesSection.title || 'Services & Prestations',
            description: servicesSection.subtitle || 'Services professionnels et accompagnement',
            priceStartingAt: 0
        }
    ] : [
        {
            id: "srv-default-".concat(business.id),
            name: 'Service Client & Vente Directe',
            description: 'Commandes, support et assistance personnalisée',
            priceStartingAt: 0
        }
    ];
    const subcats = Array.from(new Set(products.map((p)=>p.category).filter(Boolean)));
    const brands = Array.from(new Set(products.map((p)=>p.brand).filter(Boolean)));
    const isPublished = Boolean(website && website.published);
    var _business_isVerified;
    return {
        id: business.id || 'biz_01',
        name: business.name || 'Mon Entreprise',
        slug: business.slug || 'mon-entreprise',
        category: business.category || 'Technologie & Électronique',
        subcategories: subcats.length > 0 ? subcats : [
            'Commerce Général'
        ],
        brands: brands.length > 0 ? brands : [
            business.name
        ],
        tagline: business.tagline || 'Entreprise certifiée sur le réseau ebiznis.ht',
        description: business.description || 'Solutions commerciales et services professionnels digitalisés.',
        rating: 5.0,
        reviewsCount: 1,
        score: business.communityScore || 950,
        isVerified: (_business_isVerified = business.isVerified) !== null && _business_isVerified !== void 0 ? _business_isVerified : true,
        department: business.department || 'Ouest',
        commune: business.commune || business.city || 'Pétion-Ville',
        address: business.address || 'Pétion-Ville, Haïti',
        openingHours: typeof business.openingHours === 'string' ? business.openingHours : 'Lun - Sam: 08:30 - 17:30',
        phone: business.phone || '+509 3800-0000',
        whatsapp: business.whatsapp || '+509 3800-0000',
        website: isPublished ? business.websiteUrl || "https://".concat(business.slug || 'mon-entreprise', ".ebiznis.ht") : '',
        logo: business.logo || '',
        coverImage: business.coverImage || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
        latitude: 18.5122,
        longitude: -72.2852,
        productsCount: products.length,
        size: 'PME',
        tags: [
            business.category,
            business.commune,
            business.department
        ].filter(Boolean),
        topProducts,
        services
    };
}
const mockDiscoveryBusinesses = [
    businessProfileToDiscovery(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialBusiness"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialProducts"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialWebsiteConfig"])
];
function parseNaturalLanguageQuery(query) {
    const q = query.toLowerCase();
    const detectedKeywords = [];
    const intent = {
        intentType: 'all',
        detectedKeywords: []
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
    for (const dept of HAITI_DEPARTMENTS){
        if (q.includes(dept.toLowerCase())) {
            intent.department = dept;
            detectedKeywords.push("Dép. ".concat(dept));
            break;
        }
    }
    intent.detectedKeywords = detectedKeywords;
    return intent;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/BusinessContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BusinessProvider",
    ()=>BusinessProvider,
    "useBusiness",
    ()=>useBusiness
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/initialData.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
const permissionModuleByTab = {
    dashboard: 'Dashboard Exécutif',
    website: 'Site Web & Marketing',
    products: 'Catalogue & Produits',
    categories: 'Catalogue & Produits',
    ecommerce: 'Catalogue & Produits',
    orders: 'Factures & Finances',
    customers: 'Clients & CRM',
    inventory: 'Stocks & Entrepôt (ERP)',
    pos: 'Point de Vente (POS)',
    employees: 'Équipe & Comptes',
    deliveries: 'Livraisons & Logistique',
    marketplace: 'Catalogue & Produits',
    payments: 'Paramètres & MonCash',
    promotions: 'Site Web & Marketing',
    marketing: 'Site Web & Marketing',
    analytics: 'Factures & Finances',
    reports: 'Factures & Finances',
    reviews: 'Site Web & Marketing',
    'community-score': 'Dashboard Exécutif',
    'multi-store': 'Stocks & Entrepôt (ERP)',
    settings: 'Paramètres & MonCash',
    profile: 'Paramètres & MonCash'
};
const normalizeModuleName = (value)=>value.replace(/Ã©|Ã¨|Ãª|Ã‰/g, 'e').replace(/Ã§/g, 'c').replace(/Ã´/g, 'o').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const permissionKeyByRole = {
    owner: 'owner',
    admin: 'admin',
    manager: 'manager',
    cashier: 'cashier',
    stock_manager: 'stock',
    delivery_manager: 'delivery',
    accountant: 'accountant',
    marketing: 'marketing'
};
const BusinessContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const ACTIVE_BUSINESS_STORAGE_KEY = 'ebiznis-active-business-id';
const websiteConfigBackupKey = (businessId)=>"ebiznis-website-config:".concat(businessId);
function readWebsiteConfigBackup(businessId) {
    try {
        var _backup_config;
        const raw = window.localStorage.getItem(websiteConfigBackupKey(businessId));
        if (!raw) return null;
        const backup = JSON.parse(raw);
        if (!(backup === null || backup === void 0 ? void 0 : (_backup_config = backup.config) === null || _backup_config === void 0 ? void 0 : _backup_config.siteName) || !backup.config.theme || !Array.isArray(backup.config.sections)) return null;
        return {
            config: backup.config,
            savedAt: Number(backup.savedAt) || 0
        };
    } catch (e) {
        return null;
    }
}
function writeWebsiteConfigBackup(config, businessId) {
    try {
        window.localStorage.setItem(websiteConfigBackupKey(businessId), JSON.stringify({
            config,
            savedAt: Date.now()
        }));
    } catch (e) {}
}
const BusinessProvider = (param)=>{
    let { children } = param;
    _s();
    const [appMode, setAppMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('discovery');
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('website');
    const [currency, setCurrency] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('USD');
    const exchangeRate = 135.0; // 1 USD = 135.00 HTG
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('fr');
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [business, setBusiness] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialBusiness"]);
    const [rolePermissions, setRolePermissions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [locations, setLocations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialLocations"]);
    const [activeLocationId, setActiveLocationId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('loc_petionville');
    const [locationFilterId, setLocationFilterId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all');
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialProducts"]);
    const [stockMovements, setStockMovements] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialStockMovements"]);
    const [orders, setOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialOrders"]);
    const [customers, setCustomers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialCustomers"]);
    const [deliveries, setDeliveries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialDeliveries"]);
    const [employees, setEmployees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialEmployees"]);
    const [websiteConfig, setWebsiteConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialWebsiteConfig"]);
    const websiteConfigRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialWebsiteConfig"]);
    const websiteSaveTimer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pendingWebsiteSaveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const websiteConfigRevisionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const websiteSaveFailureNotifiedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const websiteUndoStackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const websiteRedoStackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const websiteUndoGroupTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activeBusinessIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialBusiness"].id);
    const businessSelectionRevisionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [posCart, setPosCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [posDiscount, setPosDiscount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [selectedDepartmentFilter, setSelectedDepartmentFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all');
    const [isSidebarOpen, setIsSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [isCommandPaletteOpen, setIsCommandPaletteOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isOnboarded, setIsOnboarded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [aiMessages, setAiMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 'msg_welcome',
            sender: 'assistant',
            content: "Bonjour ! Je suis **e-biznis AI**, votre copilote intelligent connecté à votre activité commerciale.\n      \nJ’analyse vos stocks, commandes et flux de trésorerie en direct. Que souhaitez-vous savoir aujourd'hui ?",
            timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            }),
            suggestedActions: [
                {
                    label: '📊 Quels sont mes produits les plus demandés ?',
                    actionType: 'navigate',
                    target: 'analytics'
                },
                {
                    label: '⚠️ Quels produits dois-je réapprovisionner ?',
                    actionType: 'navigate',
                    target: 'inventory'
                },
                {
                    label: '🎯 Proposer une promo MonCash de réactivation',
                    actionType: 'create_promo'
                }
            ]
        }
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BusinessProvider.useEffect": ()=>{
            const controller = new AbortController();
            fetch("/api/role-permissions?businessId=".concat(encodeURIComponent(business.id)), {
                signal: controller.signal
            }).then({
                "BusinessProvider.useEffect": (response)=>response.ok ? response.json() : null
            }["BusinessProvider.useEffect"]).then({
                "BusinessProvider.useEffect": (saved)=>setRolePermissions(Array.isArray(saved) ? saved : [])
            }["BusinessProvider.useEffect"]).catch({
                "BusinessProvider.useEffect": ()=>{}
            }["BusinessProvider.useEffect"]);
            return ({
                "BusinessProvider.useEffect": ()=>controller.abort()
            })["BusinessProvider.useEffect"];
        }
    }["BusinessProvider.useEffect"], [
        business.id
    ]);
    const canAccessTab = (tab)=>{
        var _currentUser_role;
        const role = currentUser === null || currentUser === void 0 ? void 0 : (_currentUser_role = currentUser.role) === null || _currentUser_role === void 0 ? void 0 : _currentUser_role.toLowerCase();
        if (!role || role === 'owner') return true;
        const roleKey = permissionKeyByRole[role];
        const moduleName = permissionModuleByTab[tab];
        if (!roleKey || !moduleName) return true;
        const permission = rolePermissions.find((row)=>normalizeModuleName(row.module) === normalizeModuleName(moduleName));
        if (!permission) return true;
        const access = permission[roleKey];
        if (typeof access === 'boolean') return access;
        return access !== 'Non' && access !== 'Aucun';
    };
    // Active Location helper
    const activeLocation = locations.find((l)=>l.id === activeLocationId) || locations[0];
    const addLocation = async (location)=>{
        const response = await fetch('/api/locations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...location,
                businessId: business.id
            })
        });
        const saved = await response.json();
        if (!response.ok) {
            addNotification('error', 'Succursale non ajoutée', saved.error || 'Une erreur est survenue.');
            return false;
        }
        setLocations((prev)=>[
                ...prev,
                saved
            ]);
        addNotification('success', 'Succursale ajoutée', "".concat(saved.name, " a été ajoutée."));
        return true;
    };
    const deleteLocation = async (id)=>{
        const response = await fetch("/api/locations/".concat(id, "?businessId=").concat(encodeURIComponent(business.id)), {
            method: 'DELETE'
        });
        if (!response.ok) {
            addNotification('error', 'Suppression impossible', 'Cette succursale n’a pas pu être supprimée.');
            return false;
        }
        setLocations((prev)=>{
            const next = prev.filter((location)=>location.id !== id);
            if (activeLocationId === id && next[0]) setActiveLocationId(next[0].id);
            if (locationFilterId === id) setLocationFilterId('all');
            return next;
        });
        addNotification('success', 'Succursale supprimée', 'La succursale a été supprimée.');
        return true;
    };
    // Helper formatting
    const formatMoney = (amountInUSD)=>{
        if (currency === 'HTG') {
            const htg = Math.round(amountInUSD * exchangeRate);
            return "".concat(htg.toLocaleString('fr-HT'), " HTG");
        }
        return "$".concat(amountInUSD.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }));
    };
    // Notification helper
    const addNotification = (type, title, message)=>{
        const id = 'notif_' + Math.random().toString(36).substr(2, 9);
        setNotifications((prev)=>[
                ...prev,
                {
                    id,
                    type,
                    title,
                    message
                }
            ]);
        setTimeout(()=>{
            removeNotification(id);
        }, 5000);
    };
    const removeNotification = (id)=>{
        setNotifications((prev)=>prev.filter((n)=>n.id !== id));
    };
    const createDefaultWebsiteConfig = (targetBusiness)=>({
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialWebsiteConfig"],
            published: false,
            siteName: targetBusiness.name,
            subdomain: targetBusiness.slug || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialWebsiteConfig"].subdomain,
            header: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initialWebsiteConfig"].header,
                logo: targetBusiness.logo || undefined
            }
        });
    // Tenant-scoped data hydration from Supabase APIs
    const hydrateBusinessWorkspace = async function(targetBusiness) {
        let selectionRevision = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : businessSelectionRevisionRef.current;
        const bizId = targetBusiness.id;
        const enc = encodeURIComponent(bizId);
        const websiteRevisionAtStart = websiteConfigRevisionRef.current;
        try {
            const [locRes, prodRes, ordRes, custRes, empRes, delRes, movRes, webRes] = await Promise.all([
                fetch("/api/locations?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/products?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/orders?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/customers?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/employees?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/deliveries?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/stock-movements?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : []),
                fetch("/api/website-config?businessId=".concat(enc)).then((r)=>r.ok ? r.json() : null)
            ]);
            if (selectionRevision !== businessSelectionRevisionRef.current || activeBusinessIdRef.current !== bizId) {
                return;
            }
            const fallbackLocation = {
                id: "loc_".concat(bizId),
                name: "Boutique Principale — ".concat(targetBusiness.commune || 'Pétion-Ville'),
                type: 'store',
                address: targetBusiness.address || "".concat(targetBusiness.commune || 'Pétion-Ville', ", Haïti"),
                commune: targetBusiness.commune || 'Pétion-Ville',
                phone: targetBusiness.phone || '+509 3800-0000',
                managerName: targetBusiness.name,
                isActive: true,
                stockCount: 0
            };
            const nextLocations = Array.isArray(locRes) && locRes.length > 0 ? locRes : [
                fallbackLocation
            ];
            setLocations(nextLocations);
            setActiveLocationId(nextLocations[0].id);
            setProducts(Array.isArray(prodRes) ? prodRes : []);
            setOrders(Array.isArray(ordRes) ? ordRes : []);
            setCustomers(Array.isArray(custRes) ? custRes : []);
            setEmployees(Array.isArray(empRes) && empRes.length > 0 ? empRes : [
                {
                    id: "emp_".concat(bizId),
                    name: targetBusiness.name,
                    email: targetBusiness.email,
                    phone: targetBusiness.phone,
                    role: 'owner',
                    assignedLocationId: nextLocations[0].id,
                    status: 'active',
                    lastActive: 'En ligne maintenant',
                    avatar: targetBusiness.logo || undefined
                }
            ]);
            setDeliveries(Array.isArray(delRes) ? delRes : []);
            setStockMovements(Array.isArray(movRes) ? movRes : []);
            if (websiteConfigRevisionRef.current === websiteRevisionAtStart) {
                const serverConfig = (webRes === null || webRes === void 0 ? void 0 : webRes.siteName) ? webRes : null;
                const localBackup = readWebsiteConfigBackup(bizId);
                const serverSavedAt = (serverConfig === null || serverConfig === void 0 ? void 0 : serverConfig.updatedAt) ? new Date(serverConfig.updatedAt).getTime() : 0;
                const restoreLocalBackup = Boolean(localBackup && (!serverConfig || localBackup.savedAt > serverSavedAt));
                const loadedWebsiteConfig = restoreLocalBackup ? localBackup.config : serverConfig || createDefaultWebsiteConfig(targetBusiness);
                websiteConfigRef.current = loadedWebsiteConfig;
                setWebsiteConfig(loadedWebsiteConfig);
                if (restoreLocalBackup) scheduleWebsiteConfigSave(loadedWebsiteConfig, bizId);
                else if (serverConfig && localBackup) window.localStorage.removeItem(websiteConfigBackupKey(bizId));
            }
            setAiMessages([
                {
                    id: 'msg_welcome_' + bizId,
                    sender: 'assistant',
                    content: "Bonjour **".concat(targetBusiness.name, "** ! Je suis **e-biznis AI**, votre copilote intelligent connecté à votre espace.\n\nJ’analyse vos stocks, commandes et performances en direct. Que souhaitez-vous savoir aujourd'hui ?"),
                    timestamp: new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                    }),
                    suggestedActions: [
                        {
                            label: '📊 Quels sont mes produits les plus demandés ?',
                            actionType: 'navigate',
                            target: 'analytics'
                        },
                        {
                            label: '⚠️ Quels produits dois-je réapprovisionner ?',
                            actionType: 'navigate',
                            target: 'inventory'
                        },
                        {
                            label: '🎯 Proposer une promo MonCash de réactivation',
                            actionType: 'create_promo'
                        }
                    ]
                }
            ]);
        } catch (e) {
            console.error('Failed to hydrate tenant workspace from Supabase:', e);
        }
    };
    // Initial data hydration from Supabase API
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BusinessProvider.useEffect": ()=>{
            async function loadData() {
                const selectionRevision = businessSelectionRevisionRef.current;
                try {
                    let savedBusinessId = null;
                    try {
                        savedBusinessId = window.localStorage.getItem(ACTIVE_BUSINESS_STORAGE_KEY);
                    } catch (e) {}
                    const businessUrl = savedBusinessId ? "/api/business?businessId=".concat(encodeURIComponent(savedBusinessId)) : '/api/business';
                    let bizRes = await fetch(businessUrl).then({
                        "BusinessProvider.useEffect.loadData": (r)=>r.ok ? r.json() : null
                    }["BusinessProvider.useEffect.loadData"]);
                    if (!(bizRes === null || bizRes === void 0 ? void 0 : bizRes.id) && savedBusinessId) {
                        bizRes = await fetch('/api/business').then({
                            "BusinessProvider.useEffect.loadData": (r)=>r.ok ? r.json() : null
                        }["BusinessProvider.useEffect.loadData"]);
                    }
                    if (selectionRevision !== businessSelectionRevisionRef.current) return;
                    if (bizRes && bizRes.id) {
                        activeBusinessIdRef.current = bizRes.id;
                        try {
                            window.localStorage.setItem(ACTIVE_BUSINESS_STORAGE_KEY, bizRes.id);
                        } catch (e) {}
                        setBusiness(bizRes);
                        const defaultConfig = createDefaultWebsiteConfig(bizRes);
                        websiteConfigRef.current = defaultConfig;
                        setWebsiteConfig(defaultConfig);
                        await hydrateBusinessWorkspace(bizRes, selectionRevision);
                    }
                } catch (e) {
                    console.error('Failed to hydrate initial business from Supabase:', e);
                }
            }
            loadData();
        }
    }["BusinessProvider.useEffect"], []);
    const flushPendingWebsiteSave = function() {
        let keepalive = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
        const pendingSave = pendingWebsiteSaveRef.current;
        if (!pendingSave) return;
        if (websiteSaveTimer.current) clearTimeout(websiteSaveTimer.current);
        pendingWebsiteSaveRef.current = null;
        void fetch('/api/website-config', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...pendingSave.config,
                businessId: pendingSave.businessId
            }),
            keepalive
        }).catch((error)=>console.error('Failed to flush pending website changes:', error));
    };
    const updateBusiness = (updates)=>{
        setBusiness((prev)=>{
            const next = {
                ...prev,
                ...updates
            };
            fetch('/api/business', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(next),
                keepalive: true
            }).catch((err)=>console.error('Error saving business to DB:', err));
            return next;
        });
        addNotification('success', 'Profil Mis à Jour', 'Les informations de l’entreprise ont été enregistrées.');
    };
    const switchBusiness = (targetBusiness)=>{
        flushPendingWebsiteSave(true);
        websiteUndoStackRef.current = [];
        websiteRedoStackRef.current = [];
        if (websiteUndoGroupTimerRef.current) clearTimeout(websiteUndoGroupTimerRef.current);
        websiteUndoGroupTimerRef.current = null;
        const selectionRevision = ++businessSelectionRevisionRef.current;
        activeBusinessIdRef.current = targetBusiness.id;
        websiteConfigRevisionRef.current += 1;
        try {
            window.localStorage.setItem(ACTIVE_BUSINESS_STORAGE_KEY, targetBusiness.id);
        } catch (e) {}
        setBusiness(targetBusiness);
        setLocationFilterId('all');
        const defaultConfig = createDefaultWebsiteConfig(targetBusiness);
        websiteConfigRef.current = defaultConfig;
        setWebsiteConfig(defaultConfig);
        setPosCart([]);
        setPosDiscount(0);
        setActiveTab('website');
        hydrateBusinessWorkspace(targetBusiness, selectionRevision);
        addNotification('info', 'Entreprise Sélectionnée', "Vous gérez maintenant ".concat(targetBusiness.name, "."));
    };
    const addProduct = (p)=>{
        const newId = 'prod_' + Math.random().toString(36).substr(2, 8);
        const newProduct = {
            ...p,
            locationStocks: Object.keys(p.locationStocks || {}).length > 0 ? p.locationStocks : {
                [activeLocationId]: p.stock
            },
            id: newId,
            createdAt: new Date().toISOString().split('T')[0],
            totalSold: 0
        };
        setProducts((prev)=>[
                newProduct,
                ...prev
            ]);
        // Persist to Supabase scoped to active business
        fetch('/api/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...newProduct,
                businessId: business.id
            })
        }).catch((err)=>console.error('Error saving product to DB:', err));
        // Record stock movement
        const newMovement = {
            id: 'mov_' + Math.random().toString(36).substr(2, 8),
            productId: newId,
            productName: newProduct.name,
            type: 'in',
            quantity: newProduct.stock,
            previousStock: 0,
            newStock: newProduct.stock,
            sourceLocation: (activeLocation === null || activeLocation === void 0 ? void 0 : activeLocation.name) || 'Boutique Principale',
            reference: newProduct.sku,
            performedBy: (currentUser === null || currentUser === void 0 ? void 0 : currentUser.name) || business.name,
            timestamp: new Date().toISOString(),
            reason: 'Création initiale du produit'
        };
        setStockMovements((prev)=>[
                newMovement,
                ...prev
            ]);
        fetch('/api/stock-movements', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...newMovement,
                businessId: business.id
            })
        }).catch(()=>{});
        addNotification('success', 'Produit créé', 'Le produit "'.concat(newProduct.name, '" est maintenant en ligne.'));
        return newProduct;
    };
    const updateProduct = (id, updates)=>{
        setProducts((prev)=>prev.map((p)=>p.id === id ? {
                    ...p,
                    ...updates
                } : p));
        fetch("/api/products/".concat(id), {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updates)
        }).catch((err)=>console.error('Error updating product in DB:', err));
        addNotification('info', 'Produit modifié', 'Les modifications ont été synchronisées.');
    };
    const deleteProduct = (id)=>{
        setProducts((prev)=>prev.filter((p)=>p.id !== id));
        fetch("/api/products/".concat(id), {
            method: 'DELETE'
        }).catch((err)=>console.error('Error deleting product in DB:', err));
        addNotification('warning', 'Produit supprimé', 'Le produit a été retiré du catalogue.');
    };
    const adjustStock = (productId, locationId, delta, reason)=>{
        const product = products.find((p)=>p.id === productId);
        if (!product) return;
        const loc = locations.find((l)=>l.id === locationId);
        const locName = loc ? loc.name : 'Emplacement';
        const oldLocStock = product.locationStocks[locationId] || 0;
        const newLocStock = Math.max(0, oldLocStock + delta);
        const oldTotal = product.stock;
        const newTotal = Math.max(0, oldTotal + delta);
        const updatedLocationStocks = {
            ...product.locationStocks,
            [locationId]: newLocStock
        };
        setProducts((prev)=>prev.map((p)=>{
                if (p.id !== productId) return p;
                return {
                    ...p,
                    stock: newTotal,
                    locationStocks: updatedLocationStocks
                };
            }));
        fetch("/api/products/".concat(productId), {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                stock: newTotal,
                locationStocks: updatedLocationStocks
            })
        }).catch(()=>{});
        const movement = {
            id: 'mov_' + Math.random().toString(36).substr(2, 8),
            productId,
            productName: product.name,
            type: 'adjustment',
            quantity: delta,
            previousStock: oldTotal,
            newStock: newTotal,
            sourceLocation: locName,
            reference: "ADJ-".concat(new Date().getFullYear()),
            performedBy: (currentUser === null || currentUser === void 0 ? void 0 : currentUser.name) || business.name,
            timestamp: new Date().toISOString(),
            reason
        };
        setStockMovements((prev)=>[
                movement,
                ...prev
            ]);
        fetch('/api/stock-movements', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...movement,
                businessId: business.id
            })
        }).catch(()=>{});
        addNotification('success', 'Stock ajusté', "Nouveau stock pour ".concat(product.name, ": ").concat(newTotal, " unités."));
    };
    const transferStock = (productId, fromLocationId, toLocationId, qty)=>{
        const product = products.find((p)=>p.id === productId);
        if (!product) return;
        const fromLoc = locations.find((l)=>l.id === fromLocationId);
        const toLoc = locations.find((l)=>l.id === toLocationId);
        const fromStock = product.locationStocks[fromLocationId] || 0;
        const toStock = product.locationStocks[toLocationId] || 0;
        if (fromStock < qty) {
            addNotification('error', 'Transfert impossible', "Stock insuffisant à l'emplacement source (".concat(fromStock, " disponible)."));
            return;
        }
        const updatedLocationStocks = {
            ...product.locationStocks,
            [fromLocationId]: fromStock - qty,
            [toLocationId]: toStock + qty
        };
        setProducts((prev)=>prev.map((p)=>{
                if (p.id !== productId) return p;
                return {
                    ...p,
                    locationStocks: updatedLocationStocks
                };
            }));
        fetch("/api/products/".concat(productId), {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                locationStocks: updatedLocationStocks
            })
        }).catch(()=>{});
        const movement = {
            id: 'mov_' + Math.random().toString(36).substr(2, 8),
            productId,
            productName: product.name,
            type: 'transfer',
            quantity: qty,
            previousStock: product.stock,
            newStock: product.stock,
            sourceLocation: (fromLoc === null || fromLoc === void 0 ? void 0 : fromLoc.name) || fromLocationId,
            targetLocation: (toLoc === null || toLoc === void 0 ? void 0 : toLoc.name) || toLocationId,
            reference: "TRF-".concat(Math.floor(1000 + Math.random() * 9000)),
            performedBy: (currentUser === null || currentUser === void 0 ? void 0 : currentUser.name) || business.name,
            timestamp: new Date().toISOString(),
            reason: "Transfert inter-succursales (".concat(qty, " unités)")
        };
        setStockMovements((prev)=>[
                movement,
                ...prev
            ]);
        fetch('/api/stock-movements', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...movement,
                businessId: business.id
            })
        }).catch(()=>{});
        addNotification('success', 'Transfert complété', "".concat(qty, "x ").concat(product.name, " transférés vers ").concat(toLoc === null || toLoc === void 0 ? void 0 : toLoc.name, "."));
    };
    // Orders
    const createOrder = (orderData)=>{
        var _orderData_paymentMethod;
        const orderNumber = "RK-".concat(Math.floor(1025 + Math.random() * 500));
        const newOrder = {
            id: 'ord_' + Math.random().toString(36).substr(2, 8),
            orderNumber,
            customerName: orderData.customerName || 'Client Comptoir',
            customerPhone: orderData.customerPhone || '+509 3000-0000',
            customerEmail: orderData.customerEmail,
            source: orderData.source || 'pos',
            status: orderData.status || 'confirmed',
            paymentStatus: orderData.paymentStatus || 'paid',
            paymentMethod: orderData.paymentMethod || 'cash',
            items: orderData.items || [],
            subtotal: orderData.subtotal || 0,
            tax: orderData.tax || 0,
            deliveryFee: orderData.deliveryFee || 0,
            discount: orderData.discount || 0,
            total: orderData.total || 0,
            deliveryType: orderData.deliveryType || 'pickup',
            deliveryAddress: orderData.deliveryAddress,
            deliveryCommune: orderData.deliveryCommune,
            createdAt: new Date().toISOString(),
            locationId: orderData.locationId || activeLocationId,
            notes: orderData.notes,
            timeline: [
                {
                    step: 'Commande initialisée',
                    timestamp: new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                    }),
                    completed: true
                },
                {
                    step: "Paiement ".concat((_orderData_paymentMethod = orderData.paymentMethod) === null || _orderData_paymentMethod === void 0 ? void 0 : _orderData_paymentMethod.toUpperCase(), " validé"),
                    timestamp: new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                    }),
                    completed: true
                },
                {
                    step: 'Validation et emballage',
                    timestamp: 'En cours',
                    completed: false
                },
                {
                    step: 'Livraison / Retrait',
                    timestamp: 'En attente',
                    completed: false
                }
            ]
        };
        setOrders((prev)=>[
                newOrder,
                ...prev
            ]);
        // Persist order to Supabase API
        fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...newOrder,
                businessId: business.id,
                pickupLocation: (activeLocation === null || activeLocation === void 0 ? void 0 : activeLocation.name) || business.name
            })
        }).catch((err)=>console.error('Error saving order to DB:', err));
        // Decrement inventory for items sold
        newOrder.items.forEach((item)=>{
            const prod = products.find((p)=>p.id === item.productId);
            if (prod) {
                const nextLocationStocks = {
                    ...prod.locationStocks
                };
                if (newOrder.source === 'pos' && locationFilterId === 'all') {
                    let remaining = item.quantity;
                    const stockLocations = [
                        newOrder.locationId,
                        ...Object.keys(nextLocationStocks).filter((locationId)=>locationId !== newOrder.locationId)
                    ];
                    for (const locationId of stockLocations){
                        if (remaining <= 0) break;
                        const available = nextLocationStocks[locationId] || 0;
                        const deducted = Math.min(available, remaining);
                        nextLocationStocks[locationId] = available - deducted;
                        remaining -= deducted;
                    }
                } else {
                    const curLocStock = nextLocationStocks[newOrder.locationId] || 0;
                    nextLocationStocks[newOrder.locationId] = Math.max(0, curLocStock - item.quantity);
                }
                const newTotal = Math.max(0, prod.stock - item.quantity);
                setProducts((prev)=>prev.map((p)=>p.id === item.productId ? {
                            ...p,
                            stock: newTotal,
                            totalSold: p.totalSold + item.quantity,
                            locationStocks: nextLocationStocks
                        } : p));
                // Movement record
                const mov = {
                    id: 'mov_' + Math.random().toString(36).substr(2, 8),
                    productId: item.productId,
                    productName: item.productName,
                    type: newOrder.source === 'pos' ? 'pos_sale' : 'web_sale',
                    quantity: -item.quantity,
                    previousStock: prod.stock,
                    newStock: newTotal,
                    sourceLocation: newOrder.source === 'pos' && locationFilterId === 'all' ? 'Toutes les succursales' : activeLocation.name,
                    reference: newOrder.orderNumber,
                    performedBy: 'Vente ' + newOrder.source.toUpperCase(),
                    timestamp: new Date().toISOString()
                };
                setStockMovements((prev)=>[
                        mov,
                        ...prev
                    ]);
            }
        });
        // If order needs delivery, create mission
        if (newOrder.deliveryType === 'home') {
            const newDel = {
                id: 'del_' + Math.random().toString(36).substr(2, 8),
                orderId: newOrder.id,
                orderNumber: newOrder.orderNumber,
                customerName: newOrder.customerName,
                customerPhone: newOrder.customerPhone,
                address: newOrder.deliveryAddress || 'Adresse client',
                commune: newOrder.deliveryCommune || 'Pétion-Ville',
                status: 'preparing',
                deliveryFee: newOrder.deliveryFee,
                deliveryType: 'home',
                pickupLocation: activeLocation.name,
                estimatedDeliveryTime: '45 mins',
                updatedAt: new Date().toISOString()
            };
            setDeliveries((prev)=>[
                    newDel,
                    ...prev
                ]);
        }
        // Update or create customer
        const existingCust = customers.find((c)=>c.phone === newOrder.customerPhone || c.email && c.email === newOrder.customerEmail);
        if (existingCust) {
            setCustomers((prev)=>prev.map((c)=>c.id === existingCust.id ? {
                        ...c,
                        totalSpent: c.totalSpent + newOrder.total,
                        ordersCount: c.ordersCount + 1,
                        lastPurchaseDate: new Date().toISOString().split('T')[0],
                        segment: c.totalSpent + newOrder.total > 3000 ? 'vip' : 'frequent'
                    } : c));
        } else if (newOrder.customerName && newOrder.customerName !== 'Client Comptoir') {
            const newCust = {
                id: 'cust_' + Math.random().toString(36).substr(2, 8),
                name: newOrder.customerName,
                phone: newOrder.customerPhone,
                email: newOrder.customerEmail || '',
                address: newOrder.deliveryAddress || 'Port-au-Prince',
                commune: newOrder.deliveryCommune || 'Pétion-Ville',
                totalSpent: newOrder.total,
                ordersCount: 1,
                lastPurchaseDate: new Date().toISOString().split('T')[0],
                segment: 'new',
                createdAt: new Date().toISOString().split('T')[0]
            };
            setCustomers((prev)=>[
                    newCust,
                    ...prev
                ]);
        }
        addNotification('success', 'Commande créée', "Commande #".concat(newOrder.orderNumber, " enregistrée (").concat(formatMoney(newOrder.total), ")."));
        return newOrder;
    };
    const updateOrderStatus = (orderId, newStatus)=>{
        setOrders((prev)=>prev.map((o)=>{
                if (o.id !== orderId) return o;
                const updatedTimeline = [
                    ...o.timeline,
                    {
                        step: "Statut passé à: ".concat(newStatus.toUpperCase()),
                        timestamp: new Date().toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                        }),
                        completed: true
                    }
                ];
                fetch("/api/orders/".concat(orderId), {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        status: newStatus,
                        timeline: updatedTimeline
                    })
                }).catch((err)=>console.error('Error updating order in DB:', err));
                return {
                    ...o,
                    status: newStatus,
                    timeline: updatedTimeline
                };
            }));
        addNotification('info', 'Statut de commande mis à jour', "La commande est maintenant ".concat(newStatus, "."));
    };
    // POS
    const addToPosCart = (product)=>{
        var _product_locationStocks;
        var _product_locationStocks_activeLocationId;
        const stockInScope = locationFilterId === 'all' ? Object.keys(product.locationStocks || {}).length > 0 ? Object.values(product.locationStocks || {}).reduce((sum, stock)=>sum + stock, 0) : product.stock : (_product_locationStocks_activeLocationId = (_product_locationStocks = product.locationStocks) === null || _product_locationStocks === void 0 ? void 0 : _product_locationStocks[activeLocationId]) !== null && _product_locationStocks_activeLocationId !== void 0 ? _product_locationStocks_activeLocationId : 0;
        if (stockInScope <= 0) {
            addNotification('warning', 'Stock épuisé', "Aucun exemplaire de ".concat(product.name, " disponible à ").concat(activeLocation.name, "."));
            return;
        }
        setPosCart((prev)=>{
            const existing = prev.find((item)=>item.productId === product.id);
            if (existing) {
                if (existing.quantity >= stockInScope) {
                    addNotification('warning', 'Limite de stock atteinte', "Seulement ".concat(stockInScope, " unités en stock dans cette vue."));
                    return prev;
                }
                return prev.map((item)=>item.productId === product.id ? {
                        ...item,
                        quantity: item.quantity + 1
                    } : item);
            }
            return [
                ...prev,
                {
                    productId: product.id,
                    productName: product.name,
                    sku: product.sku,
                    price: product.salePrice || product.price,
                    quantity: 1,
                    image: product.images[0],
                    maxStock: stockInScope
                }
            ];
        });
    };
    const removeFromPosCart = (productId)=>{
        setPosCart((prev)=>prev.filter((i)=>i.productId !== productId));
    };
    const updatePosCartQuantity = (productId, quantity)=>{
        if (quantity <= 0) {
            removeFromPosCart(productId);
            return;
        }
        setPosCart((prev)=>prev.map((i)=>{
                if (i.productId === productId) {
                    const clamped = Math.min(quantity, i.maxStock);
                    return {
                        ...i,
                        quantity: clamped
                    };
                }
                return i;
            }));
    };
    const clearPosCart = ()=>{
        setPosCart([]);
        setPosDiscount(0);
    };
    const processPosCheckout = async function(method) {
        let customerName = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'Client Caisse', customerPhone = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : '+509 3000-0000';
        const subtotal = posCart.reduce((sum, i)=>sum + i.price * i.quantity, 0);
        const total = Math.max(0, subtotal - posDiscount);
        const newOrder = createOrder({
            customerName,
            customerPhone,
            source: 'pos',
            status: 'delivered',
            paymentStatus: 'paid',
            paymentMethod: method,
            items: posCart.map((param)=>{
                let { maxStock, ...rest } = param;
                return rest;
            }),
            subtotal,
            discount: posDiscount,
            total,
            deliveryType: 'pickup',
            locationId: activeLocationId
        });
        clearPosCart();
        return newOrder;
    };
    // CRM
    const addCustomer = (c)=>{
        const newCust = {
            ...c,
            id: 'cust_' + Math.random().toString(36).substr(2, 8),
            totalSpent: 0,
            ordersCount: 0,
            lastPurchaseDate: 'Aucun achat',
            createdAt: new Date().toISOString().split('T')[0]
        };
        setCustomers((prev)=>[
                newCust,
                ...prev
            ]);
        fetch('/api/customers', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ...newCust,
                businessId: business.id
            })
        }).catch((err)=>console.error('Error saving customer to DB:', err));
        addNotification('success', 'Client ajouté', "La fiche de ".concat(c.name, " est enregistrée."));
    };
    const updateCustomer = (id, updates)=>{
        setCustomers((prev)=>prev.map((c)=>c.id === id ? {
                    ...c,
                    ...updates
                } : c));
        fetch("/api/customers/".concat(id), {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updates)
        }).catch((err)=>console.error('Error updating customer in DB:', err));
        addNotification('info', 'Fiche client mise à jour', 'Informations sauvegardées.');
    };
    const sendCustomerPromo = (customerId, promoTitle, channel)=>{
        const cust = customers.find((c)=>c.id === customerId);
        if (!cust) return;
        addNotification('success', "Promotion envoyée (".concat(channel.toUpperCase(), ")"), 'Offre "'.concat(promoTitle, '" transmise à ').concat(cust.name, " (").concat(cust.phone, ")."));
    };
    // Deliveries
    const assignDeliveryDriver = (deliveryId, driverId)=>{
        const emp = employees.find((e)=>e.id === driverId);
        const driverName = (emp === null || emp === void 0 ? void 0 : emp.name) || 'Coursier Assigné';
        const driverPhone = (emp === null || emp === void 0 ? void 0 : emp.phone) || '+509 3800-0000';
        setDeliveries((prev)=>prev.map((d)=>d.id === deliveryId ? {
                    ...d,
                    driverId,
                    driverName,
                    driverPhone,
                    status: 'assigned',
                    updatedAt: new Date().toISOString()
                } : d));
        fetch('/api/deliveries', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: deliveryId,
                driverId,
                driverName,
                driverPhone,
                status: 'assigned'
            })
        }).catch(()=>{});
        addNotification('success', 'Livreur assigné', "Mission attribuée à ".concat(emp === null || emp === void 0 ? void 0 : emp.name, "."));
    };
    const updateDeliveryStatus = (deliveryId, status)=>{
        setDeliveries((prev)=>prev.map((d)=>d.id === deliveryId ? {
                    ...d,
                    status,
                    updatedAt: new Date().toISOString()
                } : d));
        fetch('/api/deliveries', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: deliveryId,
                status
            })
        }).catch(()=>{});
        addNotification('info', 'Livraison mise à jour', "Nouveau statut : ".concat(status));
    };
    // Employees
    const addEmployee = async (emp, password)=>{
        const newEmp = {
            ...emp,
            id: 'emp_' + Math.random().toString(36).substr(2, 8),
            lastActive: 'Jamais connecté'
        };
        try {
            const response = await fetch('/api/employees', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...newEmp,
                    password,
                    businessId: business.id
                })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'La création du compte a échoué.');
            setEmployees((prev)=>[
                    ...prev,
                    result
                ]);
            addNotification('success', 'Compte créé', "Le compte de ".concat(emp.name, " peut maintenant se connecter avec ").concat(emp.email, "."));
            return true;
        } catch (error) {
            addNotification('error', 'Création impossible', error instanceof Error ? error.message : 'Une erreur est survenue.');
            return false;
        }
    };
    const updateEmployeeRole = (id, role)=>{
        setEmployees((prev)=>prev.map((e)=>e.id === id ? {
                    ...e,
                    role
                } : e));
        fetch('/api/employees', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id,
                role
            })
        }).catch(()=>{});
        addNotification('info', 'Rôle mis à jour', 'Les permissions de l’employé ont été modifiées.');
    };
    const updateEmployee = async (employee, password)=>{
        try {
            const response = await fetch('/api/employees', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...employee,
                    password,
                    businessId: business.id
                })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'La modification du compte a échoué.');
            setEmployees((prev)=>prev.map((item)=>item.id === employee.id ? result : item));
            addNotification('success', 'Compte modifié', "Les informations de ".concat(employee.name, " ont été mises à jour."));
            return true;
        } catch (error) {
            addNotification('error', 'Modification impossible', error instanceof Error ? error.message : 'Une erreur est survenue.');
            return false;
        }
    };
    const deleteEmployee = async (id)=>{
        try {
            const response = await fetch('/api/employees', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id,
                    businessId: business.id
                })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'La suppression du compte a échoué.');
            setEmployees((prev)=>prev.filter((employee)=>employee.id !== id));
            addNotification('success', 'Compte supprimé', 'Le collaborateur et son compte de connexion ont été supprimés.');
            return true;
        } catch (error) {
            addNotification('error', 'Suppression impossible', error instanceof Error ? error.message : 'Une erreur est survenue.');
            return false;
        }
    };
    const toggleEmployeeStatus = (id)=>{
        setEmployees((prev)=>prev.map((e)=>{
                if (e.id !== id) return e;
                const nextStatus = e.status === 'active' ? 'inactive' : 'active';
                fetch('/api/employees', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        id,
                        status: nextStatus
                    })
                }).catch(()=>{});
                return {
                    ...e,
                    status: nextStatus
                };
            }));
    };
    // Website Config
    const scheduleWebsiteConfigSave = (next, businessId)=>{
        writeWebsiteConfigBackup(next, businessId);
        pendingWebsiteSaveRef.current = {
            config: next,
            businessId
        };
        if (websiteSaveTimer.current) clearTimeout(websiteSaveTimer.current);
        websiteSaveTimer.current = setTimeout(async ()=>{
            const pendingSave = pendingWebsiteSaveRef.current;
            if (!pendingSave) return;
            pendingWebsiteSaveRef.current = null;
            try {
                const response = await fetch('/api/website-config', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        ...pendingSave.config,
                        businessId: pendingSave.businessId
                    })
                });
                if (!response.ok) {
                    const result = await response.json().catch(()=>({}));
                    if (!websiteSaveFailureNotifiedRef.current) {
                        websiteSaveFailureNotifiedRef.current = true;
                        addNotification('error', 'Enregistrement impossible', result.detail || result.error || 'Réessayez dans quelques instants.');
                    }
                } else {
                    websiteSaveFailureNotifiedRef.current = false;
                    if (pendingSave.businessId === activeBusinessIdRef.current && JSON.stringify(websiteConfigRef.current) === JSON.stringify(pendingSave.config)) {
                        try {
                            window.localStorage.removeItem(websiteConfigBackupKey(pendingSave.businessId));
                        } catch (e) {}
                    }
                }
            } catch (e) {
                if (!websiteSaveFailureNotifiedRef.current) {
                    websiteSaveFailureNotifiedRef.current = true;
                    addNotification('error', 'Enregistrement impossible', 'Serveur inaccessible. Les modifications sont conservées dans cette session et seront réessayées après une nouvelle modification.');
                }
            }
        }, 500);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BusinessProvider.useEffect": ()=>{
            const flushOnPageHide = {
                "BusinessProvider.useEffect.flushOnPageHide": ()=>flushPendingWebsiteSave(true)
            }["BusinessProvider.useEffect.flushOnPageHide"];
            window.addEventListener('pagehide', flushOnPageHide);
            return ({
                "BusinessProvider.useEffect": ()=>window.removeEventListener('pagehide', flushOnPageHide)
            })["BusinessProvider.useEffect"];
        }
    }["BusinessProvider.useEffect"], []);
    const cloneWebsiteConfig = (config)=>JSON.parse(JSON.stringify(config));
    const updateWebsiteConfig = (updates)=>{
        if (!websiteUndoGroupTimerRef.current) {
            websiteUndoStackRef.current = [
                ...websiteUndoStackRef.current,
                cloneWebsiteConfig(websiteConfigRef.current)
            ].slice(-100);
        }
        websiteRedoStackRef.current = [];
        if (websiteUndoGroupTimerRef.current) clearTimeout(websiteUndoGroupTimerRef.current);
        websiteUndoGroupTimerRef.current = setTimeout(()=>{
            websiteUndoGroupTimerRef.current = null;
        }, 700);
        const next = {
            ...websiteConfigRef.current,
            ...updates,
            published: false
        };
        websiteConfigRef.current = next;
        websiteConfigRevisionRef.current += 1;
        setWebsiteConfig(next);
        scheduleWebsiteConfigSave(next, business.id);
    };
    const undoWebsiteChange = ()=>{
        const previous = websiteUndoStackRef.current.pop();
        if (!previous) return false;
        if (websiteUndoGroupTimerRef.current) clearTimeout(websiteUndoGroupTimerRef.current);
        websiteUndoGroupTimerRef.current = null;
        websiteRedoStackRef.current.push(cloneWebsiteConfig(websiteConfigRef.current));
        websiteConfigRef.current = previous;
        websiteConfigRevisionRef.current += 1;
        setWebsiteConfig(previous);
        scheduleWebsiteConfigSave(previous, business.id);
        return true;
    };
    const redoWebsiteChange = ()=>{
        const next = websiteRedoStackRef.current.pop();
        if (!next) return false;
        websiteUndoStackRef.current.push(cloneWebsiteConfig(websiteConfigRef.current));
        websiteConfigRef.current = next;
        websiteConfigRevisionRef.current += 1;
        setWebsiteConfig(next);
        scheduleWebsiteConfigSave(next, business.id);
        return true;
    };
    const updateWebsiteSections = (sections)=>{
        updateWebsiteConfig({
            sections
        });
    };
    const publishWebsite = async ()=>{
        if (websiteSaveTimer.current) clearTimeout(websiteSaveTimer.current);
        pendingWebsiteSaveRef.current = null;
        const next = {
            ...websiteConfigRef.current,
            published: true
        };
        const publishRevision = websiteConfigRevisionRef.current;
        try {
            const response = await fetch('/api/website-config', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...next,
                    businessId: business.id
                })
            });
            if (!response.ok) throw new Error('Publication request failed.');
            if (publishRevision === websiteConfigRevisionRef.current) {
                websiteConfigRef.current = next;
                setWebsiteConfig(next);
            } else {
                scheduleWebsiteConfigSave(websiteConfigRef.current, business.id);
            }
            const storeDomain = ("TURBOPACK compile-time value", "ebiznis.ht") || 'ebiznis.ht';
            addNotification('success', 'Boutique publiée', "Votre boutique est disponible sur ".concat(business.slug || next.subdomain, ".").concat(storeDomain));
            return true;
        } catch (e) {
            scheduleWebsiteConfigSave(websiteConfigRef.current, business.id);
            addNotification('error', 'Publication impossible', 'Vérifiez votre connexion puis réessayez.');
            return false;
        }
    };
    // AI Assistant
    const sendAIMessage = async (userQuery)=>{
        const userMsgId = 'msg_user_' + Date.now();
        const newMsg = {
            id: userMsgId,
            sender: 'user',
            content: userQuery,
            timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            })
        };
        setAiMessages((prev)=>[
                ...prev,
                newMsg
            ]);
        // AI intelligent contextual response generator
        setTimeout(()=>{
            let replyContent = '';
            let actions = [];
            const queryLower = userQuery.toLowerCase();
            if (queryLower.includes('performant') || queryLower.includes('meilleur') || queryLower.includes('top') || queryLower.includes('plus vendu')) {
                var _topProducts_, _topProducts_1, _topProducts_2, _topProducts_3, _topProducts_4, _topProducts_5;
                const topProducts = [
                    ...products
                ].sort((a, b)=>b.totalSold - a.totalSold).slice(0, 3);
                replyContent = "D'après vos données de ventes en temps réel pour **".concat(business.name, "** :\n\n1. 🥇 **").concat(((_topProducts_ = topProducts[0]) === null || _topProducts_ === void 0 ? void 0 : _topProducts_.name) || 'Produit vedette', "** — ").concat(((_topProducts_1 = topProducts[0]) === null || _topProducts_1 === void 0 ? void 0 : _topProducts_1.totalSold) || 0, " unités vendues\n2. 🥈 **").concat(((_topProducts_2 = topProducts[1]) === null || _topProducts_2 === void 0 ? void 0 : _topProducts_2.name) || 'Produit 2', "** — ").concat(((_topProducts_3 = topProducts[1]) === null || _topProducts_3 === void 0 ? void 0 : _topProducts_3.totalSold) || 0, " unités vendues\n3. 🥉 **").concat(((_topProducts_4 = topProducts[2]) === null || _topProducts_4 === void 0 ? void 0 : _topProducts_4.name) || 'Produit 3', "** — ").concat(((_topProducts_5 = topProducts[2]) === null || _topProducts_5 === void 0 ? void 0 : _topProducts_5.totalSold) || 0, " unités vendues\n\n💡 **Recommandation IA** : La demande client est en hausse cette semaine, notamment via les paiements MonCash.");
                actions = [
                    {
                        label: 'Ouvrir le Catalogue Produits',
                        actionType: 'navigate',
                        target: 'products'
                    },
                    {
                        label: 'Voir les Rapports Analytics',
                        actionType: 'navigate',
                        target: 'analytics'
                    }
                ];
            } else if (queryLower.includes('stock') || queryLower.includes('rupture') || queryLower.includes('réapprovisionner')) {
                const lowStock = products.filter((p)=>p.stock <= p.minStockAlert);
                replyContent = "⚠️ **Alertes de stock prioritaires pour vos magasins :**\n\n".concat(lowStock.map((p)=>"• **".concat(p.name, "** : Il ne reste que **").concat(p.stock, " unités** (Seuil minimum : ").concat(p.minStockAlert, ").")).join('\n'), "\n\n💡 **Action suggérée** : Initier un réapprovisionnement ou ajuster les niveaux de stock.");
                actions = [
                    {
                        label: 'Gérer les Stocks ERP',
                        actionType: 'navigate',
                        target: 'inventory'
                    },
                    {
                        label: 'Effectuer un Transfert Inter-Magasins',
                        actionType: 'navigate',
                        target: 'multi-store'
                    }
                ];
            } else if (queryLower.includes('promo') || queryLower.includes('promotion') || queryLower.includes('moncash') || queryLower.includes('marketing')) {
                replyContent = '🎉 **Proposition de Campagne Flash MonCash & ebiznis.ht :**\n\n**Titre** : "Offre Spéciale '.concat(business.name, ' 🚀"\n• **Offre** : 10% de remise sur les articles pour tout paiement par **MonCash** ou **NatCash**.\n• **Cible recommandée** : Clients inactifs et fréquents.\n• **Texte SMS suggéré** : *"Bonswa [Nom]! Pwofite 10% rabè sou ').concat(business.websiteUrl, ' avèk MonCash. Kod: FLASHMC10. Valab wikenn sa sèlman!"*');
                actions = [
                    {
                        label: 'Lancer la Campagne SMS/WhatsApp',
                        actionType: 'navigate',
                        target: 'marketing'
                    },
                    {
                        label: 'Créer le Coupon de Réduction',
                        actionType: 'navigate',
                        target: 'promotions'
                    }
                ];
            } else if (queryLower.includes('client') || queryLower.includes('inactif') || queryLower.includes('vip')) {
                const vipCount = customers.filter((c)=>c.segment === 'vip' || c.segment === 'high-value').length;
                const inactiveCount = customers.filter((c)=>c.segment === 'inactive').length;
                replyContent = "👥 **Synthèse de votre Portefeuille Client CRM :**\n\n• **Clients VIP & Gros Comptes** : ".concat(vipCount, " comptes (Chiffre d'affaires cumulé : > $25,000)\n• **Clients Inactifs à Réactiver** : ").concat(inactiveCount, " contacts n'ont pas commandé depuis plus de 60 jours.\n• **Meilleur Client B2B** : *Cabinet Notarial Saint-Fort* (8 commandes, $12,450 dépensés).");
                actions = [
                    {
                        label: 'Accéder au CRM Clients',
                        actionType: 'navigate',
                        target: 'customers'
                    }
                ];
            } else {
                const realRevenue = orders.reduce((s, o)=>s + (o.status !== 'cancelled' ? o.total : 0), 0);
                var _business_communityScore;
                replyContent = "J'ai bien analysé les données de **".concat(business.name, "**. Votre chiffre d'affaires enregistré est de **").concat(formatMoney(realRevenue), "** avec **").concat(orders.length, " commande(s)** et **").concat(products.length, " produit(s)** en catalogue. Votre score communautaire e-biznis est de **").concat((_business_communityScore = business.communityScore) !== null && _business_communityScore !== void 0 ? _business_communityScore : 0, "/1000**.\n\nSouhaitez-vous que je génère un rapport spécifique ou que je programme une action automatique ?");
                actions = [
                    {
                        label: 'Voir le Tableau de Bord',
                        actionType: 'navigate',
                        target: 'dashboard'
                    },
                    {
                        label: 'Consulter le Score Communautaire',
                        actionType: 'navigate',
                        target: 'community-score'
                    }
                ];
            }
            const botReply = {
                id: 'msg_bot_' + Date.now(),
                sender: 'assistant',
                content: replyContent,
                timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                suggestedActions: actions
            };
            setAiMessages((prev)=>[
                    ...prev,
                    botReply
                ]);
        }, 600);
    };
    const clearAIChat = ()=>{
        setAiMessages([
            {
                id: 'msg_welcome_new',
                sender: 'assistant',
                content: "Conversation réinitialisée. Comment puis-je optimiser la gestion de **".concat(business.name, "** aujourd'hui ?"),
                timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                suggestedActions: [
                    {
                        label: '📊 Quels sont mes produits les plus vendus ?',
                        actionType: 'navigate',
                        target: 'analytics'
                    },
                    {
                        label: '⚠️ Quels produits dois-je réapprovisionner ?',
                        actionType: 'navigate',
                        target: 'inventory'
                    }
                ]
            }
        ]);
    };
    const completeOnboarding = ()=>{
        setIsOnboarded(true);
        setActiveTab('website');
        addNotification('success', 'Bienvenue sur ebiznis.ht !', 'Votre espace de travail d’entreprise est configuré et prêt.');
    };
    // Keyboard shortcut for Ctrl + K
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BusinessProvider.useEffect": ()=>{
            const handleKeyDown = {
                "BusinessProvider.useEffect.handleKeyDown": (e)=>{
                    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                        e.preventDefault();
                        setIsCommandPaletteOpen({
                            "BusinessProvider.useEffect.handleKeyDown": (prev)=>!prev
                        }["BusinessProvider.useEffect.handleKeyDown"]);
                    }
                }
            }["BusinessProvider.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "BusinessProvider.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["BusinessProvider.useEffect"];
        }
    }["BusinessProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BusinessContext.Provider, {
        value: {
            appMode,
            setAppMode,
            activeTab,
            setActiveTab,
            canAccessTab,
            setRolePermissions,
            currency,
            setCurrency,
            exchangeRate,
            formatMoney,
            language,
            setLanguage,
            currentUser,
            setCurrentUser,
            business,
            updateBusiness,
            switchBusiness,
            locations,
            activeLocationId,
            setActiveLocationId,
            locationFilterId,
            setLocationFilterId,
            addLocation,
            deleteLocation,
            activeLocation,
            products,
            addProduct,
            updateProduct,
            deleteProduct,
            adjustStock,
            transferStock,
            stockMovements,
            orders,
            createOrder,
            updateOrderStatus,
            posCart,
            addToPosCart,
            removeFromPosCart,
            updatePosCartQuantity,
            clearPosCart,
            posDiscount,
            setPosDiscount,
            processPosCheckout,
            customers,
            addCustomer,
            updateCustomer,
            sendCustomerPromo,
            deliveries,
            assignDeliveryDriver,
            updateDeliveryStatus,
            employees,
            addEmployee,
            updateEmployee,
            deleteEmployee,
            updateEmployeeRole,
            toggleEmployeeStatus,
            websiteConfig,
            updateWebsiteConfig,
            undoWebsiteChange,
            redoWebsiteChange,
            updateWebsiteSections,
            publishWebsite,
            aiMessages,
            sendAIMessage,
            clearAIChat,
            selectedDepartmentFilter,
            setSelectedDepartmentFilter,
            isSidebarOpen,
            setIsSidebarOpen,
            isCommandPaletteOpen,
            setIsCommandPaletteOpen,
            notifications,
            addNotification,
            removeNotification,
            isOnboarded,
            completeOnboarding
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/BusinessContext.tsx",
        lineNumber: 1439,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(BusinessProvider, "XjG+ikG9Z9fSC+VgmCMX5akhxRs=");
_c = BusinessProvider;
const useBusiness = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(BusinessContext);
    if (!context) {
        throw new Error('useBusiness must be used within a BusinessProvider');
    }
    return context;
};
_s1(useBusiness, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "BusinessProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$BusinessContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/BusinessContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/Sidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/TopNav.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/CommandPalette.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/ToastContainer.tsx [app-client] (ecmascript)");
// Modules
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$onboarding$2f$OnboardingWizard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/onboarding/OnboardingWizard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$discovery$2f$DiscoveryEngine$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/discovery/DiscoveryEngine.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$products$2d$marketplace$2f$ProductsMarketplace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/products-marketplace/ProductsMarketplace.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$services$2f$ServicesPortal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/services/ServicesPortal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pricing$2f$PricingSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pricing/PricingSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$contact$2f$ContactSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/contact/ContactSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PublicFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/PublicFooter.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f$DashboardOverview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/dashboard/DashboardOverview.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$profile$2f$BusinessProfileView$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/profile/BusinessProfileView.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$website$2d$builder$2f$WebsiteBuilder$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/website-builder/WebsiteBuilder.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$products$2f$ProductCatalog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/products/ProductCatalog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$orders$2f$OrderManagement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/orders/OrderManagement.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$inventory$2f$InventoryManager$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/inventory/InventoryManager.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pos$2f$POSTerminal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pos/POSTerminal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$crm$2f$CustomerCRM$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/crm/CustomerCRM.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$delivery$2f$DeliveryLogistics$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/delivery/DeliveryLogistics.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$marketplace$2f$MarketplacePortal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/marketplace/MarketplacePortal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$community$2d$score$2f$GlobalCommunityScore$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/community-score/GlobalCommunityScore.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$AnalyticsDashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/AnalyticsDashboard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$employees$2f$EmployeeManagement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/employees/EmployeeManagement.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$multi$2d$store$2f$MultiStoreManager$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/multi-store/MultiStoreManager.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$subscription$2f$SubscriptionPlans$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/subscription/SubscriptionPlans.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$super$2d$admin$2f$SuperAdminPlatform$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/super-admin/SuperAdminPlatform.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$settings$2f$SettingsView$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/settings/SettingsView.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const MainAppContent = ()=>{
    _s();
    const { activeTab, setActiveTab, isOnboarded, appMode, setAppMode, business, canAccessTab } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$BusinessContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBusiness"])();
    // If user requests onboarding or is newly setting up
    if (!isOnboarded || activeTab === 'onboarding') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$onboarding$2f$OnboardingWizard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OnboardingWizard"], {}, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 41,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 1. Perspective: Discovery Engine (Accueil e-biznis)
    if (appMode === 'discovery') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 bg-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$discovery$2f$DiscoveryEngine$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DiscoveryEngine"], {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PublicFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PublicFooter"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 47,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 1.b. Perspective: Offres Flash & Produits (e-biznis)
    if (appMode === 'products') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 bg-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$products$2d$marketplace$2f$ProductsMarketplace$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductsMarketplace"], {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 65,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PublicFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PublicFooter"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 62,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 1.c. Perspective: Annuaire Entreprises & Services
    if (appMode === 'services') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 bg-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$services$2f$ServicesPortal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ServicesPortal"], {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 79,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PublicFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PublicFooter"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 84,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 77,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 1.d. Perspective: Tarifs & Forfaits Dédiée
    if (appMode === 'pricing') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 93,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 py-12 px-4 md:px-8 max-w-7xl mx-auto w-full bg-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pricing$2f$PricingSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PricingSection"], {
                        onSelectPlan: ()=>{
                            setActiveTab('onboarding');
                            setAppMode('business');
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 94,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PublicFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PublicFooter"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 92,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 1.e. Perspective: Contact Dédiée
    if (appMode === 'contact') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "flex-1 bg-white flex flex-col justify-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$contact$2f$ContactSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ContactSection"], {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 114,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$PublicFooter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PublicFooter"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 117,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 118,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 112,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 2. Perspective: Super Admin (Creator of RKHUB)
    if (appMode === 'super-admin') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-screen w-screen overflow-hidden bg-white text-slate-900 font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sidebar"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 flex flex-col h-full overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                            className: "flex-1 overflow-y-auto bg-white custom-scrollbar",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$super$2d$admin$2f$SuperAdminPlatform$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SuperAdminPlatform"], {}, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 132,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 131,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 129,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 135,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 136,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 127,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // 3. Perspective: Business Workspace
    const currentPlan = business.plan || 'standard';
    const isBasicPlan = currentPlan === 'basic';
    const isPremiumPlan = currentPlan === 'premium' || currentPlan === 'enterprise';
    const renderActiveView = ()=>{
        if (!canAccessTab(activeTab)) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "flex min-h-full items-center justify-center p-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "alert",
                    className: "max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900 dark:bg-slate-900",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-lg font-bold text-slate-900 dark:text-white",
                            children: "Accès refusé"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 151,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-sm text-slate-500 dark:text-slate-400",
                            children: "Votre rôle ne permet pas d’accéder à ce module. Contactez le propriétaire de l’entreprise si vous pensez qu’il s’agit d’une erreur."
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 152,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 150,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 149,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
        if (isBasicPlan && ![
            'website',
            'products',
            'categories',
            'ecommerce',
            'customers',
            'settings',
            'subscription',
            'profile'
        ].includes(activeTab)) {
            return activeTab === 'dashboard' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$website$2d$builder$2f$WebsiteBuilder$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteBuilder"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 162,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$subscription$2f$SubscriptionPlans$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubscriptionPlans"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 162,
                columnNumber: 63
            }, ("TURBOPACK compile-time value", void 0));
        }
        switch(activeTab){
            case 'dashboard':
                return isBasicPlan ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$website$2d$builder$2f$WebsiteBuilder$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteBuilder"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 167,
                    columnNumber: 30
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f$DashboardOverview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardOverview"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 167,
                    columnNumber: 51
                }, ("TURBOPACK compile-time value", void 0));
            case 'profile':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$profile$2f$BusinessProfileView$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BusinessProfileView"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 169,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'website':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$website$2d$builder$2f$WebsiteBuilder$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebsiteBuilder"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 171,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'products':
            case 'categories':
            case 'ecommerce':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$products$2f$ProductCatalog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductCatalog"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 175,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'orders':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$orders$2f$OrderManagement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrderManagement"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 177,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'inventory':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$inventory$2f$InventoryManager$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InventoryManager"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 179,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'pos':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pos$2f$POSTerminal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["POSTerminal"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 181,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'customers':
            case 'promotions':
            case 'marketing':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$crm$2f$CustomerCRM$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CustomerCRM"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 185,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'deliveries':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$delivery$2f$DeliveryLogistics$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DeliveryLogistics"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 187,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'marketplace':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$marketplace$2f$MarketplacePortal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarketplacePortal"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 189,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'community-score':
                return isPremiumPlan ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$community$2d$score$2f$GlobalCommunityScore$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GlobalCommunityScore"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 191,
                    columnNumber: 32
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$subscription$2f$SubscriptionPlans$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubscriptionPlans"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 191,
                    columnNumber: 59
                }, ("TURBOPACK compile-time value", void 0));
            case 'analytics':
            case 'reports':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$AnalyticsDashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnalyticsDashboard"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 194,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'employees':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$employees$2f$EmployeeManagement$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmployeeManagement"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 196,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'multi-store':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$multi$2d$store$2f$MultiStoreManager$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MultiStoreManager"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 198,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'subscription':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$subscription$2f$SubscriptionPlans$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SubscriptionPlans"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 200,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'super-admin':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$super$2d$admin$2f$SuperAdminPlatform$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SuperAdminPlatform"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 202,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            case 'settings':
            case 'payments':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$settings$2f$SettingsView$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SettingsView"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 205,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f$DashboardOverview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DashboardOverview"], {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 207,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex h-screen w-screen overflow-hidden bg-white text-slate-900 font-sans",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sidebar"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex flex-col h-full overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$TopNav$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TopNav"], {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 219,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "flex-1 overflow-y-auto bg-white custom-scrollbar",
                        children: renderActiveView()
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 222,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$CommandPalette$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CommandPalette"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 228,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ToastContainer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastContainer"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 212,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(MainAppContent, "YTFhx/qeb1fwDfx2vAgt40f0lno=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$BusinessContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBusiness"]
    ];
});
_c = MainAppContent;
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$BusinessContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BusinessProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MainAppContent, {}, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 237,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 236,
        columnNumber: 5
    }, this);
}
_c1 = Home;
var _c, _c1;
__turbopack_context__.k.register(_c, "MainAppContent");
__turbopack_context__.k.register(_c1, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_36998be6._.js.map