import { PrismaClient } from '@prisma/client';
import { initialBusiness, initialLocations, initialProducts, initialStockMovements, initialDeliveries, initialEmployees, initialWebsiteConfig } from '../src/data/initialData';
import { mockDiscoveryBusinesses } from '../src/data/discoveryData';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Supabase PostgreSQL database with Prisma...');

  // 1. Seed Business Profile
  await prisma.businessProfile.upsert({
    where: { id: initialBusiness.id },
    update: {
      name: initialBusiness.name,
      legalName: initialBusiness.legalName,
      slug: initialBusiness.slug,
      tagline: initialBusiness.tagline,
      description: initialBusiness.description,
      category: initialBusiness.category,
      logo: initialBusiness.logo,
      coverImage: initialBusiness.coverImage,
      email: initialBusiness.email,
      phone: initialBusiness.phone,
      whatsapp: initialBusiness.whatsapp,
      websiteUrl: initialBusiness.websiteUrl,
      customDomain: initialBusiness.customDomain,
      address: initialBusiness.address,
      city: initialBusiness.city,
      commune: initialBusiness.commune,
      department: initialBusiness.department,
      openingHours: JSON.stringify(initialBusiness.openingHours),
      socialLinks: JSON.stringify(initialBusiness.socialLinks),
      completionPercentage: initialBusiness.completionPercentage,
      isVerified: initialBusiness.isVerified,
      communityScore: initialBusiness.communityScore,
      plan: initialBusiness.plan,
      moncashPhone: initialBusiness.moncashPhone,
      natcashPhone: initialBusiness.natcashPhone,
    },
    create: {
      id: initialBusiness.id,
      name: initialBusiness.name,
      legalName: initialBusiness.legalName,
      slug: initialBusiness.slug,
      tagline: initialBusiness.tagline,
      description: initialBusiness.description,
      category: initialBusiness.category,
      logo: initialBusiness.logo,
      coverImage: initialBusiness.coverImage,
      email: initialBusiness.email,
      phone: initialBusiness.phone,
      whatsapp: initialBusiness.whatsapp,
      websiteUrl: initialBusiness.websiteUrl,
      customDomain: initialBusiness.customDomain,
      address: initialBusiness.address,
      city: initialBusiness.city,
      commune: initialBusiness.commune,
      department: initialBusiness.department,
      openingHours: JSON.stringify(initialBusiness.openingHours),
      socialLinks: JSON.stringify(initialBusiness.socialLinks),
      completionPercentage: initialBusiness.completionPercentage,
      isVerified: initialBusiness.isVerified,
      communityScore: initialBusiness.communityScore,
      plan: initialBusiness.plan,
      moncashPhone: initialBusiness.moncashPhone,
      natcashPhone: initialBusiness.natcashPhone,
    },
  });

  // 2. Seed Locations
  for (const loc of initialLocations) {
    await prisma.location.upsert({
      where: { id: loc.id },
      update: {
        name: loc.name,
        type: loc.type,
        address: loc.address,
        commune: loc.commune,
        phone: loc.phone,
        managerName: loc.managerName,
        isActive: loc.isActive,
        stockCount: loc.stockCount ?? 0,
      },
      create: {
        id: loc.id,
        name: loc.name,
        type: loc.type,
        address: loc.address,
        commune: loc.commune,
        phone: loc.phone,
        managerName: loc.managerName,
        isActive: loc.isActive,
        stockCount: loc.stockCount ?? 0,
      },
    });
  }

  // 3. Seed Products
  for (const prod of initialProducts) {
    await prisma.product.upsert({
      where: { id: prod.id },
      update: {
        name: prod.name,
        slug: prod.slug,
        sku: prod.sku,
        barcode: prod.barcode,
        description: prod.description,
        category: prod.category,
        brand: prod.brand,
        price: prod.price,
        salePrice: prod.salePrice,
        cost: prod.cost,
        stock: prod.stock,
        minStockAlert: prod.minStockAlert,
        images: JSON.stringify(prod.images),
        weight: prod.weight,
        dimensions: prod.dimensions,
        status: prod.status,
        channels: JSON.stringify(prod.channels),
        locationStocks: JSON.stringify(prod.locationStocks),
        totalSold: prod.totalSold,
      },
      create: {
        id: prod.id,
        name: prod.name,
        slug: prod.slug,
        sku: prod.sku,
        barcode: prod.barcode,
        description: prod.description,
        category: prod.category,
        brand: prod.brand,
        price: prod.price,
        salePrice: prod.salePrice,
        cost: prod.cost,
        stock: prod.stock,
        minStockAlert: prod.minStockAlert,
        images: JSON.stringify(prod.images),
        weight: prod.weight,
        dimensions: prod.dimensions,
        status: prod.status,
        channels: JSON.stringify(prod.channels),
        locationStocks: JSON.stringify(prod.locationStocks),
        totalSold: prod.totalSold,
      },
    });
  }

  // 4. Seed Stock Movements
  for (const mov of initialStockMovements) {
    await prisma.stockMovement.upsert({
      where: { id: mov.id },
      update: {
        productId: mov.productId,
        productName: mov.productName,
        type: mov.type,
        quantity: mov.quantity,
        previousStock: mov.previousStock,
        newStock: mov.newStock,
        sourceLocation: mov.sourceLocation,
        targetLocation: mov.targetLocation,
        reference: mov.reference,
        performedBy: mov.performedBy,
        timestamp: new Date(mov.timestamp),
        reason: mov.reason,
      },
      create: {
        id: mov.id,
        productId: mov.productId,
        productName: mov.productName,
        type: mov.type,
        quantity: mov.quantity,
        previousStock: mov.previousStock,
        newStock: mov.newStock,
        sourceLocation: mov.sourceLocation,
        targetLocation: mov.targetLocation,
        reference: mov.reference,
        performedBy: mov.performedBy,
        timestamp: new Date(mov.timestamp),
        reason: mov.reason,
      },
    });
  }

  // 5. Seed Deliveries
  for (const del of initialDeliveries) {
    await prisma.deliveryMission.upsert({
      where: { id: del.id },
      update: {
        orderId: del.orderId,
        orderNumber: del.orderNumber,
        customerName: del.customerName,
        customerPhone: del.customerPhone,
        address: del.address,
        commune: del.commune,
        driverId: del.driverId,
        driverName: del.driverName,
        driverPhone: del.driverPhone,
        status: del.status,
        deliveryFee: del.deliveryFee,
        deliveryType: del.deliveryType,
        pickupLocation: del.pickupLocation,
        relayPointName: del.relayPointName,
        estimatedDeliveryTime: del.estimatedDeliveryTime,
        notes: del.notes,
      },
      create: {
        id: del.id,
        orderId: del.orderId,
        orderNumber: del.orderNumber,
        customerName: del.customerName,
        customerPhone: del.customerPhone,
        address: del.address,
        commune: del.commune,
        driverId: del.driverId,
        driverName: del.driverName,
        driverPhone: del.driverPhone,
        status: del.status,
        deliveryFee: del.deliveryFee,
        deliveryType: del.deliveryType,
        pickupLocation: del.pickupLocation,
        relayPointName: del.relayPointName,
        estimatedDeliveryTime: del.estimatedDeliveryTime,
        notes: del.notes,
      },
    });
  }

  // 6. Seed Employees
  for (const emp of initialEmployees) {
    await prisma.employee.upsert({
      where: { id: emp.id },
      update: {
        name: emp.name,
        email: emp.email,
        phone: emp.phone,
        role: emp.role,
        assignedLocationId: emp.assignedLocationId,
        status: emp.status,
        lastActive: emp.lastActive,
        avatar: emp.avatar,
      },
      create: {
        id: emp.id,
        name: emp.name,
        email: emp.email,
        phone: emp.phone,
        role: emp.role,
        assignedLocationId: emp.assignedLocationId,
        status: emp.status,
        lastActive: emp.lastActive,
        avatar: emp.avatar,
      },
    });
  }

  // 7. Seed Website Config
  await prisma.websiteConfig.upsert({
    where: { id: 'default' },
    update: {
      published: initialWebsiteConfig.published,
      siteName: initialWebsiteConfig.siteName,
      subdomain: initialWebsiteConfig.subdomain,
      customDomain: initialWebsiteConfig.customDomain,
      theme: JSON.stringify(initialWebsiteConfig.theme),
      header: JSON.stringify(initialWebsiteConfig.header),
      sections: JSON.stringify(initialWebsiteConfig.sections),
      footer: JSON.stringify(initialWebsiteConfig.footer),
    },
    create: {
      id: 'default',
      published: initialWebsiteConfig.published,
      siteName: initialWebsiteConfig.siteName,
      subdomain: initialWebsiteConfig.subdomain,
      customDomain: initialWebsiteConfig.customDomain,
      theme: JSON.stringify(initialWebsiteConfig.theme),
      header: JSON.stringify(initialWebsiteConfig.header),
      sections: JSON.stringify(initialWebsiteConfig.sections),
      footer: JSON.stringify(initialWebsiteConfig.footer),
    },
  });

  // 8. Seed Discovery Businesses
  for (const b of mockDiscoveryBusinesses) {
    await prisma.discoveryBusiness.upsert({
      where: { id: b.id },
      update: {
        name: b.name,
        slug: b.slug,
        category: b.category,
        subcategories: JSON.stringify(b.subcategories),
        brands: JSON.stringify(b.brands),
        tagline: b.tagline,
        description: b.description,
        rating: b.rating,
        reviewsCount: b.reviewsCount,
        score: b.score,
        isVerified: b.isVerified,
        department: b.department || 'Ouest',
        commune: b.commune,
        address: b.address,
        openingHours: b.openingHours,
        phone: b.phone,
        whatsapp: b.whatsapp,
        website: b.website,
        logo: b.logo,
        coverImage: b.coverImage,
        latitude: b.latitude,
        longitude: b.longitude,
        productsCount: b.productsCount,
        size: b.size || 'PME',
        tags: JSON.stringify(b.tags || []),
      },
      create: {
        id: b.id,
        name: b.name,
        slug: b.slug,
        category: b.category,
        subcategories: JSON.stringify(b.subcategories),
        brands: JSON.stringify(b.brands),
        tagline: b.tagline,
        description: b.description,
        rating: b.rating,
        reviewsCount: b.reviewsCount,
        score: b.score,
        isVerified: b.isVerified,
        department: b.department || 'Ouest',
        commune: b.commune,
        address: b.address,
        openingHours: b.openingHours,
        phone: b.phone,
        whatsapp: b.whatsapp,
        website: b.website,
        logo: b.logo,
        coverImage: b.coverImage,
        latitude: b.latitude,
        longitude: b.longitude,
        productsCount: b.productsCount,
        size: b.size || 'PME',
        tags: JSON.stringify(b.tags || []),
      },
    });

    // Seed top products
    if (b.topProducts) {
      for (const p of b.topProducts) {
        await prisma.discoveryProduct.upsert({
          where: { id: p.id },
          update: {
            businessId: b.id,
            name: p.name,
            price: p.price,
            category: p.category,
            brand: p.brand,
            image: p.image,
            inStock: p.inStock,
            rating: p.rating,
          },
          create: {
            id: p.id,
            businessId: b.id,
            name: p.name,
            price: p.price,
            category: p.category,
            brand: p.brand,
            image: p.image,
            inStock: p.inStock,
            rating: p.rating,
          },
        });
      }
    }

    // Seed services
    if (b.services) {
      for (const s of b.services) {
        await prisma.discoveryService.upsert({
          where: { id: s.id },
          update: {
            businessId: b.id,
            name: s.name,
            description: s.description,
            priceStartingAt: s.priceStartingAt,
          },
          create: {
            id: s.id,
            businessId: b.id,
            name: s.name,
            description: s.description,
            priceStartingAt: s.priceStartingAt,
          },
        });
      }
    }
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
