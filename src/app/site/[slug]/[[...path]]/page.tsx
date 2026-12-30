'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { Product, WebsiteConfig, WebsitePage } from '../../../../types';
import { StorefrontCanvas } from '../../../../components/website-builder/StorefrontCanvas';

type PublicStore = {
  business: { id: string; name: string; slug: string; logo: string; description: string; phone: string; email?: string; whatsapp: string; address: string; commune: string; department: string; category: string; socialLinks: Record<string, string> };
  config: WebsiteConfig;
  products: Pick<Product, 'id' | 'name' | 'price' | 'salePrice' | 'images' | 'stock'>[];
};

export default function PublicStorePage() {
  const params = useParams<{ slug: string; path?: string[] }>();
  const slug = params.slug;
  const path = params.path?.join('/') || '';
  const [store, setStore] = useState<PublicStore | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/store/${encodeURIComponent(slug)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Boutique indisponible.');
        return data as PublicStore;
      })
      .then((data) => { if (!cancelled) setStore(data); })
      .catch((reason: Error) => { if (!cancelled) setError(reason.message); });
    return () => { cancelled = true; };
  }, [slug]);

  const page = useMemo<WebsitePage | undefined>(() => {
    if (!store) return undefined;
    const pages = store.config.pages || [];
    const requestedPage = pages.find((item) => item.slug.replace(/^\//, '') === path);
    if (requestedPage) return requestedPage;
    if (path.toLowerCase() === 'boutique') {
      return {
        id: 'catalog',
        title: 'Boutique',
        slug: '/boutique',
        sections: [{ id: 'catalog-products', type: 'featured_products', title: 'Tous nos produits', subtitle: 'Découvrez l’ensemble de notre catalogue.', isVisible: true, order: 1 }],
      };
    }
    return pages.find((item) => item.id === 'home') || pages[0] || {
      id: 'home', title: 'Accueil', slug: '/', sections: store.config.sections || [],
    };
  }, [store, path]);

  if (error) return <main className="min-h-screen flex items-center justify-center bg-white p-6 text-center"><div><h1 className="text-2xl font-bold text-slate-900">Boutique indisponible</h1><p className="mt-2 text-slate-600">{error}</p></div></main>;
  if (!store || !page) return <main className="min-h-screen flex items-center justify-center bg-white text-slate-500">Chargement de la boutique…</main>;

  return <StorefrontCanvas business={store.business} config={store.config} page={page} products={store.products} />;
}
