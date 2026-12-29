import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialWebsiteConfig } from '@/data/initialData';

function parseStoredSections(value: string) {
  const parsed = JSON.parse(value || '[]');
  if (Array.isArray(parsed)) return { sections: parsed, pages: [] };
  return {
    sections: Array.isArray(parsed.sections) ? parsed.sections : [],
    pages: Array.isArray(parsed.pages) ? parsed.pages : [],
  };
}

function serializeSections(data: any) {
  return JSON.stringify({ sections: data.sections || [], pages: data.pages || [] });
}

function buildDefaultConfigForBusiness(biz: any) {
  return {
    ...initialWebsiteConfig,
    published: false,
    siteName: biz.name,
    subdomain: biz.slug,
    customDomain: biz.customDomain || undefined,
    header: {
      ...initialWebsiteConfig.header,
      logo: biz.logo || initialWebsiteConfig.header.logo,
      showPosButton: biz.plan !== 'basic',
    },
    footer: {
      ...initialWebsiteConfig.footer,
      contactEmail: biz.email || '',
      contactPhone: biz.phone || '',
      address: biz.address || '',
    },
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const config = await prisma.websiteConfig.findFirst({
      where: businessId ? { OR: [{ businessId }, { id: businessId }] } : { id: 'default' },
      select: { id: true, businessId: true, published: true, siteName: true, subdomain: true, customDomain: true, theme: true, header: true, sections: true, footer: true, updatedAt: true },
    });

    if (!config) {
      if (businessId) {
        const biz = await prisma.businessProfile.findUnique({ where: { id: businessId } });
        if (biz) {
          return NextResponse.json(buildDefaultConfigForBusiness(biz));
        }
      }
      return NextResponse.json(initialWebsiteConfig);
    }

    const storedSections = parseStoredSections(config.sections);
    return NextResponse.json({
      published: config.published,
      siteName: config.siteName,
      subdomain: config.subdomain,
      customDomain: config.customDomain,
      theme: typeof config.theme === 'string' ? JSON.parse(config.theme) : config.theme,
      header: typeof config.header === 'string' ? JSON.parse(config.header) : config.header,
      sections: storedSections.sections,
      pages: storedSections.pages,
      footer: typeof config.footer === 'string' ? JSON.parse(config.footer) : config.footer,
      updatedAt: config.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error('Error fetching website config:', error);
    return NextResponse.json({ error: 'Chargement du site impossible' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.businessId || 'biz_01';
    const configId = data.businessId || 'default';

    const existing = await prisma.websiteConfig.findFirst({
      where: { OR: [{ businessId }, { id: businessId }] },
      select: { id: true },
    });
    const values = {
      businessId,
      published: data.published ?? false,
      siteName: data.siteName,
      subdomain: data.subdomain,
      customDomain: data.customDomain,
      theme: JSON.stringify(data.theme || {}),
      header: JSON.stringify(data.header || {}),
      sections: serializeSections(data),
      footer: JSON.stringify(data.footer || {}),
    };
    const updated = existing
      ? await prisma.websiteConfig.update({ where: { id: existing.id }, data: values, select: { id: true, published: true, siteName: true, subdomain: true, customDomain: true, theme: true, header: true, sections: true, footer: true, updatedAt: true } })
      : await prisma.websiteConfig.create({
          data: {
            ...values,
            id: configId,
            siteName: data.siteName || 'Mon Entreprise Haïti',
            subdomain: data.subdomain || 'mon-entreprise',
          },
          select: { id: true, published: true, siteName: true, subdomain: true, customDomain: true, theme: true, header: true, sections: true, footer: true, updatedAt: true },
        });
    const savedSections = parseStoredSections(updated.sections);
    return NextResponse.json({
      published: updated.published,
      siteName: updated.siteName,
      subdomain: updated.subdomain,
      customDomain: updated.customDomain,
      theme: JSON.parse(updated.theme),
      header: JSON.parse(updated.header),
      sections: savedSections.sections,
      pages: savedSections.pages,
      footer: JSON.parse(updated.footer),
      updatedAt: updated.updatedAt.toISOString(),
    });
  } catch (error) {
    console.error('Error updating website config:', error);
    return NextResponse.json({
      error: 'Website save failed.',
      ...(process.env.NODE_ENV !== 'production' && error instanceof Error ? { detail: error.message } : {}),
    }, { status: 500 });
  }
}
