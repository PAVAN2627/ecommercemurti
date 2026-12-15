import { MapPin, Phone, MessageCircle, Clock, ExternalLink } from 'lucide-react';
import type { BusinessSettings } from '../types';
import { buildWhatsAppUrl, generalEnquiryMessage } from '../lib/whatsapp';
import { useLanguage } from '../i18n';
import Reveal from '../components/Reveal';

interface ContactPageProps {
  settings: BusinessSettings;
}

export default function ContactPage({ settings }: ContactPageProps) {
  const { t, lang } = useLanguage();
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    generalEnquiryMessage(settings.business_name, lang)
  );

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">{t('contact.title')}</h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-brown-600 sm:text-base">
          {t('contact.subtitle')}
        </p>
      </div>

      <Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-6 text-center shadow-card">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1FA855]/10 text-[#1FA855]">
            <MessageCircle size={22} />
          </span>
          <h2 className="mt-4 text-base font-bold text-brown-900">
            {t('contact.whatsapp')}
          </h2>
          <p className="mt-1.5 text-xs text-brown-600">
            {t('contact.whatsappSub')}
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-4 w-full !px-3 !py-2.5 !text-xs sm:!text-sm"
          >
            <MessageCircle size={15} />
            {t('contact.openWhatsapp')}
          </a>
        </div>

        <div className="rounded-xl bg-white p-6 text-center shadow-card">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-600">
            <Phone size={22} />
          </span>
          <h2 className="mt-4 text-base font-bold text-brown-900">
            {t('contact.phone')}
          </h2>
          <p className="mt-1.5 text-xs text-brown-600">
            {t('contact.phoneSub')}
          </p>
          <a
            href={`tel:${settings.phone.replace(/\s/g, '')}`}
            className="btn-outline mt-4 w-full !px-3 !py-2.5 !text-xs sm:!text-sm"
          >
            <Phone size={15} />
            {settings.phone}
          </a>
        </div>

        <div className="rounded-xl bg-white p-6 text-center shadow-card">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-maroon-600/10 text-maroon-600">
            <MapPin size={22} />
          </span>
          <h2 className="mt-4 text-base font-bold text-brown-900">
            {t('contact.address')}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-brown-600">
            {settings.address}
          </p>
          <a
            href={settings.google_maps_url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-4 w-full !px-3 !py-2.5 !text-xs sm:!text-sm"
          >
            <ExternalLink size={15} />
            {t('contact.map')}
          </a>
        </div>

        <div className="rounded-xl bg-white p-6 text-center shadow-card">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brown-700/10 text-brown-700">
            <Clock size={22} />
          </span>
          <h2 className="mt-4 text-base font-bold text-brown-900">
            {t('contact.hours')}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-brown-600">
            {settings.business_hours}
          </p>
        </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-10 overflow-hidden rounded-2xl shadow-card">
          <iframe
            title={t('contact.mapTitle')}
            src="https://www.google.com/maps?q=Pali,Satara,Maharashtra&output=embed"
            className="h-80 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>

      <Reveal variant="scale" delay={120}>
        <div className="mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 p-7 text-center sm:p-10">
          <h2 className="font-display text-xl font-extrabold text-brown-900 sm:text-2xl">
            {t('contact.ctaTitle')}
          </h2>
          <p className="mt-2 text-sm font-medium text-brown-800">
            {t('contact.ctaSubtitle')}
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mx-auto mt-5 !px-8 !py-3 !text-base"
          >
            <MessageCircle size={19} />
            {t('nav.whatsapp')}
          </a>
        </div>
      </Reveal>
    </div>
  );
}
