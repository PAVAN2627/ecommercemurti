import { Link } from 'react-router-dom';
import { MessageCircle, Award, Star, ShieldCheck } from 'lucide-react';
import type { BusinessSettings } from '../types';
import { buildWhatsAppUrl, generalEnquiryMessage } from '../lib/whatsapp';
import { useLanguage } from '../i18n';
import Reveal from '../components/Reveal';

interface AboutPageProps {
  settings: BusinessSettings;
}

export default function AboutPage({ settings }: AboutPageProps) {
  const { t, lang, pick } = useLanguage();
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    generalEnquiryMessage(settings.business_name, lang)
  );

  const features = [
    { icon: Award, title: t('about.f1t'), text: t('about.f1d') },
    { icon: Star, title: t('about.f2t'), text: t('about.f2d') },
    { icon: ShieldCheck, title: t('about.f3t'), text: t('about.f3d') },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="text-center">
        <h1 className="section-title">{t('about.title')}</h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-brown-600 sm:text-base">
          {t('about.subtitle')}
        </p>
      </div>

      <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="overflow-hidden rounded-2xl shadow-cardHover">
          <img
            src="https://images.pexels.com/photos/25945094/pexels-photo-25945094.jpeg?auto=compress&cs=tinysrgb&w=900"
            alt={t('about.title')}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-brown-900 sm:text-2xl">
            {settings.business_name} — पाली, सातारा
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brown-700 sm:text-base">
            {pick(
              settings.about_description,
              settings.about_description_en,
              settings.about_description_hi
            )}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-brown-700 sm:text-base">
            {t('about.para2')}
          </p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {features.map((f, idx) => (
          <Reveal key={f.title} delay={idx * 80}>
            <div className="h-full rounded-xl bg-white p-6 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-600">
                <f.icon size={22} />
              </span>
              <h3 className="mt-4 text-base font-bold text-brown-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brown-600">
                {f.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl bg-brown-800 p-7 text-center sm:p-12">
        <h2 className="font-display text-2xl font-bold text-cream-50 sm:text-3xl">
          {t('about.ctaTitle')}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-cream-200/80 sm:text-base">
          {t('about.ctaSubtitle')}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp !px-7 !py-3 !text-base"
          >
            <MessageCircle size={18} />
            {t('nav.whatsapp')}
          </a>
          <Link to="/products" className="btn-gold !px-7 !py-3 !text-base">
            {t('home.ctaProducts')}
          </Link>
        </div>
      </div>
    </div>
  );
}
