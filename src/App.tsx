import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import posthog from './lib/posthog';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { NotificationProvider } from './context/NotificationContext';
import { AIProvider } from './context/AIContext';
import { ToastProvider } from './context/ToastContext';
import { initializeAuth, subscribeToAuth, AuthState, DEFAULT_AUTH_STATE } from './lib/auth-client';
import { usePageMeta } from './lib/seo';
import { PageViewTracker } from './components/analytics/PageViewTracker';

import { PublicLayout } from './components/layout/PublicLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Route-level code splitting keeps the marketing entry small and loads the
// dashboard (POS, charts, tables) only when those routes are opened.
const MarketingPage = lazy(() =>
  import('./pages/MarketingPage').then((m) => ({ default: m.MarketingPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const HostingPricingPage = lazy(() =>
  import('./pages/HostingPricingPage').then((m) => ({ default: m.HostingPricingPage }))
);
const FeaturesPage = lazy(() =>
  import('./pages/FeaturesPage').then((m) => ({ default: m.FeaturesPage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const CompanyPage = lazy(() =>
  import('./pages/CompanyPage').then((m) => ({ default: m.CompanyPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const SecurityPage = lazy(() =>
  import('./pages/SecurityPage').then((m) => ({ default: m.SecurityPage }))
);
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const OnboardingPage = lazy(() =>
  import('./pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage }))
);
const WebsiteManagerPage = lazy(() =>
  import('./pages/WebsiteManagerPage').then((m) => ({ default: m.WebsiteManagerPage }))
);
const OverviewPage = lazy(() =>
  import('./pages/OverviewPage').then((m) => ({ default: m.OverviewPage }))
);
const AnalyticsPage = lazy(() =>
  import('./pages/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage }))
);
const OrdersPage = lazy(() =>
  import('./pages/OrdersPage').then((m) => ({ default: m.OrdersPage }))
);
const POSPage = lazy(() => import('./pages/POSPage').then((m) => ({ default: m.POSPage })));
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const BookingsPage = lazy(() =>
  import('./pages/BookingsPage').then((m) => ({ default: m.BookingsPage }))
);
const CustomersPage = lazy(() =>
  import('./pages/CustomersPage').then((m) => ({ default: m.CustomersPage }))
);
const LeadsPage = lazy(() =>
  import('./pages/LeadsPage').then((m) => ({ default: m.LeadsPage }))
);
const InventoryPage = lazy(() =>
  import('./pages/InventoryPage').then((m) => ({ default: m.InventoryPage }))
);
const StaffPage = lazy(() =>
  import('./pages/StaffPage').then((m) => ({ default: m.StaffPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ImageStudioPage = lazy(() =>
  import('./pages/ImageStudioPage').then((m) => ({ default: m.ImageStudioPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const FormsPage = lazy(() =>
  import('./pages/FormsPage').then((m) => ({ default: m.FormsPage }))
);
const InvoicesPage = lazy(() =>
  import('./pages/InvoicesPage').then((m) => ({ default: m.InvoicesPage }))
);
const BillingPage = lazy(() =>
  import('./pages/BillingPage').then((m) => ({ default: m.BillingPage }))
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);
const PaystackCallbackPage = lazy(() =>
  import('./pages/PaystackCallbackPage').then((m) => ({ default: m.PaystackCallbackPage }))
);

// ─── User Identification ──────────────────────────────────────────

function UserIdentifier({ authState }: { authState: AuthState }) {
  useEffect(() => {
    if (authState.isAuthenticated && authState.user) {
      posthog.identify(authState.user.id, {
        email: authState.user.email || undefined,
      });
    } else {
      posthog.reset();
    }
  }, [authState.isAuthenticated, authState.user]);

  return null;
}

// ─── Loading Spinner ──────────────────────────────────────────────

function LoadingScreen({ message = 'Restoring session...' }: { message?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 dark:text-slate-400">{message}</p>
      </div>
    </div>
  );
}

function AuthErrorScreen({ message }: { message: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
      <p className="max-w-md text-center text-sm text-slate-600 dark:text-slate-300">{message}</p>
    </div>
  );
}

// ─── Auth Guard ───────────────────────────────────────────────────

function AuthGuard({ children, authState }: { children: React.ReactNode; authState: AuthState }) {
  if (authState.isLoading) {
    return <LoadingScreen />;
  }
  if (authState.authError) {
    return <AuthErrorScreen message={authState.authError} />;
  }
  if (!authState.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

// ─── SEO ──────────────────────────────────────────────────────────

/** Keeps document title, meta description, canonical, Open Graph and robots
    directives in sync with the active route. Renders nothing. */
function SeoManager(): null {
  usePageMeta();
  return null;
}

// ─── Business Guard ───────────────────────────────────────────────
// Ensures the user has a client_id before accessing the dashboard.
// If no client_id, redirect to onboarding.

function BusinessGuard({ children, authState }: { children: React.ReactNode; authState: AuthState }) {
  console.log('[ROUTER] BusinessGuard', {
    currentRoute: window.location.pathname,
    isLoading: authState.isLoading,
    authenticated: authState.isAuthenticated,
    clientIdExists: !!authState.clientId,
    authError: !!authState.authError,
  });
  if (authState.isLoading) {
    return <LoadingScreen />;
  }
  if (authState.authError) {
    console.error('[ROUTER] Authentication restoration error:', authState.authError);
    return <AuthErrorScreen message={authState.authError} />;
  }
  if (!authState.isAuthenticated) {
    console.log('[ROUTER] Redirecting to login:', true);
    return <Navigate to="/login" replace />;
  }
  // If user is authenticated but has no client_id, send to onboarding
  if (!authState.clientId) {
    console.log('[ROUTER] Redirecting to onboarding:', true);
    return <Navigate to="/onboarding" replace />;
  }
  console.log('[ROUTER] Redirecting to onboarding:', false);
  return <>{children}</>;
}

export default function App() {
  const [authState, setAuthState] = useState<AuthState>(DEFAULT_AUTH_STATE);

  useEffect(() => {
    console.log('[AUTH] App useEffect — starting auth initialization');

    initializeAuth().then((state) => {
      console.log('[AUTH] initializeAuth() resolved, setting state', {
        isLoading: state.isLoading,
        isAuthenticated: state.isAuthenticated,
        hasUser: !!state.user,
        hasClientId: !!state.clientId,
      });
      setAuthState(state);
    }).catch((err) => {
      console.error('[AUTH] initializeAuth() rejected:', err);
      setAuthState({
        user: null,
        session: null,
        clientId: null,
        businessName: null,
        role: null,
        isAuthenticated: false,
        isLoading: false,
      });
    });

    const unsubscribe = subscribeToAuth((state) => {
      console.log('[AUTH] Auth state changed via subscription', {
        isLoading: state.isLoading,
        isAuthenticated: state.isAuthenticated,
        hasUser: !!state.user,
      });
      setAuthState(state);
    });
    return unsubscribe;
  }, []);

  return (
    <ThemeProvider>
      <DataProvider>
        <NotificationProvider clientId={authState.clientId}>
          <AIProvider>
            <ToastProvider>
              <BrowserRouter>
                <SeoManager />
                <UserIdentifier authState={authState} />
                <PageViewTracker />
                <Suspense fallback={<LoadingScreen message="Loading..." />}>
                <Routes>
                  {/* ─── Public Website Layout ─────────────────────────── */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<MarketingPage />} />
                    <Route path="/pricing" element={<PricingPage />} />
                    <Route path="/hosting" element={<HostingPricingPage />} />
                    <Route path="/features" element={<FeaturesPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/company" element={<CompanyPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/security" element={<SecurityPage />} />
                  </Route>

                  {/* ─── Standalone Public Pages ───────────────────────── */}
                  <Route path="/login" element={<LoginPage />} />

                  {/* ─── Onboarding (Authenticated, No Business) ───────── */}
                  <Route
                    path="/onboarding"
                    element={
                      <AuthGuard authState={authState}>
                        <OnboardingPage />
                      </AuthGuard>
                    }
                  />

                  {/* ── Paystack callback (Authenticated) ─────────────── */}
                  <Route
                    path="/app/paystack/callback"
                    element={
                      <BusinessGuard authState={authState}>
                        <PaystackCallbackPage />
                      </BusinessGuard>
                    }
                  />

                  {/* ─── Authenticated Dashboard Shell ─────────────────── */}
                  <Route
                    path="/app"
                    element={
                      <BusinessGuard authState={authState}>
                        <DashboardLayout role={authState.role} />
                      </BusinessGuard>
                    }
                  >
                    <Route index element={<OverviewPage />} />
                    <Route path="analytics" element={<AnalyticsPage />} />
                    <Route path="orders" element={<OrdersPage />} />
                    <Route path="pos" element={<POSPage />} />
                    <Route path="products" element={<ProductsPage />} />
                    <Route path="services" element={<ServicesPage />} />
                    <Route path="bookings" element={<BookingsPage />} />
                    <Route path="customers" element={<CustomersPage />} />
                    <Route path="leads" element={<LeadsPage />} />
                    <Route path="inventory" element={<InventoryPage />} />
                    <Route path="staff" element={<StaffPage />} />
                    <Route path="gallery" element={<GalleryPage />} />
                    <Route path="image-studio" element={<ImageStudioPage />} />
                    <Route path="reviews" element={<ReviewsPage />} />
                    <Route path="forms" element={<FormsPage />} />
                    <Route path="website" element={<WebsiteManagerPage />} />
                    <Route path="invoices" element={<InvoicesPage />} />
                    <Route path="billing" element={<BillingPage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>

                  {/* ─── Fallback Catch-all ────────────────────────────── */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                </Suspense>
              </BrowserRouter>
            </ToastProvider>
          </AIProvider>
        </NotificationProvider>
      </DataProvider>
    </ThemeProvider>
  );
}
