import { Link } from 'react-router-dom';
import { MessageCircle, Phone, MapPin, Clock } from 'lucide-react';
import type { BusinessSettings, Category } from '../types';
import { buildWhatsAppUrl, generalEnquiryMessage } from '../lib/whatsapp';
import { useLanguage } from '../i18n';

interface FooterProps {
  settings: BusinessSettings;
  categories: Category[];
}

export default function Footer({ settings, categories }: FooterProps) {
  const { t, lang } = useLanguage();
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    generalEnquiryMessage(settings.business_name, lang)
  );

  return (
    <footer className="mt-16 bg-brown-900 text-cream-200">
      <div className="container-page grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/40 bg-brown-800 font-display text-base font-bold text-gold-300">
              श्री
            </span>
            <span className="font-display text-xl font-bold text-cream-100">
              {settings.business_name}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream-200/75">
            {t('footer.tagline')}
          </p>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-gold-300">
            {t('footer.quickLinks')}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-gold-300">
                {t('nav.home')}
              </Link>
            </li>
            <li>
              <Link to="/products" className="transition-colors hover:text-gold-300">
                {t('nav.products')}
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-gold-300">
                {t('nav.about')}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-gold-300">
                {t('nav.contact')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-gold-300">
            {t('footer.categories')}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link
                  to={`/products?category=${encodeURIComponent(c.slug)}`}
                  className="transition-colors hover:text-gold-300"
                >
                  {lang === 'en'
                    ? c.name_en || c.name
                    : lang === 'hi'
                      ? c.name_hi || c.name
                      : c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-gold-300">
            {t('footer.contact')}
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gold-300" />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="mt-0.5 flex-shrink-0 text-gold-300" />
              <a
                href={`tel:${settings.phone.replace(/\s/g, '')}`}
                className="transition-colors hover:text-gold-300"
              >
                {settings.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={16} className="mt-0.5 flex-shrink-0 text-gold-300" />
              <span>{settings.business_hours}</span>
            </li>
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1FA855] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#178a45]"
              >
                <MessageCircle size={16} />
                {t('nav.whatsapp')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-200/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-cream-200/60 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {settings.business_name}.{' '}
            {t('footer.rights')}
          </p>
          <Link to="/admin" className="transition-colors hover:text-gold-300">
            {t('footer.management')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
