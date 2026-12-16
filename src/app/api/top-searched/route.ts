import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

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
    features: ['Internet illimité 250 Mbps', 'Fonctionne partout en Haïti', 'Résistant aux intempéries'],
    isActive: true,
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
    features: ['Intel Core i7 13ème Gén', '32 GB RAM DDR4', 'SSD 1TB Ultra-Rapide'],
    isActive: true,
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
    features: ['Sortie Pur Sinus 3500W (Crête 7000W)', 'Contrôleur MPPT 100A Haute Efficacité', 'Compatible Batteries Gel, AGM & Lithium'],
    isActive: true,
  },
];

function formatProduct(row: any) {
  return {
    ...row,
    features: typeof row.features === 'string' ? JSON.parse(row.features || '[]') : row.features || [],
  };
}

async function ensureSeededAndList() {
  let rows = await prisma.topSearchedProduct.findMany({
    orderBy: { createdAt: 'asc' },
  });

  if (rows.length === 0) {
    for (const item of defaultProducts) {
      await prisma.topSearchedProduct.upsert({
        where: { id: item.id },
        update: {},
        create: {
          ...item,
          features: JSON.stringify(item.features),
        },
      });
    }
    rows = await prisma.topSearchedProduct.findMany({
      orderBy: { createdAt: 'asc' },
    });
  }

  return rows.map(formatProduct);
}

export async function GET() {
  try {
    const products = await ensureSeededAndList();
    return NextResponse.json({ success: true, products });
  } catch (error: any) {
    console.error('Error fetching top-searched from Supabase:', error);
    return NextResponse.json({ success: true, products: defaultProducts });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = body.id || `prod_${Date.now()}`;
    const features = Array.isArray(body.features) ? body.features : [];

    const created = await prisma.topSearchedProduct.create({
      data: {
        id,
        name: body.name || 'Nouveau Produit',
        category: body.category || 'Général',
        brand: body.brand || 'Marque',
        price: Number(body.price) || 0,
        image:
          body.image ||
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
        badge: body.badge || '🔥 Populaire',
        seller: body.seller || 'Entreprise Haïti',
        department: body.department || 'Ouest (Port-au-Prince)',
        desc: body.desc || '',
        features: JSON.stringify(features),
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      },
    });

    const products = await ensureSeededAndList();
    return NextResponse.json({ success: true, product: formatProduct(created), products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: 'Missing product ID' }, { status: 400 });
    }

    const existing = await prisma.topSearchedProduct.findUnique({ where: { id: body.id } });
    if (!existing) {
      return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
    }

    const updated = await prisma.topSearchedProduct.update({
      where: { id: body.id },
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
        features: Array.isArray(body.features)
          ? JSON.stringify(body.features)
          : existing.features,
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : existing.isActive,
      },
    });

    const products = await ensureSeededAndList();
    return NextResponse.json({ success: true, product: formatProduct(updated), products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    let id = searchParams.get('id');

    if (!id) {
      const body = await req.json().catch(() => ({}));
      id = body.id;
    }

    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing product ID' }, { status: 400 });
    }

    await prisma.topSearchedProduct.delete({ where: { id } });
    const products = await ensureSeededAndList();

    return NextResponse.json({ success: true, message: 'Deleted successfully', products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
