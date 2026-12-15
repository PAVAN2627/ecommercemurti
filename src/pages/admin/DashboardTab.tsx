import { Link } from 'react-router-dom';
import { Package, CheckCircle2, XCircle, FolderTree, Plus } from 'lucide-react';
import type { BusinessSettings, Category, Product } from '../../types';
import { formatPrice, effectivePrice } from '../../lib/whatsapp';

interface DashboardTabProps {
  data: { categories: Category[]; products: Product[]; settings: BusinessSettings };
}

export default function DashboardTab({ data }: DashboardTabProps) {
  const { products, categories } = data;
  const available = products.filter((p) => p.is_available);
  const outOfStock = products.filter((p) => !p.is_available);
  const recent = products
    .slice()
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      label: 'एकूण उत्पादने',
      value: products.length,
      icon: Package,
      color: 'bg-gold-400/15 text-gold-700',
    },
    {
      label: 'सक्रिय उत्पादने',
      value: available.length,
      icon: CheckCircle2,
      color: 'bg-green-100 text-green-700',
    },
    {
      label: 'स्टॉकमध्ये नाही',
      value: outOfStock.length,
      icon: XCircle,
      color: 'bg-red-100 text-red-700',
    },
    {
      label: 'एकूण श्रेणी',
      value: categories.length,
      icon: FolderTree,
      color: 'bg-brown-700/10 text-brown-700',
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl bg-white p-4 shadow-card sm:p-5"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}
            >
              <s.icon size={19} />
            </span>
            <p className="mt-3 text-2xl font-extrabold text-brown-900 sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-brown-500">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brown-900">
          अलीकडील उत्पादने
        </h2>
        <Link
          to="/products"
          className="text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700"
        >
          वेबसाइट पहा →
        </Link>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-card">
        {recent.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-brown-600">
              अद्याप कोणतीही उत्पादने नाहीत
            </p>
            <p className="mt-1 text-xs text-brown-500">
              उत्पादने टॅबमध्ये जाऊन नवीन उत्पादन जोडा.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-brown-700/8">
            {recent.map((p) => {
              const cat = categories.find((c) => c.id === p.category_id);
              return (
                <li
                  key={p.id}
                  className="flex items-center gap-3 p-3.5 sm:px-5"
                >
                  <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-cream-200">
                    {p.images[0] && (
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-brown-900">
                      {p.name}
                    </p>
                    <p className="text-xs text-brown-500">
                      {cat?.name ?? '—'} · ID: {p.sku}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-brown-900">
                      {formatPrice(effectivePrice(p))}
                    </p>
                    <span
                      className={`text-[11px] font-semibold ${
                        p.is_available ? 'text-green-700' : 'text-red-600'
                      }`}
                    >
                      {p.is_available ? 'उपलब्ध' : 'नाही'}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
