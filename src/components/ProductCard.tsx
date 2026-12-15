import { Link } from 'react-router-dom';
import { MessageCircle, Eye, Image as ImageIcon } from 'lucide-react';
import type { Category, Product } from '../types';
import { formatPrice, productOrderMessage, buildWhatsAppUrl, effectivePrice } from '../lib/whatsapp';
import { useLanguage } from '../i18n';

interface ProductCardProps {
  product: Product;
  category?: Category;
  whatsappNumber: string;
}

export default function ProductCard({
  product,
  category,
  whatsappNumber,
}: ProductCardProps) {
  const { t, lang } = useLanguage();
  const name =
    lang === 'en'
      ? product.name_en || product.name
      : lang === 'hi'
        ? product.name_hi || product.name
        : product.name;

  const hasDiscount =
    product.discount_price !== null && product.discount_price < product.price;
  const message = productOrderMessage(
    product,
    whatsappNumber,
    window.location.href,
    lang
  );
  const waUrl = buildWhatsAppUrl(whatsappNumber, message);

  return (
    <div
      className={`group flex flex-col overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover ${
        !product.is_available ? 'opacity-90' : ''
      }`}
    >
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-cream-200"
      >
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-brown-500/50">
            <ImageIcon size={36} />
          </div>
        )}
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="rounded-full bg-maroon-600 px-2.5 py-1 text-[11px] font-bold text-white">
              {Math.round(
                ((product.price - (product.discount_price ?? 0)) /
                  product.price) *
                  100
              )}
              % {t('card.off')}
            </span>
          )}
          {product.is_new_arrival && (
            <span className="rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-bold text-brown-900">
              {t('card.new')}
            </span>
          )}
          {!product.is_available && (
            <span className="rounded-full bg-brown-800 px-2.5 py-1 text-[11px] font-bold text-cream-100">
              {t('card.outOfStock')}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {category && (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-gold-600">
            {lang === 'en'
              ? category.name_en || category.name
              : lang === 'hi'
                ? category.name_hi || category.name
                : category.name}
          </span>
        )}
        <Link
          to={`/product/${product.slug}`}
          className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-brown-900 transition-colors hover:text-gold-600 sm:text-base"
        >
          {name}
        </Link>
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-base font-extrabold text-brown-900 sm:text-lg">
            {formatPrice(effectivePrice(product))}
          </span>
          {hasDiscount && (
            <span className="text-xs font-medium text-brown-500/70 line-through sm:text-sm">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        <div className="mt-3 flex flex-1 items-end gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="btn-outline flex-1 !px-3 !py-2 !text-xs sm:!text-sm"
          >
            <Eye size={15} />
            {t('card.view')}
          </Link>
          {product.is_available ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex-1 !px-3 !py-2 !text-xs sm:!text-sm"
            >
              <MessageCircle size={15} />
              {t('card.order')}
            </a>
          ) : (
            <span className="btn flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-brown-800/10 px-3 py-2 text-xs font-semibold text-brown-800/50 sm:text-sm">
              {t('card.outOfStock')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
