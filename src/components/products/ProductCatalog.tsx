'use client';

import React, { useEffect, useState } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { Product } from '../../types';
import {
  Package,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  Boxes,
  Edit2,
  Trash2,
  Check,
  X,
  ExternalLink,
  Tag,
  Store,
  Globe,
  SlidersHorizontal,
  ChevronDown,
  Star,
  Sparkles,
  LayoutGrid,
  List,
  ImagePlus,
  Tag as TagIcon,
  TrendingUp,
  CircleAlert,
} from 'lucide-react';

export const ProductCatalog: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    formatMoney,
    activeLocation,
    locationFilterId,
    locations,
    websiteConfig,
    updateWebsiteConfig,
    addNotification,
    exchangeRate,
    activeTab,
    business,
  } = useBusiness();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [categoryViewSelection, setCategoryViewSelection] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [displayMode, setDisplayMode] = useState<'cards' | 'table'>('cards');

  // Form states
  const [formName, setFormName] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formBrand, setFormBrand] = useState('Apple');
  const [formSupplierName, setFormSupplierName] = useState('');
  const [formUnitsPerCase, setFormUnitsPerCase] = useState('');
  const [formPurchaseCaseHTG, setFormPurchaseCaseHTG] = useState('');
  const [formCaseCount, setFormCaseCount] = useState('0');
  const [formLooseUnits, setFormLooseUnits] = useState('0');
  const [formSaleUnitHTG, setFormSaleUnitHTG] = useState('');
  const [formSaleCaseHTG, setFormSaleCaseHTG] = useState('');
  const [formLotSizeUnits, setFormLotSizeUnits] = useState('');
  const [formLotPriceHTG, setFormLotPriceHTG] = useState('');
  const [formMinAlert, setFormMinAlert] = useState('5');
  const [formDescription, setFormDescription] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formImageFile, setFormImageFile] = useState<File | null>(null);
  const [formImagePreview, setFormImagePreview] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [extraCategories, setExtraCategories] = useState<string[]>([]);
  const categoryStorageKey = `ebiznis-product-categories:${business.id}:${activeLocation.id}`;

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(categoryStorageKey);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) setExtraCategories(parsed.filter((item): item is string => typeof item === 'string'));
      }
    } catch {
      setExtraCategories([]);
    }
  }, [categoryStorageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(categoryStorageKey, JSON.stringify(extraCategories));
    } catch {
      // Keep category changes available for the current session if storage is unavailable.
    }
  }, [categoryStorageKey, extraCategories]);
  const [newSupplier, setNewSupplier] = useState('');
  const [isAddingSupplier, setIsAddingSupplier] = useState(false);
  const [extraSuppliers, setExtraSuppliers] = useState<string[]>([]);

  const categories = ['all', ...new Set([...products.map((product) => product.category), ...extraCategories, formCategory].filter(Boolean))];
  const categoryOptions = [...new Set([...categories.filter((category) => category !== 'all'), 'Général'])];
  const branchProducts = products.filter((product) => Object.prototype.hasOwnProperty.call(product.locationStocks || {}, activeLocation.id));
  const branchCategories = [...new Set([
    ...branchProducts.map((product) => product.category),
    ...extraCategories,
  ].filter(Boolean))];
  const supplierOptions = Array.from(new Set([
    ...products.map((product) => product.supplierName).filter((supplier): supplier is string => Boolean(supplier)),
    ...extraSuppliers,
  ]));
  const initialStockTotal = (Number.parseInt(formCaseCount, 10) || 0) * (Number.parseInt(formUnitsPerCase, 10) || 0) + (Number.parseInt(formLooseUnits, 10) || 0);
  const configuredUnitCostHTG = Number(formPurchaseCaseHTG) > 0 && Number(formUnitsPerCase) > 0
    ? Number(formPurchaseCaseHTG) / Number(formUnitsPerCase)
    : editingProduct?.cost ? editingProduct.cost * exchangeRate : 0;
  const unitSalePriceHTG = Number(formSaleUnitHTG) || 0;
  const caseSalePriceHTG = Number(formSaleCaseHTG) || 0;
  const lotSize = Number(formLotSizeUnits) || 0;
  const lotSalePriceHTG = Number(formLotPriceHTG) || 0;
  const formatHTG = (amount: number) => `${amount.toLocaleString('fr-HT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} HTG`;
  const getMargin = (salePrice: number, cost: number) => ({
    profit: salePrice - cost,
    percentage: cost > 0 ? ((salePrice - cost) / cost) * 100 : 0,
  });
  const unitMargin = getMargin(unitSalePriceHTG, configuredUnitCostHTG);
  const lotMargin = getMargin(lotSalePriceHTG, configuredUnitCostHTG * lotSize);
  const caseMargin = getMargin(caseSalePriceHTG, Number(formPurchaseCaseHTG) || configuredUnitCostHTG * (Number(formUnitsPerCase) || 0));
  const profitCard = (title: string, salePrice: number, cost: number, margin: { profit: number; percentage: number }, configured: boolean) => (
    <div className={`rounded-2xl border p-4 ${configured ? 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900' : 'border-dashed border-slate-200 bg-slate-100/70 dark:border-slate-700 dark:bg-slate-800/40'}`}>
      <p className="text-[11px] font-bold uppercase text-slate-500">{title}</p>
      {configured ? <>
        <p className={`mt-3 text-xs font-semibold ${margin.profit < 0 ? 'text-rose-600' : 'text-slate-600 dark:text-slate-300'}`}>Bénéfice : <strong className="float-right font-mono text-sm">{formatHTG(margin.profit)}</strong></p>
        <p className="mt-2 text-[11px] text-slate-400">Achat {formatHTG(cost)} <span className="float-right">Vente {formatHTG(salePrice)}</span></p>
        <p className={`mt-2 text-[10px] font-semibold ${margin.profit < 0 ? 'text-rose-600' : 'text-emerald-700'}`}>Rendement sur coût : {margin.percentage.toFixed(1)}%</p>
      </> : <p className="mt-4 text-center text-xs italic text-slate-400">Non configuré</p>}
    </div>
  );

  const getStockForSelectedScope = (product: Product) => {
    const stocks = product.locationStocks || {};
    if (locationFilterId === 'all') {
      return Object.keys(stocks).length > 0
        ? Object.values(stocks).reduce((total, stock) => total + stock, 0)
        : product.stock;
    }
    return Object.keys(stocks).length > 0
      ? stocks[locationFilterId] ?? 0
      : product.stock;
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    const hasStockInScope = locationFilterId === 'all' || getStockForSelectedScope(p) > 0;
    return matchesSearch && matchesCategory && matchesStatus && hasStockInScope;
  });

  const featuredProductIds = new Set<string>();
  const sitePages = websiteConfig.pages?.length
    ? websiteConfig.pages
    : [{ id: 'home', title: 'Accueil', slug: '/', sections: websiteConfig.sections }];
  for (const page of sitePages) {
    for (const section of page.sections.filter((item) => item.type === 'featured_products')) {
      const isCatalog = /boutique|catalogue|produits|shop/i.test(`${page.title} ${page.slug}`);
      // Une section sans sélection explicite démarre toujours avec les 3 premiers produits.
      const ids = section.productIds ?? products.slice(0, 3).map((product) => product.id);
      ids.forEach((id) => featuredProductIds.add(id));
    }
  }

  const toggleFeaturedProduct = (productId: string) => {
    const pages = websiteConfig.pages?.length ? websiteConfig.pages : [{ id: 'home', title: 'Accueil', slug: '/', sections: websiteConfig.sections }];
    const allFeaturedIds = new Set<string>();
    pages.forEach((page) => page.sections.filter((section) => section.type === 'featured_products').forEach((section) => (section.productIds || products.slice(0, 3).map((product) => product.id)).forEach((id) => allFeaturedIds.add(id))));
    const current = [...allFeaturedIds].slice(0, 4);
    if (current.includes(productId) && current.length <= 3) {
      addNotification('warning', 'Minimum de favoris atteint', 'Vous devez conserver au moins 3 produits favoris.');
      return;
    }
    if (!current.includes(productId) && current.length >= 4) {
      addNotification('warning', 'Maximum de favoris atteint', 'Vous ne pouvez pas avoir plus de 4 produits favoris.');
      return;
    }
    const next = current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId];
    updateWebsiteConfig({ sections: pages[0]?.id === 'home' ? pages[0].sections.map((section) => section.type === 'featured_products' ? { ...section, productIds: next } : section) : websiteConfig.sections, pages: pages.map((page) => ({ ...page, sections: page.sections.map((section) => section.type === 'featured_products' ? { ...section, productIds: next } : section) })) });
  };

  const handleOpenAddModal = (prodToEdit?: Product) => {
    setFormImageFile(null);
    setFormImagePreview('');
    if (prodToEdit) {
      setEditingProduct(prodToEdit);
      setFormName(prodToEdit.name);
      setFormSku(prodToEdit.sku);
      setFormCategory(prodToEdit.category);
      setFormBrand(prodToEdit.brand);
      setFormSupplierName(prodToEdit.supplierName || '');
      setFormUnitsPerCase(prodToEdit.unitsPerCase?.toString() || '');
      setFormPurchaseCaseHTG(prodToEdit.purchasePricePerCaseHTG?.toString() || '');
      setFormCaseCount('0');
      setFormLooseUnits(getStockForSelectedScope(prodToEdit).toString());
      setFormSaleUnitHTG((prodToEdit.salePricePerUnitHTG ?? (prodToEdit.salePrice ?? prodToEdit.price) * exchangeRate).toString());
      setFormSaleCaseHTG(prodToEdit.salePricePerCaseHTG?.toString() || '');
      setFormLotSizeUnits(prodToEdit.lotSizeUnits?.toString() || '');
      setFormLotPriceHTG(prodToEdit.lotPriceHTG?.toString() || '');
      setFormMinAlert(prodToEdit.minStockAlert.toString());
      setFormDescription(prodToEdit.description);
      setFormImage(prodToEdit.images[0] || '');
    } else {
      setEditingProduct(null);
      setFormName('');
      setFormSku(`PRD-${Math.floor(1000 + Math.random() * 9000)}`);
      setFormCategory(categoryOptions[0] || 'Général');
      setFormBrand('Générique');
      setFormSupplierName('');
      setFormUnitsPerCase('');
      setFormPurchaseCaseHTG('');
      setFormCaseCount('0');
      setFormLooseUnits('0');
      setFormSaleUnitHTG('');
      setFormSaleCaseHTG('');
      setFormLotSizeUnits('');
      setFormLotPriceHTG('');
      setFormMinAlert('5');
      setFormDescription('');
      setFormImage('');
    }
    setIsAddModalOpen(true);
  };

  const addCategory = () => {
    const name = newCategory.trim();
    if (!name) return;
    setExtraCategories((current) => current.includes(name) ? current : [...current, name]);
    setFormCategory(name);
    setNewCategory('');
    setIsAddingCategory(false);
  };

  const addSupplier = () => {
    const name = newSupplier.trim();
    if (!name) return;
    setExtraSuppliers((current) => current.includes(name) ? current : [...current, name]);
    setFormSupplierName(name);
    setNewSupplier('');
    setIsAddingSupplier(false);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    let imageUrl = formImage;
    if (formImageFile) {
      setIsUploadingImage(true);
      try {
        const uploadData = new FormData();
        uploadData.append('file', formImageFile);
        uploadData.append('folder', 'products');
        const response = await fetch('/api/upload', { method: 'POST', body: uploadData });
        const result = await response.json();
        if (!response.ok || !result.url) throw new Error(result.error || 'L’image n’a pas pu être téléversée.');
        imageUrl = result.url;
      } catch (error) {
        addNotification('error', 'Téléversement impossible', error instanceof Error ? error.message : 'L’image n’a pas pu être téléversée.');
        return;
      } finally {
        setIsUploadingImage(false);
      }
    }
    const unitsPerCase = Number.parseInt(formUnitsPerCase, 10) || 0;
    const caseCount = Number.parseInt(formCaseCount, 10) || 0;
    const looseUnits = Number.parseInt(formLooseUnits, 10) || 0;
    const stockNum = caseCount * unitsPerCase + looseUnits;
    const purchaseCaseHTG = formPurchaseCaseHTG.trim() ? Number(formPurchaseCaseHTG) : null;
    const saleUnitHTG = Number(formSaleUnitHTG);
    const saleCaseHTG = formSaleCaseHTG.trim() ? Number(formSaleCaseHTG) : null;
    const lotSizeUnits = formLotSizeUnits.trim() ? Number(formLotSizeUnits) : null;
    const lotPriceHTG = formLotPriceHTG.trim() ? Number(formLotPriceHTG) : null;
    if (caseCount > 0 && unitsPerCase <= 0) {
      addNotification('warning', 'Conditionnement requis', 'Indiquez le nombre d’unités par caisse pour calculer le stock initial.');
      return;
    }
    if (!Number.isFinite(saleUnitHTG) || saleUnitHTG <= 0) {
      addNotification('warning', 'Prix de vente requis', 'Indiquez un prix de vente unitaire valide en HTG.');
      return;
    }
    const priceNum = saleUnitHTG / exchangeRate;
    const costNum = purchaseCaseHTG !== null && unitsPerCase > 0
      ? purchaseCaseHTG / unitsPerCase / exchangeRate
      : editingProduct?.cost || 0;
    const minAlertNum = parseInt(formMinAlert, 10) || 2;

    if (editingProduct) {
      const stockUpdates: Pick<Product, 'stock' | 'locationStocks'> = locationFilterId === 'all'
        ? { stock: editingProduct.stock, locationStocks: editingProduct.locationStocks }
        : (() => {
            const locationStocks = {
              ...(editingProduct.locationStocks || {}),
              [locationFilterId]: stockNum,
            };
            const stock = Object.values(locationStocks).reduce((total, quantity) => total + quantity, 0);
            return { stock, locationStocks };
          })();
      updateProduct(editingProduct.id, {
        name: formName,
        sku: formSku,
        category: formCategory,
        brand: formBrand,
        supplierName: formSupplierName.trim() || null,
        price: priceNum,
        salePrice: null,
        cost: costNum,
        unitsPerCase: unitsPerCase || null,
        purchasePricePerCaseHTG: purchaseCaseHTG,
        salePricePerUnitHTG: saleUnitHTG,
        salePricePerCaseHTG: saleCaseHTG,
        lotSizeUnits,
        lotPriceHTG,
        ...stockUpdates,
        minStockAlert: minAlertNum,
        description: formDescription,
        images: [imageUrl || '/images/product-placeholder.png'],
      });
    } else {
      addProduct({
        name: formName,
        slug: formName.toLowerCase().replace(/ /g, '-'),
        sku: formSku,
        category: formCategory,
        brand: formBrand,
        supplierName: formSupplierName.trim() || undefined,
        price: priceNum,
        salePrice: null,
        cost: costNum,
        unitsPerCase: unitsPerCase || undefined,
        purchasePricePerCaseHTG: purchaseCaseHTG ?? undefined,
        salePricePerUnitHTG: saleUnitHTG,
        salePricePerCaseHTG: saleCaseHTG ?? undefined,
        lotSizeUnits: lotSizeUnits ?? undefined,
        lotPriceHTG: lotPriceHTG ?? undefined,
        stock: stockNum,
        minStockAlert: minAlertNum,
        description: formDescription,
        images: [imageUrl || '/images/product-placeholder.png'],
        status: 'published',
        channels: ['website', 'pos', 'marketplace'],
        locationStocks: { [activeLocation.id]: stockNum },
      });
    }

    setIsAddModalOpen(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {activeTab === 'categories' ? 'Catégories de produits' : 'Produits & Catalogue E-commerce'}
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {activeTab === 'categories' ? (categoryViewSelection ? `Produits de la catégorie ${categoryViewSelection} · ${activeLocation.name}` : `Catégories de ${activeLocation.name}`) : 'Gérez votre inventaire centralisé synchronisé sur votre site web, la caisse POS et la Marketplace Haïti.'}
          </p>
        </div>

        {activeTab !== 'categories' && <button
          onClick={() => handleOpenAddModal()}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-sm transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Nouveau Produit
        </button>}
      </div>

      {activeTab === 'categories' ? (
        <>
          {!categoryViewSelection && <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">Ajouter une catégorie</h2>
            <div className="flex gap-2">
              <input value={newCategory} onChange={(event) => setNewCategory(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addCategory(); } }} placeholder="Nom de la catégorie" className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
              <button type="button" onClick={addCategory} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white">Ajouter</button>
            </div>
          </section>}
          {categoryViewSelection && <button type="button" onClick={() => setCategoryViewSelection(null)} className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">← Toutes les catégories</button>}
          {!categoryViewSelection ? <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {branchCategories.map((category) => {
              const count = branchProducts.filter((product) => product.category === category).length;
              return <button key={category} type="button" onClick={() => setCategoryViewSelection(category)} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"><TagIcon className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><strong className="block truncate text-sm text-slate-900 dark:text-white">{category}</strong><span className="mt-1 block text-xs text-slate-500">{count} produit{count === 1 ? '' : 's'}</span></span>
                <span className="text-xs font-semibold text-emerald-700">Voir</span>
              </button>;
            })}
          </section> : <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {branchProducts.filter((product) => product.category === categoryViewSelection).map((product) => <article key={product.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <img src={product.images[0] || '/images/product-placeholder.png'} alt="" className="h-14 w-14 rounded-xl bg-slate-100 object-cover" />
              <div className="min-w-0 flex-1"><h2 className="truncate text-sm font-bold text-slate-900 dark:text-white">{product.name}</h2><p className="mt-1 truncate text-xs text-slate-500">SKU : {product.sku}</p><p className="mt-1 text-xs font-semibold text-emerald-700">Stock : {product.locationStocks?.[activeLocation.id] ?? 0}</p></div>
            </article>)}
            {branchProducts.filter((product) => product.category === categoryViewSelection).length === 0 && <p className="text-sm text-slate-500">Aucun produit dans cette catégorie pour cette succursale.</p>}
          </section>}
        </>
      ) : <>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="search-field flex items-center gap-2.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border w-full md:w-80 text-xs">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher par nom, SKU ou marque..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-slate-900 dark:text-white placeholder-slate-400 outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 outline-none"
          >
            <option value="all">Toutes les Catégories</option>
            {categories.filter((c) => c !== 'all').map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 outline-none"
          >
            <option value="all">Tous les Statuts</option>
            <option value="published">Publiés</option>
            <option value="draft">Brouillons</option>
            <option value="archived">Archivés</option>
          </select>
          <div className="flex shrink-0 items-center rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-950" aria-label="Affichage des produits">
            <button type="button" onClick={() => setDisplayMode('cards')} aria-label="Afficher en cartes" title="Cartes" className={`rounded-md p-1.5 ${displayMode === 'cards' ? 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white' : 'text-slate-400'}`}><LayoutGrid className="h-4 w-4" /></button>
            <button type="button" onClick={() => setDisplayMode('table')} aria-label="Afficher en tableau" title="Tableau" className={`rounded-md p-1.5 ${displayMode === 'table' ? 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white' : 'text-slate-400'}`}><List className="h-4 w-4" /></button>
          </div>
        </div>
      </div>

      {/* Product Table */}
      {displayMode === 'table' ? <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850">
                <th className="py-3.5 px-4 font-semibold">Produit</th>
                <th className="py-3.5 px-4 font-semibold">SKU & Marque</th>
                <th className="py-3.5 px-4 font-semibold">Prix Public</th>
                <th className="py-3.5 px-4 font-semibold">Coût</th>
                {locationFilterId === 'all' ? (
                  <>
                    {locations.map((location) => <th key={location.id} className="py-3.5 px-4 font-semibold">{location.name}</th>)}
                    <th className="py-3.5 px-4 font-semibold">Total réseau</th>
                    <th className="py-3.5 px-4 font-semibold">Non réparti</th>
                  </>
                ) : (
                  <th className="py-3.5 px-4 font-semibold">Stock · {activeLocation.name}</th>
                )}
                <th className="py-3.5 px-4 font-semibold">Canaux</th>
                <th className="py-3.5 px-4 font-semibold">Statut</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredProducts.map((p) => {
                const stock = getStockForSelectedScope(p);
                const isOutOfStock = stock <= 0;
                const isLowStock = !isOutOfStock && stock <= p.minStockAlert;
                return (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 dark:ring-slate-700 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white truncate max-w-[200px]">{p.name}</p>
                          <p className="text-[11px] text-slate-400">{p.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-mono text-slate-700 dark:text-slate-300 font-medium">{p.sku}</p>
                      <p className="text-[10px] text-slate-400">{p.brand}</p>
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {p.salePrice ? (
                        <div className="flex flex-col">
                          <span className="text-emerald-600">{formatMoney(p.salePrice)}</span>
                          <span className="text-[10px] text-slate-400 line-through">{formatMoney(p.price)}</span>
                        </div>
                      ) : (
                        formatMoney(p.price)
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {formatMoney(p.cost)}
                    </td>
                    {locationFilterId === 'all' ? (
                      <>
                        {locations.map((location) => (
                          <td key={location.id} className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                            {p.locationStocks?.[location.id] ?? 0}
                          </td>
                        ))}
                        <td className="py-3 px-4 font-extrabold">{Object.values(p.locationStocks || {}).reduce((total, quantity) => total + quantity, 0)} unités</td>
                        <td className="py-3 px-4 text-amber-600">{Object.keys(p.locationStocks || {}).length === 0 ? p.stock : 0}</td>
                      </>
                    ) : (
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className={`font-bold ${isLowStock ? 'text-amber-500' : 'text-slate-900 dark:text-white'}`}>
                            {stock} unités
                          </span>
                          {isLowStock && <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[9px] font-bold">FAIBLE</span>}
                        </div>
                      </td>
                    )}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        {p.channels.includes('website') && <span title="Site Web"><Globe className="w-3.5 h-3.5 text-blue-500" /></span>}
                        {p.channels.includes('pos') && <span title="POS Caisse"><Store className="w-3.5 h-3.5 text-emerald-500" /></span>}
                        {p.channels.includes('marketplace') && <span title="Marketplace Haïti"><Tag className="w-3.5 h-3.5 text-cyan-500" /></span>}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenAddModal(p)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rkhub-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Modifier"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div> : <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {filteredProducts.map((product) => {
          const isFeatured = featuredProductIds.has(product.id);
          const stock = getStockForSelectedScope(product);
          const isOutOfStock = stock <= 0;
          const isLowStock = !isOutOfStock && stock <= product.minStockAlert;
          return <article key={product.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative p-2.5">
              <img src={product.images[0] || '/images/product-placeholder.png'} alt={product.name} className="h-28 w-full rounded-xl bg-slate-100 object-cover" />
              <button type="button" title={isFeatured ? 'Retirer des produits phares' : 'Ajouter aux produits phares'} aria-label={isFeatured ? 'Retirer des produits phares' : 'Ajouter aux produits phares'} onClick={() => toggleFeaturedProduct(product.id)} className={`absolute left-5 top-5 flex h-7 w-7 items-center justify-center rounded-full shadow transition-colors ${isFeatured ? 'bg-amber-400 text-amber-950' : 'bg-slate-200 text-slate-500 hover:bg-amber-200'}`}><Star className="h-4 w-4 fill-current" /></button>
              <span className="absolute right-5 top-5 rounded-md bg-slate-900/85 px-2 py-1 text-[10px] font-bold text-white">{stock} en stock</span>
            </div>
            <div className="px-2.5 pb-2.5">
              <div className="flex items-start justify-between gap-2"><div className="min-w-0"><h2 className="truncate text-sm font-bold text-slate-900 dark:text-white">{product.name}</h2><p className="mt-1 truncate text-[10px] text-slate-400">SKU : {product.sku}</p></div><span className={`mt-0.5 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${product.status === 'published' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'}`}>{product.status}</span></div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 dark:border-slate-800"><div><p className="font-extrabold text-rose-600">{formatMoney(product.salePrice || product.price)}</p>{isOutOfStock ? <p className="mt-0.5 text-[9px] font-semibold text-red-600">Rupture</p> : isLowStock && <p className="mt-0.5 text-[9px] font-semibold text-amber-600">Stock faible</p>}</div><div className="flex items-center gap-1"><button type="button" onClick={() => handleOpenAddModal(product)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white" title="Modifier"><Edit2 className="h-4 w-4" /></button><button type="button" onClick={() => deleteProduct(product.id)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30" title="Supprimer"><Trash2 className="h-4 w-4" /></button></div></div>
              {locationFilterId === 'all' && <div className="mt-2 space-y-0.5 border-t border-slate-100 pt-2 dark:border-slate-800">{locations.map((location) => <p key={location.id} className="text-[9px] text-slate-500">{location.name}: {product.locationStocks?.[location.id] ?? 0}</p>)}{Object.keys(product.locationStocks || {}).length === 0 && product.stock > 0 && <p className="text-[9px] font-semibold text-amber-600">Stock non réparti: {product.stock}</p>}</div>}
            </div>
          </article>;
        })}
      </div>}
      </>}

      {/* Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {editingProduct ? 'Modifier le produit' : 'Ajouter un nouveau produit'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">Nom du produit *</label>
                  <input type="text" required value={formName} onChange={(event) => setFormName(event.target.value)} placeholder="Ex: Cuisse de poulet, Huile de cuisson..." className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Catégorie *</label>
                    <button type="button" onClick={() => setIsAddingCategory((open) => !open)} className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700">＋ Ajouter une catégorie</button>
                  </div>
                  <select required value={formCategory} onChange={(event) => setFormCategory(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    {categoryOptions.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                  {isAddingCategory && <div className="mt-2 flex gap-2"><input autoFocus value={newCategory} onChange={(event) => setNewCategory(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addCategory(); } }} placeholder="Nom de la catégorie" className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white" /><button type="button" onClick={addCategory} className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white">Ajouter</button></div>}
                </div>
              </div>

              <section className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center justify-between gap-2"><h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100"><Boxes className="h-4 w-4" />Conditionnement & achat (caisse / carton)</h4><span className="text-[10px] text-slate-500">Optionnel si vendu uniquement à l’unité</span></div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Quantité par caisse (unités)<input type="number" min="1" value={formUnitsPerCase} onChange={(event) => setFormUnitsPerCase(event.target.value)} placeholder="Ex: 12" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /><span className="mt-1 block text-[10px] text-slate-400">Nombre d’unités contenues dans une caisse</span></label>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Prix d’achat (par caisse) · HTG<input type="number" min="0" step="0.01" value={formPurchaseCaseHTG} onChange={(event) => setFormPurchaseCaseHTG(event.target.value)} placeholder="Ex: 12500" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /><span className="mt-1 block text-[10px] text-slate-400">Prix total payé au fournisseur pour une caisse</span></label>
                </div>
              </section>

              <section className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center justify-between gap-2"><h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100"><Package className="h-4 w-4" />Stock initial · {activeLocation.name}</h4><span className="text-[10px] text-slate-500">Décomposition en caisses entières et unités ouvertes</span></div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Quantité de caisses en stock<input type="number" min="0" value={formCaseCount} disabled={Boolean(editingProduct && locationFilterId === 'all')} onChange={(event) => setFormCaseCount(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white disabled:opacity-60" /><span className="mt-1 block text-[10px] text-slate-400">Nombre de caisses complètes et fermées</span></label>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Unités en détail actuellement<input type="number" min="0" value={formLooseUnits} disabled={Boolean(editingProduct && locationFilterId === 'all')} onChange={(event) => setFormLooseUnits(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white disabled:opacity-60" /><span className="mt-1 block text-[10px] text-slate-400">Unités déjà ouvertes ou vendues à l’unité</span></label>
                </div>
                {editingProduct && locationFilterId === 'all' && <p className="text-[10px] text-slate-500">Choisissez une succursale pour modifier son stock.</p>}
              </section>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Prix de vente en détail (par unité) · HTG *<input type="number" required min="0.01" step="0.01" value={formSaleUnitHTG} onChange={(event) => setFormSaleUnitHTG(event.target.value)} placeholder="Ex: 1250.00" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Prix de vente par caisse · HTG (optionnel)<input type="number" min="0" step="0.01" value={formSaleCaseHTG} onChange={(event) => setFormSaleCaseHTG(event.target.value)} placeholder="Ex: 14800.00" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /><span className="mt-1 block text-[10px] font-normal text-slate-400">Prix spécial si le client achète la caisse entière</span></label>
              </div>

              <section className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-center justify-between gap-2"><h4 className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100"><Package className="h-4 w-4" />Vente en lot (optionnel)</h4><span className="text-[10px] text-slate-500">Ex: paquet de 3 ou 6 unités</span></div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Taille du lot (unités)<input type="number" min="1" value={formLotSizeUnits} onChange={(event) => setFormLotSizeUnits(event.target.value)} placeholder="Ex: 3 ou 6 unités" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Prix du lot · HTG<input type="number" min="0" step="0.01" value={formLotPriceHTG} onChange={(event) => setFormLotPriceHTG(event.target.value)} placeholder="Ex: 3500.00" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
                </div>
              </section>

              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">Stock minimum (alerte réapprovisionnement) *<input type="number" min="0" required value={formMinAlert} onChange={(event) => setFormMinAlert(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">SKU (référence unique) *<input type="text" required value={formSku} onChange={(event) => setFormSku(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-mono dark:border-slate-700 dark:bg-slate-800 dark:text-white" /></label>
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2"><label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Fournisseur</label><button type="button" onClick={() => setIsAddingSupplier((open) => !open)} className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300">＋ Ajouter un fournisseur</button></div>
                  <select value={formSupplierName} onChange={(event) => setFormSupplierName(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"><option value="">Choisir un fournisseur</option>{supplierOptions.map((supplier) => <option key={supplier} value={supplier}>{supplier}</option>)}</select>
                  {isAddingSupplier && <div className="mt-2 flex gap-2"><input autoFocus value={newSupplier} onChange={(event) => setNewSupplier(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addSupplier(); } }} placeholder="Nom du fournisseur" className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-white" /><button type="button" onClick={addSupplier} className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white">Ajouter</button></div>}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Image du produit
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
                  {formImagePreview || formImage ? (
                    <img src={formImagePreview || formImage} alt="Aperçu du produit" className="h-14 w-14 rounded-lg bg-white object-cover" />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white text-slate-400 dark:bg-slate-700"><ImagePlus className="h-6 w-6" /></div>
                  )}
                  <div className="min-w-0 flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.target.files?.[0] || null;
                        if (file && file.size > 5 * 1024 * 1024) {
                          addNotification('error', 'Image trop volumineuse', 'Choisissez une image de 5 Mo maximum.');
                          event.target.value = '';
                          setFormImageFile(null);
                          setFormImagePreview('');
                          return;
                        }
                        setFormImageFile(file);
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () => setFormImagePreview(typeof reader.result === 'string' ? reader.result : '');
                          reader.readAsDataURL(file);
                        } else {
                          setFormImagePreview('');
                        }
                      }}
                      className="w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-200 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-800 dark:text-slate-300 dark:file:bg-slate-700 dark:file:text-white"
                    />
                    <p className="mt-1 truncate text-[10px] text-slate-500">{formImageFile?.name || 'PNG, JPG ou WEBP · 5 Mo maximum'}</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none resize-none"
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex flex-wrap items-center justify-between gap-2"><p className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"><Sparkles className="h-4 w-4 text-emerald-600" />Stock total : {initialStockTotal} unité(s)</p><span className="font-mono text-[11px] font-semibold text-slate-500">({formCaseCount || 0} caisse(s) de {formUnitsPerCase || 0} unité(s) + {formLooseUnits || 0} en détail)</span></div>
                <div className="mt-2 border-t border-slate-200 pt-2 text-xs text-slate-500 dark:border-slate-700">Coût unitaire d’achat : <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{formatHTG(configuredUnitCostHTG)}</span></div>
              </div>

              <section className="space-y-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white"><TrendingUp className="h-4 w-4 text-rose-600" />Aperçu de la marge & bénéfice commercial</h4>{configuredUnitCostHTG > 0 && unitSalePriceHTG < configuredUnitCostHTG && <span className="flex items-center gap-1 rounded-full border border-rose-200 bg-white px-2.5 py-1 text-[10px] font-bold text-rose-600 dark:border-rose-900 dark:bg-slate-900"><CircleAlert className="h-3.5 w-3.5" />Vente à perte ({unitMargin.percentage.toFixed(1)}%)</span>}</div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {profitCard('Vente unité (1x)', unitSalePriceHTG, configuredUnitCostHTG, unitMargin, configuredUnitCostHTG > 0 && unitSalePriceHTG > 0)}
                  {profitCard(`Vente lot (${lotSize || 0} unités)`, lotSalePriceHTG, configuredUnitCostHTG * lotSize, lotMargin, lotSize > 0 && lotSalePriceHTG > 0 && configuredUnitCostHTG > 0)}
                  {profitCard('Vente carton', caseSalePriceHTG, Number(formPurchaseCaseHTG) || configuredUnitCostHTG * (Number(formUnitsPerCase) || 0), caseMargin, Number(formUnitsPerCase) > 0 && caseSalePriceHTG > 0 && configuredUnitCostHTG > 0)}
                </div>
              </section>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={isUploadingImage}
                  className="px-5 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold shadow-sm disabled:cursor-wait disabled:opacity-60"
                >
                  {isUploadingImage ? 'Téléversement…' : editingProduct ? 'Mettre à jour' : 'Enregistrer le Produit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


