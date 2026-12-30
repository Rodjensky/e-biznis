'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { BusinessProfile, Product, WebsiteConfig, WebsitePage, WebsiteSection, WebsiteViewport } from '../../types';
import { PaymentMethodIcon, paymentMethodLabel } from '../common/PaymentMethodIcon';

type StoreBusiness = Pick<BusinessProfile, 'id' | 'name' | 'slug' | 'logo' | 'description' | 'phone' | 'whatsapp' | 'commune' | 'department' | 'category' | 'address' | 'socialLinks'> & { email?: string };
type StoreProduct = Pick<Product, 'id' | 'name' | 'price' | 'salePrice' | 'images' | 'stock'> & { sku?: string };
type CartLine = { product: StoreProduct; quantity: number };

const SocialIcon: React.FC<{ network: 'facebook' | 'instagram' | 'twitter' | 'linkedin' | 'tiktok' }> = ({ network }) => {
  if (network === 'facebook') return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.6V10H7v3h2.8v8h3.7Z" /></svg>;
  if (network === 'instagram') return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current stroke-2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" className="fill-current stroke-none" /></svg>;
  if (network === 'tiktok') return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current"><path d="M19.2 8.2a7 7 0 0 1-4.1-1.4v8.1a5.8 5.8 0 1 1-5-5.7v3a2.8 2.8 0 1 0 2 2.7V3h3a4.2 4.2 0 0 0 4.1 3.1v2.1Z" /></svg>;
  if (network === 'linkedin') return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current"><path d="M5.2 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3V10Zm5 0h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.5V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3V10Z" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current"><path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.5 21H3.4l7.3-8.4L2.8 3h6.5l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19Z" /></svg>;
};

const StorefrontContactForm: React.FC<{ business: StoreBusiness; section: WebsiteSection; whatsapp: string; disabled: boolean; primary: string; buttonRadius: string }> = ({ business, section, whatsapp, disabled, primary, buttonRadius }) => {
  const [status, setStatus] = useState('');
  const fields = section.customSettings?.contactFields || {};
  const showName = fields.name !== false;
  const showPhone = fields.phone !== false;
  const showEmail = fields.email === true;
  const showMessage = fields.message !== false;

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (disabled) return;
    const values = new FormData(event.currentTarget);
    const message = [
      `Contact — ${business.name}`,
      showName && `Nom: ${values.get('name') || ''}`,
      showPhone && `Téléphone: ${values.get('phone') || ''}`,
      showEmail && `Email: ${values.get('email') || ''}`,
      showMessage && `Message: ${values.get('message') || ''}`,
    ].filter(Boolean).join('\n');
    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      setStatus('Votre application WhatsApp va s’ouvrir avec le message prêt à envoyer.');
    } else if (business.email) {
      window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(`Contact — ${business.name}`)}&body=${encodeURIComponent(message)}`;
    } else {
      setStatus('Aucun moyen de contact n’est configuré pour cette entreprise.');
    }
  };

  return <form onSubmit={submit} onClick={(event) => disabled && event.stopPropagation()} className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
    {showName && <label className="text-sm font-medium text-slate-700">Nom<input name="name" required disabled={disabled} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 disabled:bg-slate-50" /></label>}
    {showPhone && <label className="text-sm font-medium text-slate-700">Téléphone<input name="phone" type="tel" required disabled={disabled} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 disabled:bg-slate-50" /></label>}
    {showEmail && <label className="text-sm font-medium text-slate-700 sm:col-span-2">Email<input name="email" type="email" required disabled={disabled} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 disabled:bg-slate-50" /></label>}
    {showMessage && <label className="text-sm font-medium text-slate-700 sm:col-span-2">Message<textarea name="message" rows={4} required disabled={disabled} className="mt-1 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500 disabled:bg-slate-50" /></label>}
    {section.buttonVisible !== false && <button type="submit" disabled={disabled} className="px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:justify-self-start" style={{ backgroundColor: section.buttonColor || primary, borderRadius: buttonRadius }}>{section.buttonText || 'Envoyer le message'}</button>}
    {status && <p role="status" className="text-sm text-slate-600 sm:col-span-2">{status}</p>}
  </form>;
};

interface StorefrontCanvasProps {
  business: StoreBusiness;
  config: WebsiteConfig;
  page: WebsitePage;
  products: StoreProduct[];
  viewport?: WebsiteViewport;
  editor?: boolean;
  previewMode?: boolean;
  publicBasePath?: string;
  selectedSectionId?: string;
  selectedFooter?: boolean;
  onSelectSection?: (id: string) => void;
  onSelectFooter?: () => void;
  onSelectPage?: (id: string) => void;
  onReorderFeaturedProducts?: (sectionId: string, productIds: string[]) => void;
  onUpdateSectionFields?: (sectionId: string, updates: Partial<WebsiteSection>) => void;
}

export const StorefrontCanvas: React.FC<StorefrontCanvasProps> = ({ business, config, page, products, viewport = 'desktop', editor = false, previewMode = false, publicBasePath, selectedSectionId, selectedFooter = false, onSelectSection, onSelectFooter, onSelectPage, onReorderFeaturedProducts, onUpdateSectionFields }) => {
  const visibleProducts = products.filter((product) => product.stock > 0);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const footerRef = useRef<HTMLElement>(null);
  const draggedProductIdRef = useRef<string | null>(null);
  const draggedTextRef = useRef<{ section: WebsiteSection; pointerId: number; startClientX: number; startClientY: number; startX: number; startY: number; travelX: number; travelY: number; x: number; y: number } | null>(null);
  const draggedServicesRef = useRef<{ section: WebsiteSection; pointerId: number; startClientX: number; startClientY: number; startX: number; startY: number; travelX: number; x: number; y: number } | null>(null);
  const [draggedTextPosition, setDraggedTextPosition] = useState<{ sectionId: string; x: number; y: number } | null>(null);
  const [draggedServicesPosition, setDraggedServicesPosition] = useState<{ sectionId: string; x: number; y: number } | null>(null);
  const [heroSlideIndexes, setHeroSlideIndexes] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const isHomepage = page.id === 'home' || page.slug === '/';
  useEffect(() => {
    if (editor || !isHomepage) return;
    const timers = (page.sections || []).filter((section) => section.type === 'hero' && section.customSettings?.heroCarouselEnabled !== false && (section.images?.length || 0) > 1).map((section) => {
      const intervalSeconds = Math.min(12, Math.max(2, Number(section.customSettings?.heroCarouselInterval) || 5));
      return window.setInterval(() => setHeroSlideIndexes((previous) => ({ ...previous, [section.id]: ((previous[section.id] || 0) + 1) % (section.images?.length || 1) })), intervalSeconds * 1000);
    });
    return () => timers.forEach((timer) => window.clearInterval(timer));
  }, [page.sections, editor, isHomepage]);

  useEffect(() => {
    if (editor && selectedFooter) footerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [editor, selectedFooter]);

  useEffect(() => {
    if (editor || !searchParams) return;
    const productId = searchParams.get('product');
    if (productId) {
      const product = visibleProducts.find((item) => item.id === productId);
      if (product) setSelectedProduct(product);
    }
  }, [editor, products, searchParams]);

  const startTextDrag = (event: React.PointerEvent<HTMLDivElement>, section: WebsiteSection, x: number, y: number) => {
    if (!editor) return;
    const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!bounds) return;
    event.preventDefault();
    event.stopPropagation();
    onSelectSection?.(section.id);
    draggedTextRef.current = { section, pointerId: event.pointerId, startClientX: event.clientX, startClientY: event.clientY, startX: x, startY: y, travelX: Math.max(1, bounds.width - event.currentTarget.offsetWidth), travelY: Math.max(1, bounds.height - event.currentTarget.offsetHeight), x, y };
    setDraggedTextPosition({ sectionId: section.id, x, y });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveTextDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = draggedTextRef.current;
    if (!editor || !drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    drag.x = Math.min(100, Math.max(0, drag.startX + ((event.clientX - drag.startClientX) / drag.travelX) * 100));
    drag.y = Math.min(100, Math.max(0, drag.startY + ((event.clientY - drag.startClientY) / drag.travelY) * 100));
    setDraggedTextPosition({ sectionId: drag.section.id, x: drag.x, y: drag.y });
  };

  const endTextDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = draggedTextRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const responsiveSettings = drag.section.responsiveSettings || {};
    onUpdateSectionFields?.(drag.section.id, {
      responsiveSettings: {
        ...responsiveSettings,
        [viewport]: { ...responsiveSettings[viewport], textPositionX: Math.round(drag.x), textPositionY: Math.round(drag.y) },
      },
    });
    draggedTextRef.current = null;
    setDraggedTextPosition(null);
  };

  const startServicesDrag = (event: React.PointerEvent<HTMLDivElement>, section: WebsiteSection, x: number, y: number) => {
    if (!editor) return;
    const bounds = event.currentTarget.parentElement?.getBoundingClientRect();
    if (!bounds) return;
    event.preventDefault();
    event.stopPropagation();
    onSelectSection?.(section.id);
    draggedServicesRef.current = { section, pointerId: event.pointerId, startClientX: event.clientX, startClientY: event.clientY, startX: x, startY: y, travelX: Math.max(1, bounds.width - event.currentTarget.offsetWidth), x, y };
    setDraggedServicesPosition({ sectionId: section.id, x, y });
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveServicesDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = draggedServicesRef.current;
    if (!editor || !drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    drag.x = Math.min(100, Math.max(0, drag.startX + ((event.clientX - drag.startClientX) / drag.travelX) * 100));
    drag.y = Math.min(100, Math.max(0, drag.startY + (event.clientY - drag.startClientY) / 1.2));
    setDraggedServicesPosition({ sectionId: drag.section.id, x: drag.x, y: drag.y });
  };

  const endServicesDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = draggedServicesRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const responsiveSettings = drag.section.responsiveSettings || {};
    onUpdateSectionFields?.(drag.section.id, {
      responsiveSettings: { ...responsiveSettings, [viewport]: { ...responsiveSettings[viewport], servicesPositionX: Math.round(drag.x), servicesPositionY: Math.round(drag.y) } },
    });
    draggedServicesRef.current = null;
    setDraggedServicesPosition(null);
  };

  const getTextPosition = (section: WebsiteSection, x: number, y: number) =>
    draggedTextPosition?.sectionId === section.id
      ? { x: draggedTextPosition.x, y: draggedTextPosition.y }
      : { x, y };
  const visibleSections = [...(page.sections || [])].filter((section) => section.isVisible).sort((a, b) => a.order - b.order);
  const primary = config.theme?.primaryColor || '#00209F';
  const buttonRadius = config.theme?.buttonStyle === 'pill' ? '9999px' : config.theme?.buttonStyle === 'square' ? '0px' : '0.5rem';
  const whatsapp = business.whatsapp?.replace(/[^0-9]/g, '') || business.phone?.replace(/[^0-9]/g, '');
  const storefrontBase = publicBasePath ?? (pathname.startsWith('/site/') ? `/site/${business.slug}` : '');
  const navigationPages = config.pages?.length ? config.pages : [page];
  const footerSocialLinks = {
    facebook: config.footer?.socialLinks?.facebook ?? business.socialLinks?.facebook,
    instagram: config.footer?.socialLinks?.instagram ?? business.socialLinks?.instagram,
    twitter: config.footer?.socialLinks?.twitter ?? business.socialLinks?.twitter,
    linkedin: config.footer?.socialLinks?.linkedin ?? business.socialLinks?.linkedin,
    tiktok: config.footer?.socialLinks?.tiktok ?? business.socialLinks?.tiktok,
  };
  const socialEntries = ([['facebook', 'Facebook'], ['instagram', 'Instagram'], ['twitter', 'X'], ['linkedin', 'LinkedIn'], ['tiktok', 'TikTok']] as const)
    .map(([key, label]) => ({ key, label, url: footerSocialLinks?.[key] }))
    .filter((item) => Boolean(item.url) || (editor && item.key === 'tiktok'));
  const catalogPage = navigationPages.find((item) =>
    item.id !== page.id &&
    /boutique|catalogue|produits|shop/i.test(`${item.title} ${item.slug}`) &&
    item.sections.some((section) => section.type === 'featured_products')
  );
  const servicesPage = navigationPages.find((item) =>
    /service|services/i.test(`${item.title} ${item.slug}`)
  );
  const contactPage = navigationPages.find((item) =>
    /contact|contacter/i.test(`${item.title} ${item.slug}`)
  );
  const isCatalogPage = /boutique|catalogue|produits|shop/i.test(`${page.title} ${page.slug}`);
  const catalogHref = catalogPage
    ? `${storefrontBase}${catalogPage.slug === '/' ? '' : catalogPage.slug}`
    : `${storefrontBase}/boutique`;
  const [cart, setCart] = useState<CartLine[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    if (editor) return;
    const handleProductClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const card = target.closest('article');
      const image = card?.querySelector('img[alt]') as HTMLImageElement | null;
      if (!image) return;
      const product = visibleProducts.find((item) => item.name === image.alt);
      if (product) setSelectedProduct(product);
    };
    document.addEventListener('click', handleProductClick);
    return () => document.removeEventListener('click', handleProductClick);
  }, [editor, previewMode, visibleProducts]);

  useEffect(() => {
    const urls = visibleSections.flatMap((section) => [
      section.imageUrl,
      ...(section.images || []),
    ]).concat(visibleProducts.flatMap((product) => product.images || [])).filter(Boolean) as string[];
    urls.forEach((url) => { const image = new Image(); image.decoding = 'async'; image.src = url; });
  }, [visibleSections, products]);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState('');
  const [checkout, setCheckout] = useState({ name: '', phone: '', address: '', commune: business.commune || '', paymentMethod: 'moncash' });
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const cartTotal = cart.reduce((sum, line) => sum + (line.product.salePrice || line.product.price) * line.quantity, 0);

  const addToCart = (product: StoreProduct) => {
    if (editor || previewMode) return;
    setCart((previous) => {
      const existing = previous.find((line) => line.product.id === product.id);
      return existing
        ? previous.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...previous, { product, quantity: 1 }];
    });
  };

  const submitOrder = async (event: React.FormEvent) => {
    event.preventDefault();
    if (previewMode || !cart.length || isSubmittingOrder) return;
    setIsSubmittingOrder(true);
    try {
      const response = await fetch(`/api/store/${encodeURIComponent(business.slug)}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: checkout.name,
          customerPhone: checkout.phone,
          deliveryAddress: checkout.address,
          deliveryCommune: checkout.commune,
          paymentMethod: checkout.paymentMethod,
          source: 'website',
          deliveryType: 'home',
          subtotal: cartTotal,
          total: cartTotal,
          items: cart.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Commande non enregistrée.');
      setOrderConfirmation(result.orderNumber || 'Commande enregistrée');
      setCart([]);
    } catch (error) {
      setOrderConfirmation(error instanceof Error ? error.message : 'Une erreur est survenue. Réessayez.');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const renderSection = (section: WebsiteSection) => {
    const selected = editor && section.id === selectedSectionId;
    const common = `relative ${editor ? 'cursor-pointer' : ''} ${selected ? 'outline outline-2 outline-offset-[-2px]' : ''}`;
    const select = () => editor && onSelectSection?.(section.id);

    if (section.type === 'hero') {
      const viewportSettings = section.responsiveSettings?.[viewport];
      const heroImages = section.images?.length ? section.images : section.imageUrl ? [section.imageUrl] : [];
      const carouselEnabled = isHomepage && section.customSettings?.heroCarouselEnabled !== false;
      const heroSlideIndex = heroImages.length ? (heroSlideIndexes[section.id] || 0) % heroImages.length : 0;
      const heroImage = carouselEnabled ? heroImages[heroSlideIndex] : section.imageUrl || heroImages[0];
      const buttonPositionX = Math.min(100, Math.max(0, viewportSettings?.buttonPositionX ?? section.buttonPositionX ?? 20));
      const buttonPositionY = Math.min(100, Math.max(0, viewportSettings?.buttonPositionY ?? section.buttonPositionY ?? 80));
      const textPositionX = Math.min(100, Math.max(0, viewportSettings?.textPositionX ?? section.textPositionX ?? 20));
      const textPositionY = Math.min(100, Math.max(0, viewportSettings?.textPositionY ?? section.textPositionY ?? 50));
      const textPosition = getTextPosition(section, textPositionX, textPositionY);
      return <section key={section.id} onClick={select} className={`${common} min-h-[340px] flex items-center bg-cover bg-center px-6 py-14 md:px-14 transition-[background-image]`} style={{ backgroundImage: heroImage ? `linear-gradient(90deg, rgba(10,15,30,.74), rgba(10,15,30,.16)), url("${heroImage}")` : undefined, backgroundColor: heroImage ? undefined : '#f1f5f9', outlineColor: primary }}>
        <div
          className="absolute w-[70%] max-w-2xl space-y-4 overflow-auto"
          onPointerDown={(event) => startTextDrag(event, section, textPosition.x, textPosition.y)}
          onPointerMove={moveTextDrag}
          onPointerUp={endTextDrag}
          onPointerCancel={endTextDrag}
          title={editor ? 'Glisser pour déplacer ce texte' : undefined}
          style={{ left: `${textPosition.x}%`, top: `${textPosition.y}%`, transform: `translate(-${textPosition.x}%, -${textPosition.y}%)`, maxHeight: '70%', textAlign: section.textAlign || 'left', cursor: editor ? 'move' : undefined, touchAction: editor ? 'none' : undefined }}
        >
          <h1 className={`text-3xl md:text-5xl font-bold leading-tight ${section.imageUrl ? 'text-white' : 'text-slate-950'}`}>{section.title || business.name}</h1>
          {section.subtitle && section.subtitleVisible !== false && <p className={`text-base md:text-lg leading-relaxed ${section.imageUrl ? 'text-white/90' : 'text-slate-600'}`}>{section.subtitle}</p>}
        </div>
        {whatsapp && section.buttonVisible !== false && <a
          href={section.buttonLink || `https://wa.me/${whatsapp}`}
          onClick={(event) => editor && event.preventDefault()}
          className="absolute inline-flex px-5 py-3 font-semibold text-white"
          style={{
            left: `${buttonPositionX}%`,
            top: `${buttonPositionY}%`,
            transform: `translate(-${buttonPositionX}%, -${buttonPositionY}%)`,
            backgroundColor: section.buttonColor || primary,
            borderRadius: buttonRadius,
            maxWidth: '40%',
            maxHeight: '70%',
            overflowWrap: 'anywhere',
          }}
        >{section.buttonText || 'Nous contacter'}</a>}
        {carouselEnabled && heroImages.length > 1 && <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2" onClick={(event) => event.stopPropagation()}>{heroImages.map((_, index) => <button key={`${section.id}-slide-${index}`} type="button" aria-label={`Afficher la diapositive ${index + 1}`} onClick={(event) => { event.preventDefault(); setHeroSlideIndexes((previous) => ({ ...previous, [section.id]: index })); }} className={`h-2.5 rounded-full transition-all ${heroSlideIndex === index ? 'w-7 bg-white' : 'w-2.5 bg-white/60'}`} />)}</div>}
      </section>;
    }

    if (section.type === 'featured_products') {
      const productIds = section.productIds;
      const isAllProductsPage = isCatalogPage;
      const featuredProducts = isAllProductsPage
        ? visibleProducts
        : productIds
        ? productIds.map((id) => visibleProducts.find((product) => product.id === id)).filter((product): product is StoreProduct => Boolean(product)).slice(0, 4)
        : visibleProducts.slice(0, 3);
      const viewportSettings = section.responsiveSettings?.[viewport];
      const textX = Math.min(100, Math.max(0, viewportSettings?.textPositionX ?? section.textPositionX ?? 0));
      const textY = Math.min(100, Math.max(0, viewportSettings?.textPositionY ?? section.textPositionY ?? 0));
      const textPosition = getTextPosition(section, textX, textY);
      const buttonX = Math.min(100, Math.max(0, viewportSettings?.buttonPositionX ?? section.buttonPositionX ?? 50));
      const buttonY = Math.min(100, Math.max(0, viewportSettings?.buttonPositionY ?? section.buttonPositionY ?? 50));
      return <section key={section.id} onClick={select} className={`${common} px-6 py-12 md:px-14`} style={{ outlineColor: primary }}>
        <div className="mx-auto w-full max-w-6xl featured-products-content">
          <div className="relative h-48">
            <div className="absolute max-w-full" onPointerDown={(event) => startTextDrag(event, section, textPosition.x, textPosition.y)} onPointerMove={moveTextDrag} onPointerUp={endTextDrag} onPointerCancel={endTextDrag} title={editor ? 'Glisser pour déplacer ce texte' : undefined} style={{ width: '70%', left: `${textPosition.x * 0.3}%`, top: `${textPosition.y}%`, transform: `translateY(-${textPosition.y}%)`, textAlign: section.textAlign || 'left', cursor: editor ? 'move' : undefined, touchAction: editor ? 'none' : undefined }}>
              <h2 className="text-2xl font-bold text-slate-950 md:text-3xl">{section.title || 'Nos produits'}</h2>
              {section.subtitleVisible !== false && section.subtitle && <p className="mt-2 text-slate-600">{section.subtitle}</p>}
            </div>
          </div>
          {featuredProducts.length ? <div className="mt-4 flex flex-wrap justify-center gap-4">{featuredProducts.map((product) => <article key={product.id} draggable={editor && !isAllProductsPage} onDragStart={(event) => { if (!editor || isAllProductsPage) return; draggedProductIdRef.current = product.id; event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', product.id); }} onDragOver={(event) => { if (editor && !isAllProductsPage) event.preventDefault(); }} onDrop={(event) => { if (!editor || isAllProductsPage) return; event.preventDefault(); const movingId = draggedProductIdRef.current || event.dataTransfer.getData('text/plain'); draggedProductIdRef.current = null; if (!movingId || movingId === product.id) return; const nextIds = featuredProducts.map((item) => item.id); const from = nextIds.indexOf(movingId); const to = nextIds.indexOf(product.id); if (from < 0 || to < 0) return; nextIds.splice(from, 1); nextIds.splice(to, 0, movingId); onReorderFeaturedProducts?.(section.id, nextIds); }} onDragEnd={() => { draggedProductIdRef.current = null; }} title={editor && !isAllProductsPage ? 'Glisser pour déplacer ce produit' : undefined} className={`w-full max-w-[280px] sm:w-[calc(50%_-_8px)] lg:w-[calc(25%_-_12px)] overflow-hidden rounded-xl border border-slate-200 bg-white ${editor && !isAllProductsPage ? 'cursor-grab active:cursor-grabbing' : ''}`}><div className="relative"><img src={product.images?.[0] || '/images/product-placeholder.png'} alt={product.name} className="h-48 w-full bg-slate-100 object-cover" /></div><div className="p-3"><h3 className="line-clamp-2 font-semibold text-slate-900">{product.name}</h3><p className="mt-1 font-bold" style={{ color: primary }}>${(product.salePrice || product.price).toFixed(2)}</p><button type="button" disabled={editor || previewMode} onClick={() => addToCart(product)} className="mt-3 w-full px-3 py-2 text-sm font-semibold text-white disabled:opacity-60" style={{ backgroundColor: primary, borderRadius: buttonRadius }}>Ajouter au panier</button></div></article>)}</div> : <p className="mt-4 rounded-lg bg-slate-50 p-6 text-slate-500">{products.length ? 'Choisis les produits à afficher dans les options du bloc.' : 'Les produits publiés apparaîtront ici.'}</p>}
          {!isAllProductsPage && section.buttonVisible !== false && <div className="relative mt-6 h-14"><a href={catalogHref} onClick={(event) => { if (editor || previewMode) { event.preventDefault(); if (catalogPage) onSelectPage?.(catalogPage.id); } }} className="absolute inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white" style={{ left: `${buttonX}%`, top: `${buttonY}%`, transform: `translate(-${buttonX}%, -${buttonY}%)`, backgroundColor: primary, borderRadius: buttonRadius, whiteSpace: 'nowrap' }}>{section.buttonText || 'Voir tous les produits'}</a></div>}
        </div>
      </section>;
    }
    const isContact = section.type === 'contact';
    const isGallery = section.type === 'gallery';
    const isAbout = section.type === 'about';
    const images = section.images?.length ? section.images : section.imageUrl ? [section.imageUrl] : [];
    const settings = section.customSettings || {};
    const serviceItems = Array.isArray(settings.serviceItems) ? settings.serviceItems : [];
    const statItems = Array.isArray(settings.statItems) ? settings.statItems : [];
    const testimonialItems = Array.isArray(settings.testimonialItems) ? settings.testimonialItems : [];
    const faqItems = Array.isArray(settings.faqItems) ? settings.faqItems : [];
    const viewportSettings = section.responsiveSettings?.[viewport];
    const servicePositionX = draggedServicesPosition?.sectionId === section.id ? draggedServicesPosition.x : Math.min(100, Math.max(0, viewportSettings?.servicesPositionX ?? 50));
    const servicePositionY = draggedServicesPosition?.sectionId === section.id ? draggedServicesPosition.y : Math.min(100, Math.max(0, viewportSettings?.servicesPositionY ?? 0));
    const textX = Math.min(100, Math.max(0, viewportSettings?.textPositionX ?? section.textPositionX ?? 0));
    const textY = Math.min(100, Math.max(0, viewportSettings?.textPositionY ?? section.textPositionY ?? 0));
    const textPosition = getTextPosition(section, textX, textY);
    const buttonX = Math.min(100, Math.max(0, viewportSettings?.buttonPositionX ?? section.buttonPositionX ?? 50));
    const buttonY = Math.min(100, Math.max(0, viewportSettings?.buttonPositionY ?? section.buttonPositionY ?? 50));
    const ctaLabels: Partial<Record<WebsiteSection['type'], string>> = { services: 'En savoir plus', about: 'En savoir plus', cta: 'Découvrir' };
    const hasCTA = Boolean(ctaLabels[section.type]) && section.buttonVisible !== false;
    const isDefaultContactLink = section.type === 'contact' && ['#', '#contact'].includes(section.buttonLink || '#');
    const hasCustomButtonLink = Boolean(section.buttonLink && section.buttonLink !== '#' && !isDefaultContactLink);
    const ctaHref = hasCustomButtonLink
      ? section.buttonLink!
      : section.type === 'services'
      ? servicesPage ? `${storefrontBase}${servicesPage.slug === '/' ? '' : servicesPage.slug}` : `${storefrontBase}/services`
      : section.type === 'contact'
      ? contactPage ? `${storefrontBase}${contactPage.slug === '/' ? '' : contactPage.slug}` : `${storefrontBase}/contact`
      : isContact && whatsapp ? `https://wa.me/${whatsapp}` : '#';
    return <section id={isContact ? 'contact' : undefined} key={section.id} onClick={select} className={`${common} px-6 py-12 md:px-14 ${section.type === 'stats' ? 'bg-slate-50' : 'bg-white'}`} style={{ outlineColor: primary }}>
      <div className="mx-auto max-w-5xl">
        <div className={`relative ${section.type === 'services' || section.type === 'stats' || section.type === 'testimonials' || section.type === 'contact' ? 'min-h-24' : 'h-48'}`}>
          <div className="absolute max-w-full" onPointerDown={(event) => startTextDrag(event, section, textPosition.x, textPosition.y)} onPointerMove={moveTextDrag} onPointerUp={endTextDrag} onPointerCancel={endTextDrag} title={editor ? 'Glisser pour déplacer ce texte' : undefined} style={{ width: '70%', left: `${textPosition.x * 0.3}%`, top: `${textPosition.y}%`, transform: `translateY(-${textPosition.y}%)`, textAlign: section.textAlign || 'left', cursor: editor ? 'move' : undefined, touchAction: editor ? 'none' : undefined }}>
            <h2 className="text-2xl font-bold text-slate-950 md:text-3xl">{section.title}</h2>
            {section.subtitle && section.subtitleVisible !== false && <p className="mt-3 max-w-3xl text-slate-600 leading-relaxed">{section.subtitle}</p>}
          </div>
        </div>
        {isAbout && section.imageUrl && <img src={section.imageUrl} alt={section.title} className="mb-6 max-h-96 w-full rounded-xl object-cover" />}
        {section.content && <p className="mt-4 whitespace-pre-line text-slate-700 leading-relaxed">{section.content}</p>}
        {section.type === 'services' && serviceItems.length > 0 && <div className="relative" style={{ marginTop: `${24 + servicePositionY * 1.2}px` }}><div className="relative mx-auto w-[85%]" onPointerDown={(event) => startServicesDrag(event, section, servicePositionX, servicePositionY)} onPointerMove={moveServicesDrag} onPointerUp={endServicesDrag} onPointerCancel={endServicesDrag} title={editor ? 'Glisser pour déplacer les services' : undefined} style={{ left: `${(servicePositionX - 50) * 0.15}%`, cursor: editor ? 'move' : undefined, touchAction: editor ? 'none' : undefined }}><div className="flex flex-wrap justify-center gap-4">{serviceItems.slice(0, 8).map((item: any, index: number) => <article key={item.id || index} className="w-full min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:w-[calc(50%_-_8px)] lg:w-[calc(25%_-_12px)]"><h3 className="break-words font-semibold text-slate-900 [overflow-wrap:anywhere]">{item.title}</h3>{item.description && <p className="mt-2 break-words text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere]">{item.description}</p>}</article>)}</div></div></div>}
        {section.type === 'stats' && statItems.length > 0 && <div className="mt-6 flex flex-wrap justify-center gap-4">{statItems.map((item: any, index: number) => <article key={item.id || index} className="w-full rounded-xl bg-white p-5 text-center sm:w-[calc(50%_-_8px)] md:w-[calc(25%_-_12px)]"><p className="font-bold leading-tight" style={{ color: primary, fontSize: `${Math.min(72, Math.max(24, Number(settings.statValueSize) || 36))}px` }}>{item.value}</p><p className="mt-1 break-words text-sm text-slate-600 [overflow-wrap:anywhere]">{item.label}</p></article>)}</div>}
        {section.type === 'testimonials' && testimonialItems.length > 0 && <div className="mt-6 flex flex-wrap justify-center gap-4">{testimonialItems.map((item: any, index: number) => <article key={item.id || index} className="w-full min-w-0 rounded-xl border border-slate-200 bg-white p-5 md:w-[calc(50%_-_8px)]"><p aria-label={`${item.rating || 5} étoiles sur 5`} className="mb-3 tracking-widest text-amber-500">{'★'.repeat(Math.min(5, Math.max(1, Number(item.rating) || 5)))}<span className="text-slate-300">{'★'.repeat(5 - Math.min(5, Math.max(1, Number(item.rating) || 5)))}</span></p><p className="break-words leading-relaxed text-slate-700 [overflow-wrap:anywhere]">“{item.comment}”</p><p className="mt-4 font-semibold text-slate-900">{item.name}</p>{item.role && <p className="text-sm text-slate-500">{item.role}</p>}</article>)}</div>}
        {section.type === 'faq' && faqItems.length > 0 && <div className="mt-6 space-y-3">{faqItems.map((item: any, index: number) => <details key={item.id || index} className="rounded-lg border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-slate-900">{item.question}</summary><p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{item.answer}</p></details>)}</div>}
        {isGallery && images.length > 0 && <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">{images.map((image, index) => <img key={`${image}-${index}`} src={image} alt={`${section.title} ${index + 1}`} className="aspect-[4/3] w-full rounded-lg object-cover" />)}</div>}
        {isContact && <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-slate-700">{business.phone && <a href={`tel:${business.phone}`}>{business.phone}</a>}{business.commune && <span>{business.commune}{business.department ? `, ${business.department}` : ''}</span>}{whatsapp && <a href={`https://wa.me/${whatsapp}`} className="font-semibold" style={{ color: primary }}>Écrire sur WhatsApp</a>}</div>}
        {isContact && <StorefrontContactForm business={business} section={section} whatsapp={whatsapp} disabled={editor || previewMode} primary={primary} buttonRadius={buttonRadius} />}
        {hasCTA && <div className="relative mt-6 h-14"><a href={ctaHref} onClick={(event) => { if (editor || previewMode) { event.preventDefault(); if (section.type === 'services' && servicesPage) onSelectPage?.(servicesPage.id); if (section.type === 'contact' && contactPage) onSelectPage?.(contactPage.id); } }} className="absolute inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white" style={{ left: `${buttonX}%`, top: `${buttonY}%`, transform: `translate(-${buttonX}%, -${buttonY}%)`, backgroundColor: section.buttonColor || primary, borderRadius: buttonRadius, whiteSpace: 'nowrap' }}>{section.buttonText || ctaLabels[section.type]}</a></div>}
      </div>
    </section>;  };

  return <div className="storefront-canvas min-h-screen bg-white text-slate-900" style={{ '--storefront-font-family': config.theme?.fontFamily || 'Inter, sans-serif', backgroundColor: config.theme?.backgroundColor || '#ffffff' } as React.CSSProperties}>
    <header className={`${editor ? 'relative' : 'sticky top-0'} z-40 flex min-h-16 w-full shrink-0 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-3 shadow-sm md:flex-nowrap`} style={{ backgroundColor: '#ffffff' }}>
      <div className="flex min-w-0 items-center gap-3">{config.header?.showLogo !== false && business.logo && <img src={business.logo} alt="" className="h-9 w-9 rounded-lg object-cover" />}<span className="truncate font-bold">{business.name}</span></div>
      <nav className="order-3 flex w-full items-center gap-5 overflow-x-auto border-t border-slate-100 pt-3 text-xs text-slate-600 md:order-none md:w-auto md:border-0 md:pt-0 md:text-sm">{navigationPages.map((item) => <a key={item.id} href={editor || previewMode ? item.slug : `${storefrontBase}${item.slug === '/' ? '' : item.slug}`} onClick={(event) => { if (editor || previewMode) { event.preventDefault(); onSelectPage?.(item.id); } }} className={`shrink-0 ${item.id === page.id ? 'font-semibold text-slate-950' : ''}`}>{item.title}</a>)}</nav>
      <div className="flex items-center gap-3">{config.header?.showPhone && business.phone && <a className="hidden sm:block text-sm font-semibold" style={{ color: primary }} href={`tel:${business.phone}`}>{business.phone}</a>}{config.header?.showCart !== false && <button type="button" disabled={editor || previewMode} onClick={() => { setOrderConfirmation(''); setIsCartOpen(true); }} className="px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed" style={{ backgroundColor: '#000000', borderRadius: buttonRadius }}>Panier ({cartCount})</button>}</div>
    </header>
    <main>{visibleSections.length ? visibleSections.map(renderSection) : <div className="p-12 text-center text-slate-500">Ajoutez des sections pour construire cette page.</div>}</main>
    <footer ref={footerRef} onClick={(event) => { if (editor && event.target === event.currentTarget) onSelectFooter?.(); }} className={`border-t border-slate-200 bg-slate-50 px-6 py-10 text-sm text-slate-600 md:px-14 ${editor && selectedFooter ? 'outline outline-2 outline-amber-500 outline-offset-[-2px]' : ''}`}>
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3"><p className="font-bold text-slate-900">{business.name}</p>{config.footer?.aboutText && <p className="max-w-xs leading-relaxed">{config.footer.aboutText}</p>}</div>
        <div className="space-y-3"><p className="font-semibold text-slate-900">Contact</p>{business.phone && <a className="block hover:text-slate-950" href={'tel:' + business.phone}>{business.phone}</a>}{business.email && <a className="block hover:text-slate-950" href={'mailto:' + business.email}>{business.email}</a>}{(business.address || business.commune || business.department) && <p>{[business.address, business.commune, business.department].filter(Boolean).join(', ')}</p>}</div>
        <div className="space-y-3"><p className="font-semibold text-slate-900">Pages</p><nav className="flex flex-col items-start gap-2">{navigationPages.map((item) => <a key={item.id} href={editor || previewMode ? item.slug : storefrontBase + (item.slug === '/' ? '' : item.slug)} onClick={(event) => { if (editor || previewMode) { event.preventDefault(); onSelectPage?.(item.id); } }} className="hover:text-slate-950">{item.title}</a>)}</nav></div>
        {config.footer?.showSocials !== false && socialEntries.length > 0 && <div className="space-y-3"><p className="font-semibold text-slate-900">Réseaux sociaux</p><div className="flex flex-wrap gap-2">{socialEntries.map(({ key, label, url }) => url ? <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:border-slate-500 hover:text-slate-950"><SocialIcon network={key} /></a> : <span key={key} aria-label={`${label} — lien à renseigner`} title={`${label} — lien à renseigner`} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-400"><SocialIcon network={key} /></span>)}</div></div>}
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-2 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between"><span>{config.footer?.copyrightText || '© ' + new Date().getFullYear() + ' ' + business.name}</span><span>Propulsé par ebiznis.ht</span></div>
    </footer>
    {!editor && selectedProduct && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}><section role="dialog" aria-modal="true" className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"><div className="flex justify-end"><button type="button" onClick={() => setSelectedProduct(null)} className="text-sm font-semibold text-slate-500">Fermer</button></div><img src={selectedProduct.images?.[0] || '/images/product-placeholder.png'} alt={selectedProduct.name} className="mx-auto h-72 w-full object-contain" /><h2 className="mt-3 text-xl font-bold text-slate-900">{selectedProduct.name}</h2><p className="mt-1 text-lg font-bold" style={{ color: primary }}>${(selectedProduct.salePrice || selectedProduct.price).toFixed(2)}</p><button type="button" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }} className="mt-4 w-full px-4 py-3 font-semibold text-white" style={{ backgroundColor: primary, borderRadius: buttonRadius }}>Ajouter au panier</button></section></div>}
    {!editor && isCartOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsCartOpen(false); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="store-cart-title" className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4"><h2 id="store-cart-title" className="text-xl font-bold">Votre panier</h2><button type="button" onClick={() => setIsCartOpen(false)} className="text-sm font-semibold text-slate-600">Fermer</button></div>
        {orderConfirmation ? <div className="py-8 text-center"><p className="text-lg font-bold text-slate-900">{orderConfirmation.startsWith('EB-') || orderConfirmation === 'Commande enregistrée' ? 'Commande reçue' : 'Commande non confirmée'}</p><p className="mt-2 text-slate-600">{orderConfirmation}</p><button type="button" onClick={() => { setIsCartOpen(false); setOrderConfirmation(''); }} className="mt-6 px-5 py-2.5 font-semibold text-white" style={{ backgroundColor: primary, borderRadius: buttonRadius }}>Continuer les achats</button></div> : cart.length === 0 ? <p className="py-8 text-center text-slate-500">Votre panier est vide.</p> : <form onSubmit={submitOrder} className="space-y-5 pt-5">
          <div className="space-y-3">{cart.map(({ product, quantity }) => <div key={product.id} className="flex items-center gap-3 border-b border-slate-100 pb-3"><img src={product.images?.[0] || '/images/product-placeholder.png'} alt="" className="h-14 w-14 rounded-lg object-cover" /><div className="min-w-0 flex-1"><p className="truncate font-semibold">{product.name}</p><p className="text-sm text-slate-500">${((product.salePrice || product.price) * quantity).toFixed(2)}</p></div><button type="button" aria-label={`Retirer un ${product.name}`} onClick={() => setCart((previous) => previous.flatMap((line) => line.product.id !== product.id ? [line] : line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : []))} className="text-sm font-semibold text-slate-500">−</button><span className="w-5 text-center text-sm">{quantity}</span><button type="button" aria-label={`Ajouter un ${product.name}`} onClick={() => addToCart(product)} className="text-sm font-semibold text-slate-500">+</button></div>)}</div>
          <div className="flex justify-between border-b border-slate-200 pb-4 font-bold"><span>Total</span><span>${cartTotal.toFixed(2)} USD</span></div>
          <div className="grid gap-3 sm:grid-cols-2">{([['name', 'Nom complet'], ['phone', 'Téléphone'], ['address', 'Adresse de livraison'], ['commune', 'Commune']] as const).map(([key, label]) => <label key={key} className="text-sm font-medium text-slate-700">{label}<input required value={checkout[key]} onChange={(event) => setCheckout((previous) => ({ ...previous, [key]: event.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500" /></label>)}</div>
          <fieldset className="block text-sm font-medium text-slate-700"><legend>Paiement</legend><div className="mt-2 grid grid-cols-3 gap-2">{(['moncash', 'natcash', 'cash'] as const).map((method) => <button key={method} type="button" onClick={() => setCheckout((previous) => ({ ...previous, paymentMethod: method }))} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-2 py-2 text-xs font-semibold ${checkout.paymentMethod === method ? 'border-blue-700 bg-blue-50 text-blue-900' : 'border-slate-300 bg-white text-slate-700'}`}><PaymentMethodIcon method={method} className="h-4 w-4" /><span>{method === 'cash' ? 'À la livraison' : paymentMethodLabel(method)}</span></button>)}</div></fieldset>
          <button type="submit" disabled={isSubmittingOrder} className="w-full px-5 py-3 font-semibold text-white disabled:opacity-60" style={{ backgroundColor: primary, borderRadius: buttonRadius }}>{isSubmittingOrder ? 'Envoi de la commande…' : 'Confirmer la commande'}</button>
        </form>}
      </section>
    </div>}
  </div>;
};
