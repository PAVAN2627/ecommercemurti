import { useMemo, useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import type { Category, Product, BusinessSettings } from '../types';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { useLanguage } from '../i18n';

interface ProductsPageProps {
  products: Product[];
  categories: Category[];
  settings: BusinessSettings;
  initialCategorySlug?: string;
}

type SortKey = 'default' | 'price-asc' | 'price-desc';

export default function ProductsPage({
  products,
  categories,
  settings,
  initialCategorySlug,
}: ProductsPageProps) {
  const { t, lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [categorySlug, setCategorySlug] = useState(initialCategorySlug ?? '');
  const [sort, setSort] = useState<SortKey>('default');
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  const activeCategoryId = categories.find((c) => c.slug === categorySlug)?.id;

  const filtered = useMemo(() => {
    let list = products.slice();
    if (activeCategoryId) {
      list = list.filter((p) => p.category_id === activeCategoryId);
    }
    if (showOnlyAvailable) {
      list = list.filter((p) => p.is_available);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.name_en ?? '').toLowerCase().includes(q) ||
          (p.name_hi ?? '').toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc') {
      list.sort(
        (a, b) => (a.discount_price ?? a.price) - (b.discount_price ?? b.price)
      );
    } else if (sort === 'price-desc') {
      list.sort(
        (a, b) => (b.discount_price ?? b.price) - (a.discount_price ?? a.price)
      );
    } else {
      list.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
    return list;
  }, [products, activeCategoryId, search, sort, showOnlyAvailable]);

  const newArrivals = useMemo(
    () =>
      products
        .filter((p) => p.is_new_arrival)
        .sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
        .slice(0, 4),
    [products]
  );

  const featured = useMemo(
    () => products.filter((p) => p.is_featured && p.is_available).slice(0, 4),
    [products]
  );

  const catName = (c: Category) =>
    lang === 'en' ? c.name_en || c.name : lang === 'hi' ? c.name_hi || c.name : c.name;

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">{t('products.title')}</h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-brown-600 sm:text-base">
          {t('products.subtitle')}
        </p>
      </div>

      {/* Search / filter / sort bar */}
      <div className="sticky top-16 z-30 mt-6 rounded-xl border border-brown-700/10 bg-cream-100/95 p-3 shadow-card backdrop-blur sm:top-20 sm:p-4">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brown-500/60"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('products.search')}
              className="input-field !pl-10"
            />
          </div>
          <div className="relative">
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              className="input-field appearance-none !pr-9"
              aria-label={t('products.allCategories')}
            >
              <option value="">{t('products.allCategories')}</option>
              {categories
                .filter((c) => c.is_active)
                .map((c) => (
                  <option key={c.id} value={c.slug}>
                    {catName(c)}
                  </option>
                ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brown-500/60"
            />
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="input-field appearance-none !pr-9"
              aria-label={t('products.sortAsc')}
            >
              <option value="default">{t('products.sortNew')}</option>
              <option value="price-asc">{t('products.sortAsc')}</option>
              <option value="price-desc">{t('products.sortDesc')}</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brown-500/60"
            />
          </div>
        </div>
        <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-xs font-semibold text-brown-700 sm:text-sm">
          <input
            type="checkbox"
            checked={showOnlyAvailable}
            onChange={(e) => setShowOnlyAvailable(e.target.checked)}
            className="h-4 w-4 accent-gold-600"
          />
          {t('products.onlyAvailable')}
        </label>
      </div>

      {/* New arrivals */}
      {!search && !categorySlug && newArrivals.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-brown-900 sm:text-2xl">
            {t('products.newArrivals')}
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((p, idx) => (
              <Reveal key={p.id} delay={(idx % 4) * 70}>
                <ProductCard
                  product={p}
                  category={categories.find((c) => c.id === p.category_id)}
                  whatsappNumber={settings.whatsapp_number}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Featured */}
      {!search && !categorySlug && featured.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-brown-900 sm:text-2xl">
            {t('products.featured')}
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {featured.map((p, idx) => (
              <Reveal key={p.id} delay={(idx % 4) * 70}>
                <ProductCard
                  product={p}
                  category={categories.find((c) => c.id === p.category_id)}
                  whatsappNumber={settings.whatsapp_number}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* All products */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-brown-900 sm:text-2xl">
          {search || categorySlug
            ? `${t('products.found')} (${filtered.length})`
            : `${t('products.title')} (${filtered.length})`}
        </h2>
        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-brown-700/25 bg-white/60 p-10 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-cream-200 text-brown-600">
              <Search size={22} />
            </span>
            <p className="mt-3 text-sm font-semibold text-brown-700">
              {t('products.noneTitle')}
            </p>
            <p className="mt-1 text-xs text-brown-500">
              {t('products.noneText')}
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filtered.map((p, idx) => (
              <Reveal key={p.id} delay={(idx % 4) * 60}>
                <ProductCard
                  product={p}
                  category={categories.find((c) => c.id === p.category_id)}
                  whatsappNumber={settings.whatsapp_number}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
