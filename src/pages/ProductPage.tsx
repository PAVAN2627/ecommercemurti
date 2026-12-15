import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  MessageCircle,
  Phone,
  ChevronLeft,
  Check,
  X,
  Ruler,
  Weight,
  Layers,
  Tag,
  Truck,
  CreditCard,
  PackageX,
} from 'lucide-react';
import type { BusinessSettings, Category, Product } from '../types';
import ProductCard from '../components/ProductCard';
import {
  buildWhatsAppUrl,
  effectivePrice,
  formatPrice,
  productOrderMessage,
} from '../lib/whatsapp';
import { useLanguage } from '../i18n';

interface ProductPageProps {
  products: Product[];
  categories: Category[];
  settings: BusinessSettings;
}

export default function ProductPage({
  products,
  categories,
  settings,
}: ProductPageProps) {
  const { t, lang } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [imageModal, setImageModal] = useState(false);

  const name = product
    ? lang === 'en'
      ? product.name_en || product.name
      : lang === 'hi'
        ? product.name_hi || product.name
        : product.name
    : '';
  const description = product
    ? lang === 'en'
      ? product.description_en || product.description
      : lang === 'hi'
        ? product.description_hi || product.description
        : product.description
    : '';

  useEffect(() => {
    setActiveImage(0);
    if (product) {
      document.title = `${name} | ${settings.business_name}`;
    }
    return () => {
      document.title = settings.business_name;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id, lang]);

  if (!product) {
    return (
      <div className="container-page flex flex-col items-center py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-200 text-brown-600">
          <PackageX size={26} />
        </span>
        <h1 className="mt-4 section-title">{t('product.notFoundTitle')}</h1>
        <p className="mt-2 text-sm text-brown-600">
          {t('product.notFoundText')}
        </p>
        <button
          onClick={() => navigate('/products')}
          className="btn-primary mt-6"
        >
          <ChevronLeft size={17} />
          {t('product.allProducts')}
        </button>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.category_id);
  const hasDiscount =
    product.discount_price !== null && product.discount_price < product.price;
  const productUrl = `${window.location.origin}/product/${product.slug}`;
  const orderUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    productOrderMessage(product, settings.whatsapp_number, productUrl, lang)
  );
  const enquiryUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    lang === 'en'
      ? `Hello, I would like more information about "${product.name}" (ID: ${product.sku}). Please contact me.`
      : lang === 'hi'
        ? `नमस्कार, मुझे "${product.name}" (ID: ${product.sku}) के बारे में अधिक जानकारी चाहिए। कृपया संपर्क करें।`
        : `नमस्कार, मला "${product.name}" (ID: ${product.sku}) या उत्पादनबद्दल अधिक माहिती हवी आहे. कृपया संपर्क करावा.`
  );
  const related = products
    .filter(
      (p) =>
        p.id !== product.id && p.category_id === product.category_id && p.is_available
    )
    .slice(0, 4);

  return (
    <div className="container-page py-6 sm:py-10">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1 text-sm font-semibold text-brown-600 transition-colors hover:text-brown-900"
      >
        <ChevronLeft size={17} />
        {t('product.back')}
      </button>

      <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Gallery */}
        <div>
          <button
            onClick={() => setImageModal(true)}
            className="block w-full overflow-hidden rounded-2xl bg-cream-200 shadow-card"
            aria-label={t('product.imageView')}
          >
            <img
              src={product.images[activeImage] ?? ''}
              alt={name}
              className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </button>
          {product.images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-20 sm:w-20 ${
                    i === activeImage
                      ? 'border-gold-500 ring-2 ring-gold-400/30'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`${t('product.image')} ${i + 1}`}
                >
                  <img
                    src={img}
                    alt={`${name} ${t('product.image')} ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {category && (
            <Link
              to={`/products?category=${encodeURIComponent(category.slug)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-bold text-gold-700 transition-colors hover:bg-gold-400/25"
            >
              <Tag size={12} />
              {lang === 'en'
                ? category.name_en || category.name
                : lang === 'hi'
                  ? category.name_hi || category.name
                  : category.name}
            </Link>
          )}
          <h1 className="mt-3 font-display text-2xl font-extrabold leading-snug text-brown-900 sm:text-3xl">
            {name}
          </h1>
          <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-brown-500">
            {t('product.id')}: {product.sku}
          </p>

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-extrabold text-brown-900 sm:text-3xl">
              {formatPrice(effectivePrice(product))}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg font-medium text-brown-500/70 line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="rounded-full bg-maroon-600/10 px-3 py-1 text-xs font-bold text-maroon-700">
                  {Math.round(
                    ((product.price - (product.discount_price ?? 0)) /
                      product.price) *
                      100
                  )}
                  % {t('card.off')}
                </span>
              </>
            )}
          </div>

          <div className="mt-4">
            {product.is_available ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1.5 text-xs font-bold text-green-800">
                <Check size={14} />
                {t('product.available')}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brown-800/10 px-3.5 py-1.5 text-xs font-bold text-brown-800">
                <X size={14} />
                {t('product.unavailable')}
              </span>
            )}
          </div>

          <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-brown-700 sm:text-base">
            {description}
          </p>

          {/* Specs */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-xl bg-cream-100 p-3.5">
              <Layers size={18} className="flex-shrink-0 text-gold-600" />
              <div>
                <p className="text-[11px] font-semibold text-brown-500">
                  {t('product.material')}
                </p>
                <p className="text-sm font-bold text-brown-900">
                  {product.material}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-cream-100 p-3.5">
              <Ruler size={18} className="flex-shrink-0 text-gold-600" />
              <div>
                <p className="text-[11px] font-semibold text-brown-500">
                  {t('product.dim')}
                </p>
                <p className="text-sm font-bold text-brown-900">
                  {product.height} × {product.width}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-cream-100 p-3.5">
              <Weight size={18} className="flex-shrink-0 text-gold-600" />
              <div>
                <p className="text-[11px] font-semibold text-brown-500">
                  {t('product.weight')}
                </p>
                <p className="text-sm font-bold text-brown-900">
                  {product.weight}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-cream-100 p-3.5">
              <Tag size={18} className="flex-shrink-0 text-gold-600" />
              <div>
                <p className="text-[11px] font-semibold text-brown-500">
                  {t('product.id')}
                </p>
                <p className="text-sm font-bold text-brown-900">{product.sku}</p>
              </div>
            </div>
          </div>

          {/* Online delivery & payment policy */}
          <div className="mt-6 rounded-xl border border-gold-400/35 bg-gold-400/10 p-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-brown-900">
              <Truck size={17} className="flex-shrink-0 text-gold-700" />
              {t('delivery.title')}
            </h2>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-brown-800 sm:text-sm">
              <li className="flex items-start gap-2">
                <CreditCard
                  size={15}
                  className="mt-0.5 flex-shrink-0 text-maroon-700"
                />
                <span className="font-semibold">{t('delivery.prepaid')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Truck
                  size={15}
                  className="mt-0.5 flex-shrink-0 text-gold-700"
                />
                <span>{t('delivery.timeline')}</span>
              </li>
            </ul>
          </div>

          {/* CTA buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {product.is_available && (
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp flex-1 !py-3.5 !text-base"
              >
                <MessageCircle size={19} />
                {t('product.orderWhatsapp')}
              </a>
            )}
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 !py-3.5 !text-base"
            >
              <Phone size={18} />
              {t('product.moreInfo')}
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-brown-500 sm:text-left">
            {t('product.whatsappNote')}
          </p>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-xl font-bold text-brown-900 sm:text-2xl">
            {t('product.related')}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                category={categories.find((c) => c.id === p.category_id)}
                whatsappNumber={settings.whatsapp_number}
              />
            ))}
          </div>
        </section>
      )}

      {/* Image modal */}
      {imageModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown-900/90 p-4"
          onClick={() => setImageModal(false)}
        >
          <button
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <img
            src={product.images[activeImage] ?? ''}
            alt={name}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
