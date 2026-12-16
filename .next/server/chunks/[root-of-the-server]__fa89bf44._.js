module.exports = [
"[project]/.next-internal/server/app/api/top-searched/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[project]/src/app/api/top-searched/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
const defaultProducts = [
    {
        id: 'p-starlink-v4',
        name: 'Starlink Standard Kit V4 (Dernière Génération)',
        category: 'Réseaux & Télécoms',
        brand: 'Starlink',
        price: 499,
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
        badge: '🔥 #1 Plus Recherché',
        seller: 'TechNova Haïti',
        department: 'Ouest (Pétion-Ville)',
        desc: 'Connexion Internet satellitaire ultra haut débit 250 Mbps illimitée, fonctionnant sur tout le territoire national haïtien sans interruption.',
        features: [
            'Internet illimité 250 Mbps',
            'Fonctionne partout en Haïti',
            'Résistant aux intempéries'
        ],
        isActive: true
    },
    {
        id: 'p-hp-probook-i7',
        name: 'Laptop HP ProBook 450 G10 Core i7 (32GB RAM / 1TB SSD)',
        category: 'Informatique & Bureautique',
        brand: 'HP',
        price: 749,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
        badge: '⭐ Meilleur Vendeur',
        seller: 'TechNova Haïti',
        department: 'Ouest (Pétion-Ville)',
        desc: 'Ordinateur portable professionnel haute performance pour entreprises, ingénieurs et créateurs. Clavier rétroéclairé et batterie longue autonomie.',
        features: [
            'Intel Core i7 13ème Gén',
            '32 GB RAM DDR4',
            'SSD 1TB Ultra-Rapide'
        ],
        isActive: true
    },
    {
        id: 'p-inverter-mppt-3500w',
        name: 'Inverter Solaire Hybride 3.5kW 24V Pure Sine Wave MPPT 100A',
        category: 'Énergie Solaire & Onduleurs',
        brand: 'Must Solar',
        price: 649,
        image: '/images/inverter_solaire_hybride.jpg',
        badge: '⚡ Autonomie Énergie 24/7',
        seller: 'Solaire Haïti & Énergie',
        department: 'Ouest (Delmas)',
        desc: 'Onduleur hybride intelligent 3500W onde sinusoïdale pure avec contrôleur MPPT 100A intégré. Idéal pour alimentation continue maison, bureaux et kits Starlink.',
        features: [
            'Sortie Pur Sinus 3500W (Crête 7000W)',
            'Contrôleur MPPT 100A Haute Efficacité',
            'Compatible Batteries Gel, AGM & Lithium'
        ],
        isActive: true
    }
];
function formatProduct(row) {
    return {
        ...row,
        features: typeof row.features === 'string' ? JSON.parse(row.features || '[]') : row.features || []
    };
}
async function ensureSeededAndList() {
    let rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.findMany({
        orderBy: {
            createdAt: 'asc'
        }
    });
    if (rows.length === 0) {
        for (const item of defaultProducts){
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.upsert({
                where: {
                    id: item.id
                },
                update: {},
                create: {
                    ...item,
                    features: JSON.stringify(item.features)
                }
            });
        }
        rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.findMany({
            orderBy: {
                createdAt: 'asc'
            }
        });
    }
    return rows.map(formatProduct);
}
async function GET() {
    try {
        const products = await ensureSeededAndList();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            products
        });
    } catch (error) {
        console.error('Error fetching top-searched from Supabase:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            products: defaultProducts
        });
    }
}
async function POST(req) {
    try {
        const body = await req.json();
        const id = body.id || `prod_${Date.now()}`;
        const features = Array.isArray(body.features) ? body.features : [];
        const created = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.create({
            data: {
                id,
                name: body.name || 'Nouveau Produit',
                category: body.category || 'Général',
                brand: body.brand || 'Marque',
                price: Number(body.price) || 0,
                image: body.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
                badge: body.badge || '🔥 Populaire',
                seller: body.seller || 'Entreprise Haïti',
                department: body.department || 'Ouest (Port-au-Prince)',
                desc: body.desc || '',
                features: JSON.stringify(features),
                isActive: body.isActive !== undefined ? Boolean(body.isActive) : true
            }
        });
        const products = await ensureSeededAndList();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            product: formatProduct(created),
            products
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error.message
        }, {
            status: 500
        });
    }
}
async function PUT(req) {
    try {
        const body = await req.json();
        if (!body.id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Missing product ID'
            }, {
                status: 400
            });
        }
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.findUnique({
            where: {
                id: body.id
            }
        });
        if (!existing) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Product not found'
            }, {
                status: 404
            });
        }
        const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.update({
            where: {
                id: body.id
            },
            data: {
                name: body.name ?? existing.name,
                category: body.category ?? existing.category,
                brand: body.brand ?? existing.brand,
                price: body.price !== undefined ? Number(body.price) || existing.price : existing.price,
                image: body.image ?? existing.image,
                badge: body.badge ?? existing.badge,
                seller: body.seller ?? existing.seller,
                department: body.department ?? existing.department,
                desc: body.desc ?? existing.desc,
                features: Array.isArray(body.features) ? JSON.stringify(body.features) : existing.features,
                isActive: body.isActive !== undefined ? Boolean(body.isActive) : existing.isActive
            }
        });
        const products = await ensureSeededAndList();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            product: formatProduct(updated),
            products
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error.message
        }, {
            status: 500
        });
    }
}
async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        let id = searchParams.get('id');
        if (!id) {
            const body = await req.json().catch(()=>({}));
            id = body.id;
        }
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Missing product ID'
            }, {
                status: 400
            });
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].topSearchedProduct.delete({
            where: {
                id
            }
        });
        const products = await ensureSeededAndList();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Deleted successfully',
            products
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__fa89bf44._.js.map