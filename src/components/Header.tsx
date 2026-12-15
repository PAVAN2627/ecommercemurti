import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import type { BusinessSettings } from '../types';
import { buildWhatsAppUrl, generalEnquiryMessage } from '../lib/whatsapp';
import { useLanguage } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  settings: BusinessSettings;
}

export default function Header({ settings }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/products', label: t('nav.products') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    generalEnquiryMessage(settings.business_name, lang)
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/95 shadow-card backdrop-blur'
          : 'bg-cream-100/95 backdrop-blur'
      }`}
    >
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-gold-500/40 bg-brown-900 font-display text-base font-bold text-gold-300 sm:h-11 sm:w-11 sm:text-lg">
              श्री
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg font-bold leading-tight text-brown-900 sm:text-xl">
                {settings.business_name}
              </span>
              <span className="block text-[11px] font-medium text-brown-500 sm:text-xs">
                {t('nav.location')}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-brown-700/10 text-brown-900'
                      : 'text-brown-700 hover:bg-brown-700/5 hover:text-brown-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('nav.whatsapp')}
              className="hidden items-center gap-2 rounded-lg bg-[#1FA855] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#178a45] sm:inline-flex"
            >
              <MessageCircle size={17} />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brown-700/20 text-brown-800 transition-colors hover:bg-brown-700/5 lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-brown-700/10 bg-cream-50 lg:hidden">
          <nav className="container-page flex flex-col py-3">
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-lg px-3 py-3 text-base font-semibold transition-colors ${
                    active
                      ? 'bg-brown-700/10 text-brown-900'
                      : 'text-brown-700 hover:bg-brown-700/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={`tel:${settings.phone.replace(/\s/g, '')}`}
              className="mt-2 flex items-center gap-2 rounded-lg border border-brown-700/15 px-3 py-3 text-sm font-semibold text-brown-700"
            >
              <Phone size={16} />
              {settings.phone}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-3 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle size={17} />
              {t('nav.whatsapp')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
