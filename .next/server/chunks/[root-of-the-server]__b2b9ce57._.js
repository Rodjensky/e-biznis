module.exports = [
"[project]/.next-internal/server/app/api/stock-movements/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[project]/src/app/api/stock-movements/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
async function PATCH(request) {
    try {
        const { businessId, productId, sourceId, targetId, quantity, reason, performedBy } = await request.json();
        const invalid = (error)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error
            }, {
                status: 400
            });
        if (![
            businessId,
            productId,
            sourceId,
            reason,
            performedBy
        ].every((v)=>typeof v === 'string' && v.trim()) || !Number.isSafeInteger(quantity) || !quantity || targetId !== undefined && (typeof targetId !== 'string' || !targetId || targetId === sourceId || quantity < 1)) {
            return invalid('Vérifiez la quantité, le motif et les boutiques.');
        }
        return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].$transaction(async (tx)=>{
            const product = await tx.product.findFirst({
                where: {
                    id: productId,
                    businessId
                }
            });
            const locations = await tx.location.findMany({
                where: {
                    businessId
                },
                select: {
                    id: true,
                    name: true
                }
            });
            if (!locations.length) locations.push({
                id: `loc_${businessId}`,
                name: 'Boutique principale'
            });
            const source = locations.find((l)=>l.id === sourceId);
            const target = locations.find((l)=>l.id === targetId);
            if (!product || !source || targetId && !target) return invalid('Produit ou boutique introuvable.');
            const locationStocks = JSON.parse(product.locationStocks || '{}') ?? {};
            const available = locationStocks[sourceId] ?? 0;
            const delta = target ? -quantity : quantity;
            const stock = product.stock + (target ? 0 : quantity);
            if (available + delta < 0 || stock < 0 || target && quantity > product.stock) {
                return invalid('Stock insuffisant dans la boutique de départ.');
            }
            locationStocks[sourceId] = available + delta;
            if (target) locationStocks[target.id] = (locationStocks[target.id] ?? 0) + quantity;
            const updated = await tx.product.updateMany({
                where: {
                    id: productId,
                    businessId,
                    stock: product.stock,
                    locationStocks: product.locationStocks
                },
                data: {
                    stock,
                    locationStocks: JSON.stringify(locationStocks)
                }
            });
            if (!updated.count) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Stock modifié entre-temps. Actualisez la page.'
            }, {
                status: 409
            });
            const id = crypto.randomUUID();
            const movement = await tx.stockMovement.create({
                data: {
                    id,
                    businessId,
                    productId,
                    productName: product.name,
                    quantity,
                    reason,
                    performedBy,
                    type: target ? 'transfer' : quantity > 0 ? 'in' : 'out',
                    previousStock: product.stock,
                    newStock: stock,
                    sourceLocation: source.name,
                    targetLocation: target?.name,
                    reference: `${target ? 'TRF' : 'STK'}-${id.slice(0, 8).toUpperCase()}`
                }
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                stock,
                locationStocks,
                movement
            });
        });
    } catch (error) {
        console.error('Stock movement failed', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Impossible d’enregistrer le mouvement.'
        }, {
            status: 500
        });
    }
}
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const businessId = searchParams.get('businessId');
        const movements = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stockMovement.findMany({
            where: businessId ? {
                businessId
            } : undefined,
            orderBy: {
                timestamp: 'desc'
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(movements.map((m)=>({
                ...m,
                timestamp: m.timestamp.toISOString()
            })));
    } catch (error) {
        console.error('Error fetching stock movements:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json([], {
            status: 200
        });
    }
}
async function POST(request) {
    try {
        const data = await request.json();
        const businessId = data.businessId || 'biz_01';
        const id = data.id || `mov_${Date.now()}`;
        const movement = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].stockMovement.create({
            data: {
                id,
                businessId,
                productId: data.productId,
                productName: data.productName,
                type: data.type || 'adjustment',
                quantity: Number(data.quantity) || 0,
                previousStock: Number(data.previousStock) || 0,
                newStock: Number(data.newStock) || 0,
                sourceLocation: data.sourceLocation || '',
                targetLocation: data.targetLocation || null,
                reference: data.reference || '',
                performedBy: data.performedBy || 'Admin',
                reason: data.reason || null
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ...movement,
            timestamp: movement.timestamp.toISOString()
        }, {
            status: 201
        });
    } catch (error) {
        console.error('Error creating stock movement:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to create stock movement'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b2b9ce57._.js.map