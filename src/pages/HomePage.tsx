import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  Award,
  Star,
  ShieldCheck,
  Truck,
  CheckCircle2,
  CreditCard,
} from 'lucide-react';
import type { Category, Product, BusinessSettings } from '../types';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { buildWhatsAppUrl, effectivePrice, formatPrice, generalEnquiryMessage } from '../lib/whatsapp';
import { useLanguage } from '../i18n';

interface HomePageProps {
  products: Product[];
  categories: Category[];
  settings: BusinessSettings;
}

const features = [
  { icon: Award, title: 'home.f1t', text: 'home.f1d' },
  { icon: Star, title: 'home.f2t', text: 'home.f2d' },
  { icon: ShieldCheck, title: 'home.f3t', text: 'home.f3d' },
  { icon: Truck, title: 'home.f4t', text: 'home.f4d' },
];

export default function HomePage({
  products,
  categories,
  settings,
}: HomePageProps) {
  const { t, lang, pick } = useLanguage();

  const featured = products.filter((p) => p.is_featured && p.is_available);
  const newArrivals = products
    .filter((p) => p.is_new_arrival)
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, 4);
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    generalEnquiryMessage(settings.business_name, lang)
  );

  const heroHighlight = featured[0] ?? products[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brown-900">
        <img
          src="https://images.pexels.com/photos/21383559/pexels-photo-21383559.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt={t('home.badge')}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brown-900/95 via-brown-900/85 to-brown-900/65" />

        <div className="container-page relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="animate-fade-up lg:col-span-7">
              <p className="border-l-2 border-gold-400 pl-3 text-xs font-semibold uppercase tracking-wider text-gold-300 sm:text-sm">
                {t('home.badge')}
              </p>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.18] tracking-tight text-cream-50 sm:text-5xl lg:text-[3.25rem]">
                {t('home.title')}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream-200/90 sm:text-lg">
                {t('home.subtitle')}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/products"
                  className="btn-gold w-full justify-center !px-7 !py-3.5 !text-base shadow-lg shadow-gold-500/20 sm:w-auto"
                >
                  <span>{t('home.ctaProducts')}</span>
                  <ArrowRight size={18} />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center !px-7 !py-3.5 !text-base shadow-lg shadow-black/20 sm:w-auto"
                >
                  <MessageCircle size={18} />
                  <span>{t('nav.whatsapp')}</span>
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 rounded-xl border border-gold-400/25 bg-brown-900/75 p-3.5 text-xs text-cream-100 sm:grid-cols-2 sm:gap-3 sm:p-4 sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <Truck size={18} className="mt-0.5 flex-shrink-0 text-gold-400" />
                  <span className="font-medium">{t('delivery.badge')}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CreditCard size={18} className="mt-0.5 flex-shrink-0 text-gold-400" />
                  <span className="font-medium">{t('delivery.paymentRule')}</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-cream-200/15 pt-5 text-xs text-cream-200/90 sm:grid-cols-3 sm:gap-4 sm:text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="flex-shrink-0 text-gold-400" />
                  <span>{t('home.b1')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="flex-shrink-0 text-gold-400" />
                  <span>{t('home.b2')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="flex-shrink-0 text-gold-400" />
                  <span>{t('home.b3')}</span>
                </div>
              </div>
            </div>

            {heroHighlight && (
              <div className="lg:col-span-5">
                <Link
                  to={`/product/${heroHighlight.slug}`}
                  className="group relative mx-auto block max-w-sm overflow-hidden rounded-2xl border border-gold-400/35 bg-brown-900 p-3 shadow-2xl transition-transform duration-300 hover:-translate-y-1 lg:max-w-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream-200 sm:aspect-[5/4] lg:aspect-square">
                    <img
                      src={
                        heroHighlight.images[0] ||
                        'https://images.pexels.com/photos/21383559/pexels-photo-21383559.jpeg?auto=compress&cs=tinysrgb&w=900'
                      }
                      alt={pick(
                        heroHighlight.name,
                        heroHighlight.name_en,
                        heroHighlight.name_hi
                      )}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brown-900/90 via-brown-900/45 to-transparent p-4">
                      <span className="inline-block rounded-full bg-gold-400 px-2.5 py-0.5 text-[11px] font-bold text-brown-900">
                        {t('home.featuredTitle')}
                      </span>
                      <p className="mt-1.5 truncate font-display text-base font-bold text-cream-50 sm:text-lg">
                        {pick(
                          heroHighlight.name,
                          heroHighlight.name_en,
                          heroHighlight.name_hi
                        )}
                      </p>
                      <p className="text-sm font-bold text-gold-300">
                        {formatPrice(effectivePrice(heroHighlight))}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-12 sm:py-16">
        <Reveal className="text-center">
          <h2 className="section-title">{t('home.categoriesTitle')}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-brown-600 sm:text-base">
            {t('home.categoriesSubtitle')}
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-7 lg:gap-4">
          {categories
            .filter((c) => c.is_active)
            .map((c, idx) => (
              <Reveal key={c.id} variant="scale" delay={idx * 60}>
                <Link
                  to={`/products?category=${encodeURIComponent(c.slug)}`}
                  className="group flex h-full flex-col items-center overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
                >
                  <div className="aspect-square w-full overflow-hidden bg-cream-200">
                    {c.image ? (
                      <img
                        src={c.image}
                        alt={c.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-brown-700/40">
                        श्री
                      </div>
                    )}
                  </div>
                  <div className="w-full px-2 py-3 text-center">
                    <span className="line-clamp-1 text-xs font-bold text-brown-900 sm:text-sm">
                      {pick(c.name, c.name_en, c.name_hi)}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-cream-100 py-12 sm:py-16">
        <div className="container-page">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">{t('home.featuredTitle')}</h2>
              <p className="mt-2 text-sm text-brown-600 sm:text-base">
                {t('home.featuredSubtitle')}
              </p>
            </div>
            <Link
              to="/products"
              className="flex-shrink-0 text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700"
            >
              {t('home.viewAll')} →
            </Link>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {featured.slice(0, 8).map((p, idx) => (
              <Reveal key={p.id} delay={(idx % 4) * 70}>
                <ProductCard
                  product={p}
                  category={categories.find((c) => c.id === p.category_id)}
                  whatsappNumber={settings.whatsapp_number}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* New arrivals */}
      {newArrivals.length > 0 && (
        <section className="container-page py-12 sm:py-16">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title">{t('home.newTitle')}</h2>
              <p className="mt-2 text-sm text-brown-600 sm:text-base">
                {t('home.newSubtitle')}
              </p>
            </div>
            <Link
              to="/products"
              className="flex-shrink-0 text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700"
            >
              {t('home.viewAll')} →
            </Link>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((p, idx) => (
              <Reveal key={p.id} delay={idx * 70}>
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

      {/* Why choose us */}
      <section className="bg-brown-800 py-12 text-cream-100 sm:py-16">
        <div className="container-page">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold text-cream-50 sm:text-3xl">
              {t('home.whyTitle')}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-cream-200/75 sm:text-base">
              {t('home.whySubtitle')}
            </p>
          </Reveal>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {features.map((f, idx) => (
              <Reveal key={f.title} delay={idx * 80}>
                <div className="h-full rounded-xl border border-cream-200/10 bg-brown-900/50 p-5 text-center transition-colors hover:border-gold-400/30 sm:p-6">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                    <f.icon size={22} />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-cream-50">
                    {t(f.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/75">
                    {t(f.text)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="container-page overflow-hidden py-12 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="left">
            <div className="overflow-hidden rounded-2xl shadow-cardHover">
              <img
                src="https://images.pexels.com/photos/26792961/pexels-photo-26792961.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt={t('home.aboutTitle')}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal variant="right" delay={100}>
            <div>
              <h2 className="section-title">{t('home.aboutTitle')}</h2>
              <p className="mt-4 text-sm leading-relaxed text-brown-700 sm:text-base">
                {pick(
                  settings.about_description,
                  settings.about_description_en,
                  settings.about_description_hi
                )}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm font-medium text-brown-800">
                <li className="flex items-center gap-2">
                  <span className="text-gold-600">✦</span> {t('home.b1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold-600">✦</span> {t('home.b2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-gold-600">✦</span> {t('home.b3')}
                </li>
              </ul>
              <Link to="/about" className="btn-primary mt-6">
                {t('home.aboutMore')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container-page pb-14 sm:pb-20">
        <Reveal variant="scale">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 p-7 sm:p-12">
            <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-brown-900 sm:text-3xl">
                  {t('home.ctaTitle')}
                </h2>
                <p className="mt-2 text-sm font-medium text-brown-800 sm:text-base">
                  {t('home.ctaSubtitle')}
                </p>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-shrink-0 !px-8 !py-3.5 !text-base"
              >
                <MessageCircle size={20} />
                {t('nav.whatsapp')}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
