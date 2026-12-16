import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialBusiness } from '@/data/initialData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const businessId = searchParams.get('businessId');

    const biz = businessId
      ? await prisma.businessProfile.findUnique({ where: { id: businessId } })
      : await prisma.businessProfile.findFirst({ orderBy: { createdAt: 'asc' } });

    if (!biz) {
      if (businessId) {
        return NextResponse.json({ error: 'Entreprise introuvable.' }, { status: 404 });
      }
      return NextResponse.json(initialBusiness);
    }

    return NextResponse.json({
      ...biz,
      openingHours: typeof biz.openingHours === 'string' ? JSON.parse(biz.openingHours) : biz.openingHours,
      socialLinks: typeof biz.socialLinks === 'string' ? JSON.parse(biz.socialLinks) : biz.socialLinks,
    });
  } catch (error) {
    console.error('Error fetching business profile:', error);
    return NextResponse.json(initialBusiness, { status: 200 });
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const businessId = data.id || 'biz_01';
    if (data.slug) {
      const slugOwner = await prisma.businessProfile.findFirst({ where: { slug: data.slug, id: { not: businessId } }, select: { id: true } });
      if (slugOwner) return NextResponse.json({ error: 'Ce sous-domaine est déjà utilisé.' }, { status: 409 });
    }
    const updated = await prisma.businessProfile.upsert({
      where: { id: businessId },
      update: {
        name: data.name,
        legalName: data.legalName,
        slug: data.slug,
        tagline: data.tagline,
        description: data.description,
        category: data.category,
        logo: data.logo,
        coverImage: data.coverImage,
        email: data.email,
        phone: data.phone,
        whatsapp: data.whatsapp,
        websiteUrl: data.websiteUrl,
        customDomain: data.customDomain,
        address: data.address,
        city: data.city,
        commune: data.commune,
        department: data.department,
        openingHours: JSON.stringify(data.openingHours || {}),
        socialLinks: JSON.stringify(data.socialLinks || {}),
        completionPercentage: data.completionPercentage ?? 80,
        isVerified: data.isVerified ?? true,
        communityScore: data.communityScore ?? 0,
        plan: data.plan ?? 'premium',
        billingMethod: data.billingMethod === 'natcash' ? 'natcash' : 'moncash',
        billingStatus: data.billingStatus ?? 'trial',
        moncashPhone: data.moncashPhone,
        natcashPhone: data.natcashPhone,
      },
      create: {
        id: data.id || 'biz_01',
        name: data.name || 'Mon Entreprise Haïti',
        legalName: data.legalName || 'Mon Entreprise S.A.',
        slug: data.slug || 'mon-entreprise',
        tagline: data.tagline || '',
        description: data.description || '',
        category: data.category || 'Commerce',
        logo: data.logo || '',
        coverImage: data.coverImage || '',
        email: data.email || '',
        phone: data.phone || '',
        whatsapp: data.whatsapp || '',
        websiteUrl: data.websiteUrl || '',
        customDomain: data.customDomain,
        address: data.address || '',
        city: data.city || '',
        commune: data.commune || '',
        department: data.department || '',
        openingHours: JSON.stringify(data.openingHours || {}),
        socialLinks: JSON.stringify(data.socialLinks || {}),
        completionPercentage: data.completionPercentage ?? 80,
        isVerified: data.isVerified ?? true,
        communityScore: data.communityScore ?? 0,
        plan: data.plan ?? 'premium',
        billingMethod: data.billingMethod === 'natcash' ? 'natcash' : 'moncash',
        billingStatus: data.billingStatus ?? 'trial',
        moncashPhone: data.moncashPhone,
        natcashPhone: data.natcashPhone,
      },
    });

    return NextResponse.json({
      ...updated,
      openingHours: JSON.parse(updated.openingHours),
      socialLinks: JSON.parse(updated.socialLinks),
    });
  } catch (error) {
    console.error('Error updating business profile:', error);
    return NextResponse.json({ error: 'Failed to update business profile' }, { status: 500 });
  }
}
