import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import type { BusinessSettings, Category, Product } from './types';
import { loadAuth, loadData, saveAuth, saveData } from './lib/store';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import { LanguageProvider } from './i18n';

interface StoreData {
  categories: Category[];
  products: Product[];
  settings: BusinessSettings;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ProductsPageWrapper({
  products,
  categories,
  settings,
}: {
  products: Product[];
  categories: Category[];
  settings: BusinessSettings;
}) {
  const params = new URLSearchParams(window.location.search);
  const initialCategorySlug = params.get('category') ?? undefined;
  return (
    <ProductsPage
      key={initialCategorySlug ?? 'all'}
      products={products}
      categories={categories}
      settings={settings}
      initialCategorySlug={initialCategorySlug}
    />
  );
}

function SiteRoutes({ data }: { data: StoreData }) {
  return (
    <>
      <Header settings={data.settings} />
      <main className="min-h-[50vh]">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={data.products}
                categories={data.categories}
                settings={data.settings}
              />
            }
          />
          <Route
            path="/products"
            element={
              <ProductsPageWrapper
                products={data.products}
                categories={data.categories}
                settings={data.settings}
              />
            }
          />
          <Route
            path="/product/:slug"
            element={
              <ProductPage
                products={data.products}
                categories={data.categories}
                settings={data.settings}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutPage settings={data.settings} />}
          />
          <Route
            path="/contact"
            element={<ContactPage settings={data.settings} />}
          />
          <Route
            path="*"
            element={
              <div className="container-page py-20 text-center">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-xl border border-brown-700/15 bg-cream-100 font-display text-xl font-bold text-brown-800">
                  404
                </span>
                <h1 className="mt-4 section-title">पृष्ठ सापडले नाही</h1>
                <p className="mt-2 text-sm text-brown-600">
                  माफ करा, तुम्ही शोधत असलेले पृष्ठ उपलब्ध नाही.
                </p>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer settings={data.settings} categories={data.categories} />
    </>
  );
}

function AdminRoutes({
  data,
  setData,
  isLoggedIn,
  setIsLoggedIn,
}: {
  data: StoreData;
  setData: (d: StoreData) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
}) {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <LoginPage isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        }
      />
      <Route
        path="/admin/login"
        element={<Navigate to="/login" replace />}
      />
      <Route
        path="/admin"
        element={
          <Navigate
            to={isLoggedIn ? '/admin/dashboard' : '/login'}
            replace
          />
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <AdminPage
            data={data}
            setData={setData}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
          />
        }
      />
      <Route
        path="/admin/*"
        element={
          <AdminPage
            data={data}
            setData={setData}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
          />
        }
      />
    </Routes>
  );
}

function AppInner() {
  const [data, setDataState] = useState<StoreData>(() => loadData());
  const [loggedIn, setLoggedInState] = useState<boolean>(() => loadAuth());
  const location = useLocation();

  const setData = (next: StoreData) => {
    setDataState(next);
    saveData(next);
  };

  const setIsLoggedIn = (v: boolean) => {
    setLoggedInState(v);
    saveAuth(v);
  };

  const isAuthOrAdminRoute =
    location.pathname === '/login' || location.pathname.startsWith('/admin');

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {isAuthOrAdminRoute ? (
        <AdminRoutes
          data={data}
          setData={setData}
          isLoggedIn={loggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />
      ) : (
        <SiteRoutes data={data} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </LanguageProvider>
  );
}
