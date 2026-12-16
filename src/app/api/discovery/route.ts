import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { businessProfileToDiscovery, DiscoveryBusiness } from '@/data/discoveryData';

export async function GET() {
  try {
    const allProfiles = await prisma.businessProfile.findMany({
      orderBy: { updatedAt: 'desc' },
    });

    if (allProfiles.length > 0) {
      // Optional catalog/site data must never hide a business profile from the directory.
      const [allProducts, allWebsites] = await Promise.all([
        prisma.product.findMany().catch((error) => {
          console.error('Could not load discovery products:', error);
          return [];
        }),
        prisma.websiteConfig.findMany().catch((error) => {
          console.error('Could not load discovery websites:', error);
          return [];
        }),
      ]);

      const formatted: DiscoveryBusiness[] = allProfiles.map((p) => {
        const matchingWebsite = allWebsites.find((w) => w.businessId === p.id || w.id === p.id);
        const businessProducts = allProducts.filter((prod) => prod.businessId === p.id);
        let parsedOpeningHours: any = p.openingHours;
        let parsedSocialLinks: any = p.socialLinks;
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

        return businessProfileToDiscovery(
          {
            ...p,
            openingHours: parsedOpeningHours,
            socialLinks: parsedSocialLinks,
          } as any,
          businessProducts as any,
          matchingWebsite as any
        );
      });

      return NextResponse.json(formatted);
    }

    // Older account registrations may already exist only in the discovery table.
    const directoryEntries = await prisma.discoveryBusiness.findMany({
      include: { topProducts: true, services: true },
    });
    const parseStringArray = (value: string): string[] => {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
      } catch {
        return [];
      }
    };

    return NextResponse.json(directoryEntries.map((entry) => ({
      ...entry,
      subcategories: parseStringArray(entry.subcategories),
      brands: parseStringArray(entry.brands),
      tags: parseStringArray(entry.tags),
      size: entry.size as DiscoveryBusiness['size'],
    })));
  } catch (error) {
    console.error('Error fetching discovery businesses:', error);
    return NextResponse.json(
      { error: 'Impossible de charger les entreprises. Vérifiez la connexion à la base de données.' },
      { status: 500 }
    );
  }
}

