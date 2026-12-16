module.exports = [
"[project]/.next-internal/server/app/api/discovery/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/src/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const prisma = globalForPrisma.prisma || new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]({
    log: ("TURBOPACK compile-time truthy", 1) ? [
        'error',
        'warn'
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
const __TURBOPACK__default__export__ = prisma;
}),
"[project]/src/data/initialData.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/data/discoveryData.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/initialData.ts [app-route] (ecmascript)");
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
function businessProfileToDiscovery(business, products = [], website) {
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
    const servicesSection = sectionsList.find((s)=>s.type === 'services');
    const services = servicesSection ? [
        {
            id: `srv-1-${business.id}`,
            name: servicesSection.title || 'Services & Prestations',
            description: servicesSection.subtitle || 'Services professionnels et accompagnement',
            priceStartingAt: 0
        }
    ] : [
        {
            id: `srv-default-${business.id}`,
            name: 'Service Client & Vente Directe',
            description: 'Commandes, support et assistance personnalisée',
            priceStartingAt: 0
        }
    ];
    const subcats = Array.from(new Set(products.map((p)=>p.category).filter(Boolean)));
    const brands = Array.from(new Set(products.map((p)=>p.brand).filter(Boolean)));
    const isPublished = Boolean(website && website.published);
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
        isVerified: business.isVerified ?? true,
        department: business.department || 'Ouest',
        commune: business.commune || business.city || 'Pétion-Ville',
        address: business.address || 'Pétion-Ville, Haïti',
        openingHours: typeof business.openingHours === 'string' ? business.openingHours : 'Lun - Sam: 08:30 - 17:30',
        phone: business.phone || '+509 3800-0000',
        whatsapp: business.whatsapp || '+509 3800-0000',
        website: isPublished ? business.websiteUrl || `https://${business.slug || 'mon-entreprise'}.ebiznis.ht` : '',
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
    businessProfileToDiscovery(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["initialBusiness"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["initialProducts"], __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$initialData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["initialWebsiteConfig"])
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
            detectedKeywords.push(`Dép. ${dept}`);
            break;
        }
    }
    intent.detectedKeywords = detectedKeywords;
    return intent;
}
}),
"[project]/src/app/api/discovery/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$discoveryData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/discoveryData.ts [app-route] (ecmascript)");
;
;
;
async function GET() {
    try {
        const allProfiles = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].businessProfile.findMany({
            orderBy: {
                updatedAt: 'desc'
            }
        });
        if (allProfiles.length > 0) {
            // Optional catalog/site data must never hide a business profile from the directory.
            const [allProducts, allWebsites] = await Promise.all([
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].product.findMany().catch((error)=>{
                    console.error('Could not load discovery products:', error);
                    return [];
                }),
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].websiteConfig.findMany().catch((error)=>{
                    console.error('Could not load discovery websites:', error);
                    return [];
                })
            ]);
            const formatted = allProfiles.map((p)=>{
                const matchingWebsite = allWebsites.find((w)=>w.businessId === p.id || w.id === p.id);
                const businessProducts = allProducts.filter((prod)=>prod.businessId === p.id);
                let parsedOpeningHours = p.openingHours;
                let parsedSocialLinks = p.socialLinks;
                try {
                    if (typeof p.openingHours === 'string' && p.openingHours.startsWith('{')) {
                        parsedOpeningHours = JSON.parse(p.openingHours);
                    }
                } catch (e) {}
                try {
                    if (typeof p.socialLinks === 'string' && p.socialLinks.startsWith('{')) {
                        parsedSocialLinks = JSON.parse(p.socialLinks);
                    }
                } catch (e) {}
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$discoveryData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["businessProfileToDiscovery"])({
                    ...p,
                    openingHours: parsedOpeningHours,
                    socialLinks: parsedSocialLinks
                }, businessProducts, matchingWebsite);
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(formatted);
        }
        // Older account registrations may already exist only in the discovery table.
        const directoryEntries = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].discoveryBusiness.findMany({
            include: {
                topProducts: true,
                services: true
            }
        });
        const parseStringArray = (value)=>{
            try {
                const parsed = JSON.parse(value);
                return Array.isArray(parsed) ? parsed.filter((item)=>typeof item === 'string') : [];
            } catch  {
                return [];
            }
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(directoryEntries.map((entry)=>({
                ...entry,
                subcategories: parseStringArray(entry.subcategories),
                brands: parseStringArray(entry.brands),
                tags: parseStringArray(entry.tags),
                size: entry.size
            })));
    } catch (error) {
        console.error('Error fetching discovery businesses:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Impossible de charger les entreprises. Vérifiez la connexion à la base de données.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__be03b299._.js.map