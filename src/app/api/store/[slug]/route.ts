import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const parseJson = (value: string, fallback: unknown) => {
  try { return JSON.parse(value); } catch { return fallback; }
};

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const business = await prisma.businessProfile.findFirst({ where: { slug } });
    if (!business) return NextResponse.json({ error: 'Boutique introuvable.' }, { status: 404 });

    const config = await prisma.websiteConfig.findFirst({
      where: { businessId: business.id },
      select: { published: true, siteName: true, subdomain: true, customDomain: true, theme: true, header: true, sections: true, footer: true },
    });
    if (!config?.published) return NextResponse.json({ error: 'Cette boutique n’est pas encore publiée.' }, { status: 404 });
    const storedSections = parseJson(config.sections, []) as { sections?: unknown[]; pages?: unknown[] } | unknown[];
    const sections = Array.isArray(storedSections) ? storedSections : storedSections.sections || [];
    const pages = Array.isArray(storedSections) ? [] : storedSections.pages || [];

    const products = await prisma.product.findMany({
      where: { businessId: business.id, status: 'published' },
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, slug: true, sku: true, description: true, category: true, price: true, salePrice: true, images: true, stock: true },
    });

    return NextResponse.json({
      business: { id: business.id, name: business.name, slug: business.slug, logo: business.logo, description: business.description, phone: business.phone, email: business.email, whatsapp: business.whatsapp, address: business.address, commune: business.commune, department: business.department, category: business.category, socialLinks: parseJson(business.socialLinks, {}) },
      config: {
        published: config.published,
        siteName: config.siteName,
        subdomain: config.subdomain,
        customDomain: config.customDomain,
        theme: parseJson(config.theme, {}),
        header: parseJson(config.header, {}),
        sections,
        pages,
        footer: parseJson(config.footer, {}),
      },
      products: products.map((product) => ({ ...product, images: parseJson(product.images, []) })),
    });
  } catch (error) {
    console.error('Error loading public storefront:', error);
    return NextResponse.json({ error: 'La boutique est momentanément indisponible.' }, { status: 503 });
  }
}
