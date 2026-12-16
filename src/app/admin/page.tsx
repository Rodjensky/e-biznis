'use client';

import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Building2,
  Package,
  Zap,
  Flame,
  MessageSquare,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Eye,
  EyeOff,
  ExternalLink,
  Search,
  RefreshCw,
  ShieldCheck,
  Globe,
  Sliders,
  Save,
  X,
  Lock,
  Mail,
  User,
  Phone,
  MapPin,
  DollarSign,
  Tag,
  Check,
  TrendingUp,
  Star
} from 'lucide-react';

export default function AdminPage() {
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('pitonrodjy@gmail.com');
  const [password, setPassword] = useState('Pitonrp8$');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [loginSuccessToast, setLoginSuccessToast] = useState(false);

  // Navigation tab
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'businesses' | 'products' | 'top-searched' | 'flash' | 'settings'
  >('dashboard');

  // Data states
  const [stats, setStats] = useState<any>({
    totalBusinesses: 0,
    totalProducts: 0,
    totalFlashDeals: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalUsers: 0,
  });
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Search & Filters
  const [businessSearch, setBusinessSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [topSearchedSearch, setTopSearchedSearch] = useState('');

  // Initial fallback for Top Searched Products (featured on public Accueil)
  const initialTopSearched = [
    {
      id: 'p-starlink-v4',
      name: 'Starlink Standard Kit V4 (Dernière Génération)',
      category: 'Réseaux & Télécoms',
      brand: 'Starlink',
      price: 499,
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
      badge: '🔥 #1 Plus Recherché',
      seller: 'TechNova Haïti',
      department: 'Ouest (Pétion-Ville)',
      desc: 'Connexion Internet satellitaire ultra haut débit 250 Mbps illimitée, fonctionnant sur tout le territoire national haïtien sans interruption.',
      features: ['Internet illimité 250 Mbps', 'Fonctionne partout en Haïti', 'Résistant aux intempéries'],
      isActive: true,
    },
    {
      id: 'p-hp-probook-i7',
      name: 'Laptop HP ProBook 450 G10 Core i7 (32GB RAM / 1TB SSD)',
      category: 'Informatique & Bureautique',
      brand: 'HP',
      price: 749,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80',
      badge: '⭐ Meilleur Vendeur',
      seller: 'TechNova Haïti',
      department: 'Ouest (Pétion-Ville)',
      desc: 'Ordinateur portable professionnel haute performance pour entreprises, ingénieurs et créateurs. Clavier rétroéclairé et batterie longue autonomie.',
      features: ['Intel Core i7 13ème Gén', '32 GB RAM DDR4', 'SSD 1TB Ultra-Rapide'],
      isActive: true,
    },
    {
      id: 'p-inverter-mppt-3500w',
      name: 'Inverter Solaire Hybride 3.5kW 24V Pure Sine Wave MPPT 100A',
      category: 'Énergie Solaire & Onduleurs',
      brand: 'Must Solar',
      price: 649,
      image: '/images/inverter_solaire_hybride.jpg',
      badge: '⚡ Autonomie Énergie 24/7',
      seller: 'Solaire Haïti & Énergie',
      department: 'Ouest (Delmas)',
      desc: 'Onduleur hybride intelligent 3500W onde sinusoïdale pure avec contrôleur MPPT 100A intégré. Idéal pour alimentation continue maison, bureaux et kits Starlink.',
      features: ['Sortie Pur Sinus 3500W (Crête 7000W)', 'Contrôleur MPPT 100A Haute Efficacité', 'Compatible Batteries Gel, AGM & Lithium'],
      isActive: true,
    },
  ];

  // Top Searched Products State (featured on public Accueil)
  const [topSearchedList, setTopSearchedList] = useState<any[]>(initialTopSearched);

  const [isTopSearchedModalOpen, setIsTopSearchedModalOpen] = useState(false);
  const [editingTopSearched, setEditingTopSearched] = useState<any | null>(null);
  const [topSearchedForm, setTopSearchedForm] = useState({
    id: '',
    name: '',
    category: 'Réseaux & Télécoms',
    brand: 'Starlink',
    price: 499,
    badge: '🔥 #1 Plus Recherché',
    seller: 'TechNova Haïti',
    department: 'Ouest (Pétion-Ville)',
    image: '',
    desc: '',
    featuresText: 'Caractéristique 1\nCaractéristique 2\nCaractéristique 3',
    isActive: true,
  });

  // Modals for CRUD
  const [isBusinessModalOpen, setIsBusinessModalOpen] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<any | null>(null);
  const [businessForm, setBusinessForm] = useState({
    id: '',
    name: '',
    legalName: '',
    slug: '',
    tagline: '',
    category: 'Technologie & Informatique',
    department: 'Ouest',
    commune: 'Pétion-Ville',
    address: 'Pétion-Ville, Haïti',
    phone: '+509 3800-0000',
    email: '',
    websiteUrl: '',
    logo: '',
    coverImage: '',
    plan: 'standard',
    isVerified: true,
  });

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [productForm, setProductForm] = useState({
    id: '',
    name: '',
    category: 'Technologie & Informatique',
    brand: 'Générique',
    price: 0,
    salePrice: '' as string | number,
    cost: 0,
    stock: 10,
    description: '',
    images: '',
    status: 'published',
  });

  // Settings / Password Change Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordChangeStatus, setPasswordChangeStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const showToast = (type: 'success' | 'error' | 'info', text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Check saved session
  useEffect(() => {
    const saved = localStorage.getItem('ebiznis_admin_auth');
    if (saved === 'true') {
      setIsLoggedIn(true);
      fetchAdminData();
    }
  }, []);

  const fetchAdminData = async () => {
    setLoadingData(true);
    try {
      // 1. Stats
      try {
        const statsRes = await fetch('/api/admin/stats').then((r) => r.json());
        if (statsRes?.stats) setStats(statsRes.stats);
      } catch (e) {
        console.error('Stats fetch error:', e);
      }

      // 2. Businesses
      try {
        const bizRes = await fetch('/api/admin/businesses').then((r) => r.json());
        if (Array.isArray(bizRes)) setBusinesses(bizRes);
      } catch (e) {
        console.error('Businesses fetch error:', e);
      }

      // 3. Products
      try {
        const prodRes = await fetch('/api/admin/products').then((r) => r.json());
        if (Array.isArray(prodRes)) setProducts(prodRes);
      } catch (e) {
        console.error('Products fetch error:', e);
      }

      // 4. Top Searched Products
      try {
        const topRes = await fetch('/api/top-searched').then((r) => r.json());
        if (topRes?.products && Array.isArray(topRes.products) && topRes.products.length > 0) {
          setTopSearchedList(topRes.products);
        }
      } catch (e) {
        console.error('Top searched fetch error:', e);
      }
    } finally {
      setLoadingData(false);
    }
  };

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Identifiants incorrects.');
        setAuthLoading(false);
        return;
      }

      setIsLoggedIn(true);
      localStorage.setItem('ebiznis_admin_auth', 'true');
      setLoginSuccessToast(true);
      setTimeout(() => setLoginSuccessToast(false), 4000);
      fetchAdminData();
    } catch (err) {
      setAuthError('Erreur de connexion au serveur.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('ebiznis_admin_auth');
    showToast('info', 'Déconnexion effectuée.');
  };

  // Business CRUD
  const handleOpenBusinessModal = (b?: any) => {
    if (b) {
      setEditingBusiness(b);
      setBusinessForm({
        id: b.id,
        name: b.name || '',
        legalName: b.legalName || b.name || '',
        slug: b.slug || '',
        tagline: b.tagline || '',
        category: b.category || 'Technologie & Informatique',
        department: b.department || 'Ouest',
        commune: b.commune || 'Pétion-Ville',
        address: b.address || '',
        phone: b.phone || '',
        email: b.email || '',
        websiteUrl: b.websiteUrl || '',
        logo: b.logo || '',
        coverImage: b.coverImage || '',
        plan: b.plan || 'standard',
        isVerified: b.isVerified ?? true,
      });
    } else {
      setEditingBusiness(null);
      setBusinessForm({
        id: `biz_${Date.now().toString().slice(-4)}`,
        name: '',
        legalName: '',
        slug: '',
        tagline: '',
        category: 'Technologie & Informatique',
        department: 'Ouest',
        commune: 'Pétion-Ville',
        address: 'Pétion-Ville, Haïti',
        phone: '+509 3800-0000',
        email: '',
        websiteUrl: '',
        logo: '',
        coverImage: '',
        plan: 'standard',
        isVerified: true,
      });
    }
    setIsBusinessModalOpen(true);
  };

  const handleSaveBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingBusiness ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/businesses', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(businessForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');

      showToast('success', editingBusiness ? 'Entreprise mise à jour !' : 'Entreprise créée avec succès !');
      setIsBusinessModalOpen(false);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de l’enregistrement.');
    }
  };

  const handleDeleteBusiness = async (id: string, name: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer définitivement l'entreprise "${name}" ?`)) return;
    try {
      const res = await fetch(`/api/admin/businesses?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');
      showToast('success', `Entreprise "${name}" supprimée.`);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de la suppression.');
    }
  };

  // Product CRUD
  const handleOpenProductModal = (p?: any) => {
    if (p) {
      setEditingProduct(p);
      setProductForm({
        id: p.id,
        name: p.name || '',
        category: p.category || 'Technologie & Informatique',
        brand: p.brand || 'Générique',
        price: p.price || 0,
        salePrice: p.salePrice || '',
        cost: p.cost || 0,
        stock: p.stock || 0,
        description: p.description || '',
        images: Array.isArray(p.images) ? p.images[0] || '' : p.images || '',
        status: p.status || 'published',
      });
    } else {
      setEditingProduct(null);
      setProductForm({
        id: `prod_${Date.now().toString().slice(-4)}`,
        name: '',
        category: 'Technologie & Informatique',
        brand: 'Générique',
        price: 100,
        salePrice: '',
        cost: 70,
        stock: 15,
        description: '',
        images: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&fit=crop',
        status: 'published',
      });
    }
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingProduct ? 'PUT' : 'POST';
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        salePrice: productForm.salePrice ? Number(productForm.salePrice) : null,
        cost: Number(productForm.cost),
        stock: Number(productForm.stock),
        images: productForm.images ? [productForm.images] : [],
      };

      const res = await fetch('/api/admin/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');

      showToast('success', editingProduct ? 'Article mis à jour !' : 'Article créé avec succès !');
      setIsProductModalOpen(false);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de l’enregistrement.');
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer l'article "${name}" ?`)) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');
      showToast('success', `Article "${name}" supprimé.`);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de la suppression.');
    }
  };

  // Top Searched Products Modal Handlers
  const handleOpenTopSearchedModal = (item?: any) => {
    if (item) {
      setEditingTopSearched(item);
      setTopSearchedForm({
        id: item.id,
        name: item.name,
        category: item.category,
        brand: item.brand,
        price: item.price,
        badge: item.badge,
        seller: item.seller,
        department: item.department,
        image: item.image,
        desc: item.desc,
        featuresText: (item.features || []).join('\n'),
        isActive: item.isActive ?? true,
      });
    } else {
      setEditingTopSearched(null);
      setTopSearchedForm({
        id: `p-searched-${Date.now().toString().slice(-4)}`,
        name: '',
        category: 'Technologie & Informatique',
        brand: 'Générique',
        price: 299,
        badge: '🔥 #1 Plus Recherché',
        seller: 'TechNova Haïti',
        department: 'Ouest (Pétion-Ville)',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80',
        desc: 'Description du produit très recherché...',
        featuresText: 'Haute performance\nLivraison rapide partout en Haïti\nGarantie 1 an',
        isActive: true,
      });
    }
    setIsTopSearchedModalOpen(true);
  };

  const handleSaveTopSearched = async (e: React.FormEvent) => {
    e.preventDefault();
    const features = topSearchedForm.featuresText
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    const payload = {
      ...topSearchedForm,
      features,
      price: Number(topSearchedForm.price),
    };

    try {
      if (editingTopSearched) {
        const res = await fetch('/api/top-searched', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'Erreur');
        showToast('success', 'Produit mis à jour dans la sélection !');
      } else {
        const res = await fetch('/api/top-searched', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'Erreur');
        showToast('success', 'Produit ajouté à la vitrine des plus recherchés !');
      }
      setIsTopSearchedModalOpen(false);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de l’enregistrement.');
    }
  };

  const handleDeleteTopSearched = async (id: string, name: string) => {
    if (!confirm(`Retirer "${name}" des produits les plus recherchés ?`)) return;
    try {
      const res = await fetch(`/api/top-searched?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Erreur');
      showToast('success', `"${name}" retiré de la liste.`);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de la suppression.');
    }
  };

  // Toggle Flash Deal on product
  const handleToggleFlashDeal = async (product: any) => {
    const isCurrentlyFlash = product.salePrice != null && product.salePrice > 0;
    const newSalePrice = isCurrentlyFlash ? null : Math.round(product.price * 0.85); // 15% discount default

    try {
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: product.id,
          name: product.name,
          price: product.price,
          salePrice: newSalePrice,
          stock: product.stock,
          category: product.category,
          brand: product.brand,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');

      showToast('success', isCurrentlyFlash ? 'Offre flash désactivée.' : `Offre flash activée à $${newSalePrice} !`);
      fetchAdminData();
    } catch (err: any) {
      showToast('error', err.message || 'Erreur lors de la mise à jour de l’offre flash.');
    }
  };

  // Password change
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordChangeStatus(null);

    if (newPassword.length < 4) {
      setPasswordChangeStatus({ type: 'error', text: 'Le mot de passe doit comporter au moins 4 caractères.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordChangeStatus({ type: 'error', text: 'Les deux mots de passe ne correspondent pas.' });
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'pitonrodjy@gmail.com',
          currentPassword,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setPasswordChangeStatus({ type: 'error', text: data.error || 'Erreur lors de la modification.' });
        return;
      }

      setPasswordChangeStatus({ type: 'success', text: 'Mot de passe modifié avec succès dans la base de données !' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showToast('success', 'Nouveau mot de passe enregistré !');
    } catch (err) {
      setPasswordChangeStatus({ type: 'error', text: 'Erreur réseau.' });
    } finally {
      setPasswordLoading(false);
    }
  };

  // Filtered lists
  const filteredBusinesses = businesses.filter(
    (b) =>
      b.name.toLowerCase().includes(businessSearch.toLowerCase()) ||
      b.category.toLowerCase().includes(businessSearch.toLowerCase()) ||
      b.commune.toLowerCase().includes(businessSearch.toLowerCase())
  );

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.brand.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredTopSearched = topSearchedList.filter(
    (p) =>
      (p.name || '').toLowerCase().includes(topSearchedSearch.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(topSearchedSearch.toLowerCase()) ||
      (p.seller || '').toLowerCase().includes(topSearchedSearch.toLowerCase()) ||
      (p.badge || '').toLowerCase().includes(topSearchedSearch.toLowerCase())
  );

  const flashProducts = products.filter((p) => p.salePrice != null && p.salePrice > 0);

  // 1. IF NOT LOGGED IN: Render Login screen matching Image 1
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 p-4 font-sans text-slate-800">
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 sm:p-10 space-y-7 relative animate-fade-in">
          {/* Logo e-biznis */}
          <div className="flex flex-col items-center text-center space-y-3">
            <img
              src="/images/e-biznis_logo_2-removebg.png"
              alt="e-biznis"
              className="h-14 w-auto max-w-[210px] object-contain"
            />
            <p className="text-xs text-slate-500 font-medium">
              Connectez-vous pour accéder à l'administration.
            </p>
          </div>

          {/* Auth Error */}
          {authError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre-email@gmail.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-blue-50/60 border border-blue-200/90 text-xs font-semibold text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mot de passe"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-blue-50/60 border border-blue-200/90 text-xs font-semibold text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500 transition-all pr-14"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  title={showPassword ? 'Masquer' : 'Afficher'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-slate-600 hover:text-[#00209F] underline font-medium cursor-pointer"
              >
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 rounded-xl bg-[#070e24] hover:bg-[#0f1d47] text-white font-extrabold text-xs tracking-wide shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              {authLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Connexion en cours...</span>
                </>
              ) : (
                <span>Se connecter</span>
              )}
            </button>
          </form>

          {/* Quick test credentials hint */}
          <div className="pt-2 text-center text-[11px] text-slate-400 border-t border-slate-100">
            Identifiants configurés : <span className="font-bold text-slate-600">pitonrodjy@gmail.com</span> / <span className="font-bold text-slate-600">Pitonrp8$</span>
          </div>
        </div>

        {/* Forgot password modal */}
        {showForgotModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-slate-900 text-sm">Rappel Mot de Passe Admin</h3>
                <button onClick={() => setShowForgotModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600">
                Votre mot de passe Super Admin initial est :
              </p>
              <div className="p-3 bg-slate-100 rounded-xl text-center font-mono font-bold text-slate-900 text-sm select-all">
                Pitonrp8$
              </div>
              <button
                onClick={() => setShowForgotModal(false)}
                className="w-full py-2.5 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white text-xs font-bold transition-colors"
              >
                Compris
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. LOGGED IN ADMIN DASHBOARD LAYOUT matching Image 2
  return (
    <div className="min-h-screen w-full flex bg-slate-50 font-sans text-slate-800">
      {/* Toast Notification Top Right (like image 2) */}
      {loginSuccessToast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-200 text-emerald-700 shadow-xl text-xs font-bold animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Connexion réussie</span>
        </div>
      )}

      {toastMessage && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-xl text-xs font-bold animate-fade-in ${
            toastMessage.type === 'success'
              ? 'bg-emerald-600 text-white'
              : toastMessage.type === 'error'
              ? 'bg-red-600 text-white'
              : 'bg-slate-900 text-white'
          }`}
        >
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : toastMessage.type === 'error' ? (
            <XCircle className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* LEFT SIDEBAR (matching Image 2) */}
      <aside className="w-64 min-w-[16rem] bg-white border-r border-slate-200/90 flex flex-col justify-between select-none shadow-xs">
        <div>
          {/* Top Brand with e-biznis logo */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
            <img
              src="/images/e-biznis_logo_2-removebg.png"
              alt="e-biznis"
              className="h-10 w-auto max-w-[155px] object-contain"
            />
            <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#00209F] text-[9px] font-black uppercase tracking-wider">
              Admin
            </span>
          </div>

          {/* Navigation items list */}
          <nav className="p-3 space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-blue-50 text-[#00209F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className={`w-4 h-4 ${activeTab === 'dashboard' ? 'text-[#00209F]' : 'text-slate-400'}`} />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('businesses')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'businesses'
                  ? 'bg-blue-50 text-[#00209F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Building2 className={`w-4 h-4 ${activeTab === 'businesses' ? 'text-[#00209F]' : 'text-slate-400'}`} />
              <span>Entreprises</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-blue-50 text-[#00209F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Package className={`w-4 h-4 ${activeTab === 'products' ? 'text-[#00209F]' : 'text-slate-400'}`} />
              <span>Articles / Produits</span>
            </button>

            {/* NEW SECTION: Produits les plus recherchés */}
            <button
              onClick={() => setActiveTab('top-searched')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'top-searched'
                  ? 'bg-blue-50 text-[#00209F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Flame className={`w-4 h-4 ${activeTab === 'top-searched' ? 'text-[#00209F]' : 'text-slate-400'}`} />
              <span>Plus recherchés</span>
            </button>

            <button
              onClick={() => setActiveTab('flash')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'flash'
                  ? 'bg-blue-50 text-[#00209F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Zap className={`w-4 h-4 ${activeTab === 'flash' ? 'text-[#00209F]' : 'text-slate-400'}`} />
              <span>Offres Flash</span>
            </button>

            <div className="pt-3 pb-1 border-t border-slate-100 my-2">
              <span className="px-3.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Configuration
              </span>
            </div>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-blue-50 text-[#00209F] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Settings className={`w-4 h-4 ${activeTab === 'settings' ? 'text-[#00209F]' : 'text-slate-400'}`} />
              <span>Paramètres (Admin)</span>
            </button>
          </nav>
        </div>

        {/* Bottom User Card matching Image 2 */}
        <div className="p-3 border-t border-slate-100 space-y-2">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-black text-xs flex items-center justify-center shadow-xs">
              P
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-amber-600" />
                <span className="font-extrabold text-xs text-slate-900 truncate">Super Admin</span>
              </div>
              <span className="text-[10px] text-slate-500 truncate" title="pitonrodjy@gmail.com">
                pitonrodjy@gmail.com
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEW */}
      <main className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              {activeTab === 'dashboard' && 'Tableau de Bord Super Admin'}
              {activeTab === 'businesses' && 'Gestion des Entreprises'}
              {activeTab === 'products' && 'Gestion des Articles & Produits'}
              {activeTab === 'top-searched' && 'Produits les Plus Recherchés en Haïti (Vitrine Accueil)'}
              {activeTab === 'flash' && 'Gestion des Offres Flash & Promotions'}
              {activeTab === 'settings' && 'Paramètres & Sécurité Super Admin'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Plateforme de gouvernance e-biznis Haïti
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchAdminData}
              disabled={loadingData}
              className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              title="Actualiser les données"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Actualiser</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span>Voir le Site Public</span>
            </a>
          </div>
        </div>

        {/* 1. DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Entreprises Créées</span>
                  <Building2 className="w-4 h-4 text-[#00209F]" />
                </div>
                <div className="text-3xl font-black text-slate-900">{stats.totalBusinesses}</div>
                <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span>Enregistrées sur Supabase</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Articles & Produits</span>
                  <Package className="w-4 h-4 text-slate-400" />
                </div>
                <div className="text-3xl font-black text-slate-900">{stats.totalProducts}</div>
                <div className="text-[11px] text-slate-500 font-medium">Catalogue actif</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Offres Flash Actives</span>
                  <Zap className="w-4 h-4 text-slate-400" />
                </div>
                <div className="text-3xl font-black text-red-600">{stats.totalFlashDeals}</div>
                <div className="text-[11px] text-slate-500 font-medium">Produits en promotion</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-bold uppercase tracking-wider">Utilisateurs Comptes</span>
                  <User className="w-4 h-4 text-slate-400" />
                </div>
                <div className="text-3xl font-black text-slate-900">{stats.totalUsers}</div>
                <div className="text-[11px] text-slate-500 font-medium">Propriétaires & Admins</div>
              </div>
            </div>

            {/* Quick sections: Latest Businesses & Products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Businesses Table */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-900">Entreprises Récentes</h3>
                  <button
                    onClick={() => setActiveTab('businesses')}
                    className="text-xs text-[#00209F] font-bold hover:underline"
                  >
                    Voir tout ({businesses.length})
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {businesses.slice(0, 5).map((b) => (
                    <div key={b.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                          {b.logo ? (
                            <img src={b.logo} alt={b.name} className="w-full h-full object-contain" />
                          ) : (
                            <span className="font-black text-xs text-slate-700">{b.name.slice(0, 2)}</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-slate-900 truncate">{b.name}</h4>
                          <span className="text-[10px] text-slate-500 truncate block">
                            {b.category} · {b.commune}
                          </span>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-[#00209F] uppercase">
                        {b.plan}
                      </span>
                    </div>
                  ))}

                  {businesses.length === 0 && (
                    <div className="py-6 text-center text-xs text-slate-400">
                      Aucune entreprise créée pour le moment.
                    </div>
                  )}
                </div>
              </div>

              {/* Products Table */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-slate-900">Articles en Ligne</h3>
                  <button
                    onClick={() => setActiveTab('products')}
                    className="text-xs text-[#00209F] font-bold hover:underline"
                  >
                    Voir tout ({products.length})
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {products.slice(0, 5).map((p) => (
                    <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                          {p.images && p.images[0] ? (
                            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <Package className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-slate-900 truncate">{p.name}</h4>
                          <span className="text-[10px] text-slate-500 truncate block">
                            {p.brand} · Stock: {p.stock}
                          </span>
                        </div>
                      </div>

                      <span className="font-extrabold text-xs text-slate-900">
                        ${p.price}
                      </span>
                    </div>
                  ))}

                  {products.length === 0 && (
                    <div className="py-6 text-center text-xs text-slate-400">
                      Aucun article créé pour le moment.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. BUSINESSES CRUD TAB */}
        {activeTab === 'businesses' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, secteur, commune..."
                  value={businessSearch}
                  onChange={(e) => setBusinessSearch(e.target.value)}
                  className="search-field w-full pl-9 pr-4 py-2 bg-slate-50 text-xs font-semibold outline-none"
                />
              </div>

              <button
                onClick={() => handleOpenBusinessModal()}
                className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter une Entreprise</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Entreprise</th>
                    <th className="py-3 px-4">Secteur</th>
                    <th className="py-3 px-4">Commune / Dép.</th>
                    <th className="py-3 px-4">Forfait</th>
                    <th className="py-3 px-4">Certification</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBusinesses.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 p-0.5 overflow-hidden flex items-center justify-center">
                            {b.logo ? (
                              <img src={b.logo} alt={b.name} className="w-full h-full object-contain" />
                            ) : (
                              <span className="font-black text-slate-700 text-xs">{b.name.slice(0, 2)}</span>
                            )}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900">{b.name}</div>
                            <div className="text-[10px] text-slate-400 font-normal">{b.phone || b.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{b.category}</td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{b.commune}, {b.department}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-[#00209F] uppercase">
                          {b.plan}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {b.isVerified ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                            <ShieldCheck className="w-3.5 h-3.5" /> Vérifiée
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400 font-medium">Standard</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenBusinessModal(b)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                            title="Modifier"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBusiness(b.id, b.name)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredBusinesses.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-xs text-slate-400">
                        Aucune entreprise trouvée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. PRODUCTS CRUD TAB */}
        {activeTab === 'products' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher par article, marque, catégorie..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="search-field w-full pl-9 pr-4 py-2 bg-slate-50 text-xs font-semibold outline-none"
                />
              </div>

              <button
                onClick={() => handleOpenProductModal()}
                className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un Article</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Article</th>
                    <th className="py-3 px-4">Catégorie</th>
                    <th className="py-3 px-4">Marque</th>
                    <th className="py-3 px-4">Prix Normal</th>
                    <th className="py-3 px-4">Prix Promo (Flash)</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                            {p.images && p.images[0] ? (
                              <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                            ) : (
                              <Package className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900">{p.name}</div>
                            <div className="text-[10px] text-slate-400 font-normal">SKU: {p.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{p.category}</td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{p.brand}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">${p.price}</td>
                      <td className="py-3 px-4">
                        {p.salePrice ? (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
                            <Zap className="w-3 h-3" /> ${p.salePrice}
                          </span>
                        ) : (
                          <button
                            onClick={() => handleToggleFlashDeal(p)}
                            className="text-[11px] text-slate-400 hover:text-red-600 font-semibold underline"
                          >
                            + Mettre en promo
                          </button>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                            p.stock > 5 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {p.stock} unités
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenProductModal(p)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                            title="Modifier"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-xs text-slate-400">
                        Aucun article trouvé.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* NEW TAB: 4. TOP SEARCHED PRODUCTS (PRODUITS LES PLUS RECHERCHÉS) */}
        {activeTab === 'top-searched' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher parmi les plus demandés..."
                  value={topSearchedSearch}
                  onChange={(e) => setTopSearchedSearch(e.target.value)}
                  className="search-field w-full pl-9 pr-4 py-2 bg-slate-50 text-xs font-semibold outline-none"
                />
              </div>

              <button
                onClick={() => handleOpenTopSearchedModal()}
                className="px-4 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter aux Plus Recherchés</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Produit & Image</th>
                    <th className="py-3 px-4">Badge Affiché</th>
                    <th className="py-3 px-4">Catégorie & Marque</th>
                    <th className="py-3 px-4">Vendeur & Localisation</th>
                    <th className="py-3 px-4">Prix ($ USD)</th>
                    <th className="py-3 px-4">Statut</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredTopSearched.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <Package className="w-5 h-5 text-slate-400" />
                            )}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900">{item.name}</div>
                            <div className="text-[10px] text-slate-400 font-normal line-clamp-1">{item.desc}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-black bg-red-50 text-[#D21034] border border-red-200 inline-block">
                          {item.badge}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800 text-xs">{item.category}</div>
                        <div className="text-[10px] text-slate-400">{item.brand}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#00209F] text-xs">{item.seller}</div>
                        <div className="text-[10px] text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#D21034]" /> {item.department}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-black text-slate-900 text-sm">
                        ${item.price}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                          Actif sur l'Accueil
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenTopSearchedModal(item)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors"
                            title="Modifier"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteTopSearched(item.id, item.name)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredTopSearched.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-xs text-slate-400">
                        Aucun produit trouvé dans cette sélection.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. FLASH DEALS TAB */}
        {activeTab === 'flash' && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Article</th>
                    <th className="py-3 px-4">Prix Normal</th>
                    <th className="py-3 px-4">Prix Réduit Flash</th>
                    <th className="py-3 px-4">Économie Client</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {flashProducts.map((p) => {
                    const discount = Math.round(((p.price - p.salePrice) / p.price) * 100);
                    return (
                      <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-bold text-slate-900">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0">
                              {p.images && p.images[0] ? (
                                <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                              ) : (
                                <Package className="w-4 h-4 text-slate-400" />
                              )}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900">{p.name}</div>
                              <div className="text-[10px] text-slate-400 font-normal">{p.category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 line-through text-slate-400 font-semibold">${p.price}</td>
                        <td className="py-3 px-4 font-black text-red-600 text-sm">${p.salePrice}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-700">
                            -{discount}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleToggleFlashDeal(p)}
                            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 font-bold text-xs transition-colors"
                          >
                            Retirer de l'offre flash
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {flashProducts.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-xs text-slate-400">
                        Aucun produit n'est actuellement configuré en offre flash. Allez dans l'onglet "Articles" pour en ajouter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6. SETTINGS / PASSWORD CHANGE TAB */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6 animate-fade-in">
            {/* Super Admin Info Card */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-500 text-white font-black text-base flex items-center justify-center shadow-md">
                  P
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">Rodjensky Emmanuel Piton</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-wider">
                      Super Admin (CMS)
                    </span>
                    <span className="text-xs text-slate-500">pitonrodjy@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Change Password Card */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <Lock className="w-5 h-5 text-[#00209F]" />
                <h3 className="font-extrabold text-sm text-slate-900">
                  Définir & Modifier le Mot de Passe Super Admin
                </h3>
              </div>

              {passwordChangeStatus && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2 ${
                    passwordChangeStatus.type === 'success'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {passwordChangeStatus.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  )}
                  <span>{passwordChangeStatus.text}</span>
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Mot de passe actuel
                  </label>
                  <input
                    type="password"
                    placeholder="Entrez votre mot de passe actuel (ex: Pitonrp8$)"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    placeholder="Nouveau mot de passe sécurisé"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Confirmer le nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    placeholder="Retapez le nouveau mot de passe"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="w-full py-3 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-extrabold text-xs shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  {passwordLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Enregistrement...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Enregistrer le nouveau mot de passe</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: CREATE / EDIT BUSINESS */}
      {isBusinessModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200 my-8 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-900">
                {editingBusiness ? 'Modifier l’Entreprise' : 'Ajouter une Nouvelle Entreprise'}
              </h3>
              <button
                onClick={() => setIsBusinessModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveBusiness} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Nom commercial</label>
                <input
                  type="text"
                  required
                  value={businessForm.name}
                  onChange={(e) => setBusinessForm({ ...businessForm, name: e.target.value })}
                  placeholder="Ex: Solaire Haïti & Énergie"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Secteur / Catégorie</label>
                  <input
                    type="text"
                    required
                    value={businessForm.category}
                    onChange={(e) => setBusinessForm({ ...businessForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Forfait SaaS</label>
                  <select
                    value={businessForm.plan}
                    onChange={(e) => setBusinessForm({ ...businessForm, plan: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="basic">Basic ($20)</option>
                    <option value="standard">Standard ($40)</option>
                    <option value="premium">Premium ($70)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Commune</label>
                  <input
                    type="text"
                    value={businessForm.commune}
                    onChange={(e) => setBusinessForm({ ...businessForm, commune: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Département</label>
                  <input
                    type="text"
                    value={businessForm.department}
                    onChange={(e) => setBusinessForm({ ...businessForm, department: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Téléphone / WhatsApp</label>
                <input
                  type="text"
                  value={businessForm.phone}
                  onChange={(e) => setBusinessForm({ ...businessForm, phone: e.target.value })}
                  placeholder="+509 3800-0000"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">URL Logo (Image)</label>
                <input
                  type="text"
                  value={businessForm.logo}
                  onChange={(e) => setBusinessForm({ ...businessForm, logo: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={businessForm.isVerified}
                    onChange={(e) => setBusinessForm({ ...businessForm, isVerified: e.target.checked })}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-0"
                  />
                  <span>Entreprise certifiée & vérifiée RKHUB</span>
                </label>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBusinessModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold shadow-sm transition-colors"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE / EDIT PRODUCT */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200 my-8 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-900">
                {editingProduct ? 'Modifier l’Article' : 'Ajouter un Nouvel Article'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Nom de l'article</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="Ex: Starlink Standard Kit V4"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Catégorie</label>
                  <input
                    type="text"
                    required
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Marque</label>
                  <input
                    type="text"
                    required
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Prix ($ USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-red-600">Prix Promo (Flash)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Optionnel"
                    value={productForm.salePrice}
                    onChange={(e) => setProductForm({ ...productForm, salePrice: e.target.value })}
                    className="w-full px-3.5 py-2 bg-red-50/50 border border-red-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Stock</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Image URL</label>
                <input
                  type="text"
                  value={productForm.images}
                  onChange={(e) => setProductForm({ ...productForm, images: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold shadow-sm transition-colors"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE / EDIT TOP SEARCHED PRODUCT */}
      {isTopSearchedModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl border border-slate-200 my-8 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <Flame className="w-4 h-4 text-red-500" />
                <span>{editingTopSearched ? 'Modifier le Produit Recherché' : 'Ajouter aux Produits les Plus Recherchés'}</span>
              </h3>
              <button
                onClick={() => setIsTopSearchedModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTopSearched} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Nom du produit</label>
                <input
                  type="text"
                  required
                  value={topSearchedForm.name}
                  onChange={(e) => setTopSearchedForm({ ...topSearchedForm, name: e.target.value })}
                  placeholder="Ex: Starlink Standard Kit V4"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Badge public</label>
                  <input
                    type="text"
                    required
                    value={topSearchedForm.badge}
                    onChange={(e) => setTopSearchedForm({ ...topSearchedForm, badge: e.target.value })}
                    placeholder="Ex: 🔥 #1 Plus Recherché"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Prix ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={topSearchedForm.price}
                    onChange={(e) => setTopSearchedForm({ ...topSearchedForm, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Vendeur / Entreprise</label>
                  <input
                    type="text"
                    required
                    value={topSearchedForm.seller}
                    onChange={(e) => setTopSearchedForm({ ...topSearchedForm, seller: e.target.value })}
                    placeholder="Ex: TechNova Haïti"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Localisation (Département)</label>
                  <input
                    type="text"
                    required
                    value={topSearchedForm.department}
                    onChange={(e) => setTopSearchedForm({ ...topSearchedForm, department: e.target.value })}
                    placeholder="Ex: Ouest (Pétion-Ville)"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Catégorie</label>
                  <input
                    type="text"
                    required
                    value={topSearchedForm.category}
                    onChange={(e) => setTopSearchedForm({ ...topSearchedForm, category: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Marque</label>
                  <input
                    type="text"
                    required
                    value={topSearchedForm.brand}
                    onChange={(e) => setTopSearchedForm({ ...topSearchedForm, brand: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Image URL</label>
                <input
                  type="text"
                  value={topSearchedForm.image}
                  onChange={(e) => setTopSearchedForm({ ...topSearchedForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={topSearchedForm.desc}
                  onChange={(e) => setTopSearchedForm({ ...topSearchedForm, desc: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Points clés / Caractéristiques (1 par ligne)</label>
                <textarea
                  rows={3}
                  value={topSearchedForm.featuresText}
                  onChange={(e) => setTopSearchedForm({ ...topSearchedForm, featuresText: e.target.value })}
                  placeholder="Internet illimité 250 Mbps&#10;Fonctionne partout en Haïti&#10;Résistant aux intempéries"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsTopSearchedModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#D21034] hover:bg-[#b00d2b] text-white font-bold shadow-sm transition-colors"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
