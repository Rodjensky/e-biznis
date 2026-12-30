'use client';

import React from 'react';
import { BusinessProvider, useBusiness } from '../context/BusinessContext';
import { Sidebar } from '../components/layout/Sidebar';
import { TopNav } from '../components/layout/TopNav';
import { CommandPalette } from '../components/layout/CommandPalette';
import { ToastContainer } from '../components/common/ToastContainer';

// Modules
import { OnboardingWizard } from '../components/onboarding/OnboardingWizard';
import { DiscoveryEngine } from '../components/discovery/DiscoveryEngine';
import { ProductsMarketplace } from '../components/products-marketplace/ProductsMarketplace';
import { FlashOffers } from '../components/products-marketplace/FlashOffers';
import { ServicesPortal } from '../components/services/ServicesPortal';
import { PricingSection } from '../components/pricing/PricingSection';
import { ContactSection } from '../components/contact/ContactSection';
import { PublicFooter } from '../components/common/PublicFooter';
import { DashboardOverview } from '../components/dashboard/DashboardOverview';
import { BusinessProfileView } from '../components/profile/BusinessProfileView';
import { WebsiteBuilder } from '../components/website-builder/WebsiteBuilder';
import { ProductCatalog } from '../components/products/ProductCatalog';
import { OrderManagement } from '../components/orders/OrderManagement';
import { InventoryManager } from '../components/inventory/InventoryManager';
import { POSTerminal } from '../components/pos/POSTerminal';
import { CustomerCRM } from '../components/crm/CustomerCRM';
import { DeliveryLogistics } from '../components/delivery/DeliveryLogistics';
import { MarketplacePortal } from '../components/marketplace/MarketplacePortal';
import { GlobalCommunityScore } from '../components/community-score/GlobalCommunityScore';
import { AnalyticsDashboard } from '../components/analytics/AnalyticsDashboard';
import { EmployeeManagement } from '../components/employees/EmployeeManagement';
import { MultiStoreManager } from '../components/multi-store/MultiStoreManager';
import { SubscriptionPlans } from '../components/subscription/SubscriptionPlans';
import { SuperAdminPlatform } from '../components/super-admin/SuperAdminPlatform';
import { SettingsView } from '../components/settings/SettingsView';

const MainAppContent: React.FC = () => {
  const { activeTab, setActiveTab, isOnboarded, appMode, setAppMode, business, canAccessTab } = useBusiness();

  // If user requests onboarding or is newly setting up
  if (!isOnboarded || activeTab === 'onboarding') {
    return <OnboardingWizard />;
  }

  // 1. Perspective: Discovery Engine (Accueil e-biznis)
  if (appMode === 'discovery') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans">
        <TopNav />
        <main className="flex-1 bg-white">
          <DiscoveryEngine />
        </main>
        <PublicFooter />
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 1.b. Perspective: Produits (catalogue public e-biznis)
  if (appMode === 'products') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans">
        <TopNav />
        <main className="flex-1 bg-white">
          <ProductsMarketplace />
        </main>
        <PublicFooter />
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 1.c. Perspective: Offres Flash (ventes rapides, hors catalogue entreprises)
  if (appMode === 'flash') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans">
        <TopNav />
        <main className="flex-1 bg-white">
          <FlashOffers />
        </main>
        <PublicFooter />
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 1.c. Perspective: Annuaire Entreprises & Services
  if (appMode === 'services') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans">
        <TopNav />
        <main className="flex-1 bg-white">
          <ServicesPortal />
        </main>
        <PublicFooter />
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 1.d. Perspective: Tarifs & Forfaits Dédiée
  if (appMode === 'pricing') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans">
        <TopNav />
        <main className="flex-1 py-12 px-4 md:px-8 max-w-7xl mx-auto w-full bg-white">
          <PricingSection
            onSelectPlan={() => {
              setActiveTab('onboarding');
              setAppMode('business');
            }}
          />
        </main>
        <PublicFooter />
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 1.e. Perspective: Contact Dédiée
  if (appMode === 'contact') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-white text-slate-900 font-sans">
        <TopNav />
        <main className="flex-1 bg-white flex flex-col justify-center">
          <ContactSection />
        </main>
        <PublicFooter />
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 2. Perspective: Super Admin (Creator of RKHUB)
  if (appMode === 'super-admin') {
    return (
      <div className="flex h-screen w-screen overflow-hidden bg-white text-slate-900 font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <TopNav />
          <main className="flex-1 overflow-y-auto bg-white custom-scrollbar">
            <SuperAdminPlatform />
          </main>
        </div>
        <CommandPalette />
        <ToastContainer />
      </div>
    );
  }

  // 3. Perspective: Business Workspace
  const currentPlan = business.plan || 'standard';
  const isBasicPlan = currentPlan === 'basic';
  const isPremiumPlan = currentPlan === 'premium' || currentPlan === 'enterprise';

  const renderActiveView = () => {
    if (!canAccessTab(activeTab)) {
      return (
        <section className="flex min-h-full items-center justify-center p-6">
          <div role="alert" className="max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm dark:border-rose-900 dark:bg-slate-900">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">Accès refusé</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Votre rôle ne permet pas d’accéder à ce module. Contactez le propriétaire de l’entreprise si vous pensez qu’il s’agit d’une erreur.</p>
          </div>
        </section>
      );
    }

    if (
      isBasicPlan &&
      !['website', 'products', 'categories', 'ecommerce', 'customers', 'settings', 'subscription', 'profile'].includes(activeTab)
    ) {
      return activeTab === 'dashboard' ? <WebsiteBuilder /> : <SubscriptionPlans />;
    }

    switch (activeTab) {
      case 'dashboard':
        return isBasicPlan ? <WebsiteBuilder /> : <DashboardOverview />;
      case 'profile':
        return <BusinessProfileView />;
      case 'website':
        return <WebsiteBuilder />;
      case 'products':
      case 'categories':
      case 'ecommerce':
        return <ProductCatalog />;
      case 'orders':
        return <OrderManagement />;
      case 'inventory':
        return <InventoryManager />;
      case 'pos':
        return <POSTerminal />;
      case 'customers':
      case 'promotions':
      case 'marketing':
        return <CustomerCRM />;
      case 'deliveries':
        return <DeliveryLogistics />;
      case 'marketplace':
        return <MarketplacePortal />;
      case 'community-score':
        return isPremiumPlan ? <GlobalCommunityScore /> : <SubscriptionPlans />;
      case 'analytics':
      case 'reports':
        return <AnalyticsDashboard />;
      case 'employees':
        return <EmployeeManagement />;
      case 'multi-store':
        return <MultiStoreManager />;
      case 'subscription':
        return <SubscriptionPlans />;
      case 'super-admin':
        return <SuperAdminPlatform />;
      case 'settings':
      case 'payments':
        return <SettingsView />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white text-slate-900 font-sans">
      {/* SaaS Left Sidebar */}
      <Sidebar />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* SaaS Top Navigation */}
        <TopNav />

        {/* Dynamic Workspace Canvas */}
        <main className="flex-1 overflow-y-auto bg-white custom-scrollbar">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Modals & Notifications */}
      <CommandPalette />
      <ToastContainer />
    </div>
  );
};

export default function Home() {
  return (
    <BusinessProvider>
      <MainAppContent />
    </BusinessProvider>
  );
}
