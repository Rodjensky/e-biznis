import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initialWebsiteConfig } from '@/data/initialData';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      name,
      legalName,
      tagline,
      description,
      category,
      commune,
      department = 'Ouest',
      address,
      phone,
      whatsapp,
      email,
      password,
      slug,
      websiteUrl,
      plan = 'standard',
      billingMethod = 'moncash',
      moncashPhone,
      natcashPhone,
      logo = '',
    } = data;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Le nom de l'entreprise et l'email sont obligatoires." },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const rawSlug = slug || name;
    const finalSlug =
      rawSlug
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'entreprise';
    const storeDomain = process.env.STORE_DOMAIN || 'ebiznis.ht';
    const finalWebsiteUrl = websiteUrl || `https://${finalSlug}.${storeDomain}`;
    const finalPhone = phone || '+509 3800-0000';
    const finalWhatsapp = whatsapp || finalPhone;
    const normalizedBillingMethod = billingMethod === 'natcash' ? 'natcash' : 'moncash';
    const finalMoncashPhone = moncashPhone || (normalizedBillingMethod === 'moncash' ? finalPhone : null);
    const finalNatcashPhone = natcashPhone || (normalizedBillingMethod === 'natcash' ? finalPhone : null);

    // Reuse existing businessId if this email already registered, preventing duplicate BusinessProfile rows
    const existingUser = await prisma.userAccount.findUnique({
      where: { email: cleanEmail },
    });
    const existingSlug = await prisma.businessProfile.findFirst({ where: { slug: finalSlug } });
    if (existingSlug && existingSlug.id !== existingUser?.businessId) {
      return NextResponse.json({ error: 'Ce nom de boutique est déjà utilisé. Choisissez une autre adresse.' }, { status: 409 });
    }
    const bizId =
      existingUser?.businessId ||
      `biz_${finalSlug.replace(/[^a-z0-9]/g, '_')}_${Date.now().toString().slice(-4)}`;

    // 1. Create or update the user account
    const userAccount = await prisma.userAccount.upsert({
      where: { email: cleanEmail },
      update: {
        password: password || 'ebiznis2026',
        name,
        businessId: bizId,
      },
      create: {
        email: cleanEmail,
        password: password || 'ebiznis2026',
        name,
        businessId: bizId,
        role: 'owner',
      },
    });

    // 2. Create or update the BusinessProfile
    const business = await prisma.businessProfile.upsert({
      where: { id: bizId },
      update: {
        name,
        legalName: legalName || `${name} S.A.`,
        slug: finalSlug,
        tagline: tagline || `Entreprise certifiée sur le réseau e-biznis Haïti`,
        description: description || `Espace commercial et professionnel de ${name} en Haïti.`,
        category: category || 'Technologie & Électronique',
        logo: logo || '',
        coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
        email: cleanEmail,
        phone: finalPhone,
        whatsapp: finalWhatsapp,
        websiteUrl: finalWebsiteUrl,
        address: address || `${commune || 'Pétion-Ville'}, Haïti`,
        city: commune || 'Pétion-Ville',
        commune: commune || 'Pétion-Ville',
        department: department || 'Ouest',
        openingHours: JSON.stringify({
          'Lun - Ven': '08:30 - 17:30',
          Samedi: '09:00 - 14:00',
          Dimanche: 'Fermé',
        }),
        socialLinks: JSON.stringify({
          facebook: 'https://facebook.com',
          instagram: 'https://instagram.com',
        }),
        completionPercentage: 95,
        isVerified: true,
        communityScore: 100,
        plan: plan || 'standard',
        billingMethod: normalizedBillingMethod,
        billingStatus: 'trial',
        moncashPhone: finalMoncashPhone,
        natcashPhone: finalNatcashPhone,
      },
      create: {
        id: bizId,
        name,
        legalName: legalName || `${name} S.A.`,
        slug: finalSlug,
        tagline: tagline || `Entreprise certifiée sur le réseau e-biznis Haïti`,
        description: description || `Espace commercial et professionnel de ${name} en Haïti.`,
        category: category || 'Technologie & Électronique',
        logo: logo || '',
        coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
        email: cleanEmail,
        phone: finalPhone,
        whatsapp: finalWhatsapp,
        websiteUrl: finalWebsiteUrl,
        address: address || `${commune || 'Pétion-Ville'}, Haïti`,
        city: commune || 'Pétion-Ville',
        commune: commune || 'Pétion-Ville',
        department: department || 'Ouest',
        openingHours: JSON.stringify({
          'Lun - Ven': '08:30 - 17:30',
          Samedi: '09:00 - 14:00',
          Dimanche: 'Fermé',
        }),
        socialLinks: JSON.stringify({
          facebook: 'https://facebook.com',
          instagram: 'https://instagram.com',
        }),
        completionPercentage: 95,
        isVerified: true,
        communityScore: 100,
        plan: plan || 'standard',
        billingMethod: normalizedBillingMethod,
        billingStatus: 'trial',
        moncashPhone: finalMoncashPhone,
        natcashPhone: finalNatcashPhone,
      },
    });

    // 3. Register in Discovery directory for instant public visibility
    try {
      const discId = `disc_${bizId}`;
      await prisma.discoveryBusiness.upsert({
        where: { id: discId },
        update: {
          name,
          slug: finalSlug,
          category: category || 'Commerce',
          subcategories: JSON.stringify([category || 'Commerce', 'Services']),
          brands: JSON.stringify([name]),
          tagline: tagline || 'Commerce certifié e-biznis',
          description: description || `Boutique et services professionnels de ${name}`,
          rating: 5.0,
          reviewsCount: 1,
          score: 950,
          isVerified: true,
          department: department || 'Ouest',
          commune: commune || 'Pétion-Ville',
          address: address || `${commune || 'Pétion-Ville'}, Haïti`,
          openingHours: '08:30 - 17:30',
          phone: finalPhone,
          whatsapp: finalWhatsapp,
          website: finalWebsiteUrl,
          logo: logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop',
          coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
        },
        create: {
          id: discId,
          name,
          slug: finalSlug,
          category: category || 'Commerce',
          subcategories: JSON.stringify([category || 'Commerce', 'Services']),
          brands: JSON.stringify([name]),
          tagline: tagline || 'Commerce certifié e-biznis',
          description: description || `Boutique et services professionnels de ${name}`,
          rating: 5.0,
          reviewsCount: 1,
          score: 950,
          isVerified: true,
          department: department || 'Ouest',
          commune: commune || 'Pétion-Ville',
          address: address || `${commune || 'Pétion-Ville'}, Haïti`,
          openingHours: '08:30 - 17:30',
          phone: finalPhone,
          whatsapp: finalWhatsapp,
          website: finalWebsiteUrl,
          logo: logo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop',
          coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=400&fit=crop',
        },
      });
    } catch (discErr) {
      console.warn('Could not register in discovery business list:', discErr);
    }

    // 4. Create isolated default Location, Owner Employee, and WebsiteConfig for this tenant
    const defaultLocId = `loc_${bizId}`;
    const defaultCommune = commune || 'Pétion-Ville';
    const defaultAddress = address || `${defaultCommune}, Haïti`;

    const defaultLocation = await prisma.location.upsert({
      where: { id: defaultLocId },
      update: {
        businessId: bizId,
        name: `Boutique Principale — ${defaultCommune}`,
        address: defaultAddress,
        commune: defaultCommune,
        phone: finalPhone,
        managerName: name,
      },
      create: {
        id: defaultLocId,
        businessId: bizId,
        name: `Boutique Principale — ${defaultCommune}`,
        type: 'store',
        address: defaultAddress,
        commune: defaultCommune,
        phone: finalPhone,
        managerName: name,
        isActive: true,
        stockCount: 0,
      },
    });

    await prisma.employee.upsert({
      where: { id: `emp_${bizId}` },
      update: {
        businessId: bizId,
        name,
        email: cleanEmail,
        phone: finalPhone,
        assignedLocationId: defaultLocId,
      },
      create: {
        id: `emp_${bizId}`,
        businessId: bizId,
        name,
        email: cleanEmail,
        phone: finalPhone,
        role: 'owner',
        assignedLocationId: defaultLocId,
        status: 'active',
        lastActive: 'En ligne maintenant',
        avatar: logo || null,
      },
    });

    await prisma.websiteConfig.upsert({
      where: { id: bizId },
      update: {
        businessId: bizId,
        siteName: name,
        subdomain: finalSlug,
      },
      create: {
        id: bizId,
        businessId: bizId,
        published: false,
        siteName: name,
        subdomain: finalSlug,
        customDomain: null,
        theme: JSON.stringify(initialWebsiteConfig.theme),
        header: JSON.stringify({
          ...initialWebsiteConfig.header,
          logo: logo || initialWebsiteConfig.header.logo,
          showPosButton: (plan || 'standard') !== 'basic',
        }),
        sections: JSON.stringify(initialWebsiteConfig.sections),
        footer: JSON.stringify({
          ...initialWebsiteConfig.footer,
          contactEmail: cleanEmail,
          contactPhone: finalPhone,
          address: defaultAddress,
        }),
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: userAccount.id,
        email: userAccount.email,
        name: userAccount.name,
        role: userAccount.role,
      },
      business: {
        ...business,
        openingHours: JSON.parse(business.openingHours),
        socialLinks: JSON.parse(business.socialLinks),
      },
      location: defaultLocation,
    });
  } catch (error) {
    console.error('Error in account registration:', error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'enregistrement." },
      { status: 500 }
    );
  }
}
