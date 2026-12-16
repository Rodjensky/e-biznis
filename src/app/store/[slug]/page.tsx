'use client';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { PaymentMethodIcon } from '../../../components/common/PaymentMethodIcon';
import {
  ShoppingCart,
  Phone,
  MessageSquare,
  Search,
  Check,
  Star,
  MapPin,
  ShieldCheck,
  Globe,
  BadgeCheck,
  ChevronRight,
  ArrowRight,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  Truck,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { initialProducts, initialBusiness } from '../../../data/initialData';
import { mockDiscoveryBusinesses } from '../../../data/discoveryData';
import { Product } from '../../../types';

interface CartItem {
  product: Product;
  quantity: number;
}

export default function StoreFrontPage() {
  const params = useParams();
  const slug = (params?.slug as string) || 'mon-entreprise';

  const matchedDiscovery = mockDiscoveryBusinesses.find(
    (b) => b.slug === slug || b.id.includes(slug)
  );

  const businessName = matchedDiscovery?.name || initialBusiness.name;
  const businessLogo = matchedDiscovery?.logo || initialBusiness.logo;
  const businessCover = matchedDiscovery?.coverImage || initialBusiness.coverImage;
  const businessPhone = matchedDiscovery?.phone || initialBusiness.phone;
  const businessWhatsapp = matchedDiscovery?.whatsapp || initialBusiness.whatsapp;
  const businessCommune = matchedDiscovery?.commune || initialBusiness.commune;
  const businessDept = matchedDiscovery?.department || initialBusiness.department;
  const businessDesc = matchedDiscovery?.description || initialBusiness.description;

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'moncash' | 'natcash' | 'cash'>('moncash');

  const categories = useMemo(() => {
    const set = new Set(initialProducts.map((p) => p.category));
    return ['Tous', ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      const matchCat = selectedCategory === 'Tous' || p.category === selectedCategory;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const cartTotalUSD = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartTotalHTG = Math.round(cartTotalUSD * 135);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Veuillez renseigner votre nom et votre numéro de téléphone.');
      return;
    }

    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (err) {}

    setIsOrderPlaced(true);
  };

  const formatMoney = (amountUSD: number) => {
    return `$${amountUSD.toFixed(2)} USD (~${(amountUSD * 135).toLocaleString()} HTG)`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col">
      {/* Top Banner Notice */}
      <div className="bg-[#121214] text-white py-2 px-4 text-center text-xs flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Boutique Officielle Certifiée • Propulsée par <strong>ebiznis.ht</strong></span>
        <span className="hidden sm:inline opacity-60">| Expédition & Livraison rapide sur toute la zone</span>
      </div>

      {/* Main Store Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo & Store Name */}
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden flex items-center justify-center p-1">
              <img
                src={businessLogo}
                alt={businessName}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-lg sm:text-xl text-slate-900 tracking-tight">
                  {businessName}
                </h1>
                <BadgeCheck className="w-4 h-4 text-[#00209F]" />
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#D21034]" />
                <span>{businessCommune}, {businessDept}</span>
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un produit, une marque..."
              className="search-field w-full pl-10 pr-4 py-2 bg-slate-100 text-xs outline-none"
            />
          </div>

          {/* Actions & Cart */}
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${businessWhatsapp?.replace(/[^0-9]/g, '') || '50938000000'}?text=${encodeURIComponent(`Bonjour ${businessName}, je visite votre boutique en ligne sur ebiznis.ht !`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-slate-900 hover:bg-[#D21034] text-white transition-all shadow-xs flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-bold">Panier</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D21034] text-white font-extrabold text-[10px] flex items-center justify-center shadow-md">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Store Banner */}
      <div className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src={businessCover} alt="Cover" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase tracking-wider inline-block">
              Livraison Disponible en Haïti
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Bienvenue sur la boutique de <span className="text-amber-400">{businessName}</span>
            </h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
              {businessDesc}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs space-y-2 flex-shrink-0">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>Boutique Notée 4.9/5 par nos clients</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              Paiements sécurisés via <strong>MonCash</strong> & <strong>NatCash</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full space-y-8">
        {/* Category Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#D21034] text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="h-48 w-full bg-slate-100 relative overflow-hidden">
                  <img
                    src={p.images[0] || 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&h=500&fit=crop'}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold shadow-xs">
                    {p.category}
                  </span>
                  {p.stock > 0 ? (
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold">
                      En Stock ({p.stock})
                    </span>
                  ) : (
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-bold">
                      Rupture
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-[#00209F] transition-colors line-clamp-1">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-black text-lg text-slate-900">
                    ${p.price.toFixed(2)} USD
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    ~{(p.price * 135).toLocaleString()} HTG
                  </span>
                </div>

                <button
                  onClick={() => addToCart(p)}
                  className="w-full py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter au Panier</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Shopping Cart Slide-over Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end animate-fade-in"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cart Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#00209F]" />
                <h3 className="font-black text-base text-slate-900">
                  Votre Panier ({cartItemsCount})
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Body */}
            <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="font-bold text-slate-700">Votre panier est vide</p>
                  <p className="text-slate-400 text-xs">Ajoutez des articles pour passer votre commande.</p>
                </div>
              ) : isOrderPlaced ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h4 className="text-lg font-black text-slate-900">Commande Confirmée !</h4>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Merci <strong>{customerName}</strong>. Votre commande a été transmise à <strong>{businessName}</strong>. Vous serez contacté au <strong>{customerPhone}</strong> pour la livraison.
                  </p>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-1">
                    <p className="font-bold text-slate-800">Total : {formatMoney(cartTotalUSD)}</p>
                    <p className="text-slate-500">Moyen de paiement : {paymentMethod.toUpperCase()}</p>
                    <p className="text-slate-500">Adresse : {customerAddress || businessCommune}</p>
                  </div>
                  <button
                    onClick={() => {
                      setCart([]);
                      setIsOrderPlaced(false);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
                  >
                    Continuer mes achats
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-200 bg-slate-50/50"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs text-slate-900 truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-semibold">
                          ${item.product.price} USD (~{(item.product.price * 135).toLocaleString()} HTG)
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="p-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold text-xs px-1">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="p-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckoutSubmit} className="pt-4 border-t border-slate-200 space-y-3">
                    <h4 className="font-extrabold text-xs text-slate-900">Informations de Livraison</h4>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Votre Nom complet *</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex: Jean Baptiste"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:border-[#00209F]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Téléphone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+509 3800-0000"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:border-[#00209F]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Adresse de livraison (Commune, Rue)</label>
                      <input
                        type="text"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="Ex: Delmas 33, Rue 4"
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:border-[#00209F]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Mode de Paiement</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'moncash', name: 'MonCash' },
                          { id: 'natcash', name: 'NatCash' },
                          { id: 'cash', name: 'À la livraison' },
                        ].map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPaymentMethod(m.id as any)}
                            className={`p-2 rounded-xl border text-[11px] font-bold transition-all ${
                              paymentMethod === m.id
                                ? 'bg-[#D21034] text-white border-[#D21034]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            <PaymentMethodIcon method={m.id} className="h-4 w-4" />
                            {m.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Total Box */}
                    <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-100 space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-600 font-medium">Sous-total :</span>
                        <span className="font-bold text-slate-900">${cartTotalUSD.toFixed(2)} USD</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-black text-[#00209F] pt-1 border-t border-blue-200/60">
                        <span>Total à Payer :</span>
                        <span>{cartTotalHTG.toLocaleString()} HTG</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-extrabold text-xs shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Confirmer ma Commande</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Store Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900">{businessName}</span>
            <span>• {businessCommune}, Haïti</span>
          </div>
          <div className="flex items-center gap-1 font-medium">
            <span>Boutique Propulsée par</span>
            <a href="/" className="font-black text-[#00209F] hover:underline">
              ebiznis.ht
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
