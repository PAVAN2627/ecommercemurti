import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Package, FolderTree, Settings as SettingsIcon, ExternalLink } from 'lucide-react';
import type { BusinessSettings, Category, Product } from '../types';
import DashboardTab from './admin/DashboardTab';
import ProductsTab from './admin/ProductsTab';
import CategoriesTab from './admin/CategoriesTab';
import SettingsTab from './admin/SettingsTab';

interface AdminPageProps {
  data: { categories: Category[]; products: Product[]; settings: BusinessSettings };
  setData: (data: { categories: Category[]; products: Product[]; settings: BusinessSettings }) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
}

type Tab = 'dashboard' | 'products' | 'categories' | 'settings';

export default function AdminPage({
  data,
  setData,
  isLoggedIn,
  setIsLoggedIn,
}: AdminPageProps) {
  const [tab, setTab] = useState<Tab>('dashboard');
  const navigate = useNavigate();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login', { replace: true });
  };

  const tabs: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'dashboard', label: 'डॅशबोर्ड', icon: LayoutDashboard },
    { key: 'products', label: 'उत्पादने', icon: Package },
    { key: 'categories', label: 'श्रेणी', icon: FolderTree },
    { key: 'settings', label: 'सेटिंग्स', icon: SettingsIcon },
  ];

  return (
    <div className="container-page py-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-brown-900 sm:text-2xl">
            व्यवस्थापन पॅनेल
          </h1>
          <p className="mt-0.5 text-xs text-brown-500">
            उत्पादने, श्रेणी व वेबसाइट सेटिंग्स व्यवस्थापित करा
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-brown-700/20 px-4 py-2 text-sm font-semibold text-brown-700 transition-colors hover:bg-brown-700/5 sm:flex-initial"
          >
            <ExternalLink size={16} />
            वेबसाइट पहा
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-maroon-600/30 px-4 py-2 text-sm font-semibold text-maroon-700 transition-colors hover:bg-maroon-600/5 sm:flex-initial"
          >
            <LogOut size={16} />
            बाहेर पडा
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl bg-white p-1.5 shadow-card sm:inline-flex sm:flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors sm:justify-start sm:px-4 ${
              tab === t.key
                ? 'bg-brown-700 text-cream-50'
                : 'text-brown-700 hover:bg-brown-700/5'
            }`}
          >
            <t.icon size={16} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'dashboard' && <DashboardTab data={data} />}
        {tab === 'products' && (
          <ProductsTab data={data} setData={setData} />
        )}
        {tab === 'categories' && (
          <CategoriesTab data={data} setData={setData} />
        )}
        {tab === 'settings' && <SettingsTab data={data} setData={setData} />}
      </div>
    </div>
  );
}
