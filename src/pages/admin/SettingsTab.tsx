import { useState } from 'react';
import type { BusinessSettings, Category, Product } from '../../types';

interface SettingsTabProps {
  data: { categories: Category[]; products: Product[]; settings: BusinessSettings };
  setData: (data: {
    categories: Category[];
    products: Product[];
    settings: BusinessSettings;
  }) => void;
}

export default function SettingsTab({ data, setData }: SettingsTabProps) {
  const { settings } = data;
  const [form, setForm] = useState<BusinessSettings>(settings);
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof BusinessSettings>(
    key: K,
    value: BusinessSettings[K]
  ) => setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setData({
      ...data,
      settings: {
        ...form,
        whatsapp_number: form.whatsapp_number.replace(/\D/g, '') || form.whatsapp_number,
      },
    });
    setSaved(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <h2 className="font-display text-lg font-bold text-brown-900">
        वेबसाइट सेटिंग्स
      </h2>
      <p className="mt-1 text-xs text-brown-500">
        येथे केलेले बदल ताबडतोब वेबसाइटवर दिसतील.
      </p>

      {saved && (
        <p className="mt-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          सेटिंग्स यशस्वीरित्या जतन केल्या आहेत.
        </p>
      )}

      <form onSubmit={submit} className="mt-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              व्यवसायाचे नाव
            </label>
            <input
              value={form.business_name}
              onChange={(e) => set('business_name', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              लोगो लिंक (ऐच्छिक)
            </label>
            <input
              value={form.logo}
              onChange={(e) => set('logo', e.target.value)}
              placeholder="https://उदाहरण.कॉम/लोगो.png"
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              WhatsApp क्रमांक (91 + क्रमांक)
            </label>
            <input
              value={form.whatsapp_number}
              onChange={(e) => set('whatsapp_number', e.target.value)}
              placeholder="919876543210"
              className="input-field"
            />
            <p className="mt-1 text-[11px] text-brown-500">
              देश कोडसह लिहा, उदा. 919876543210. ऑर्डर बटने या क्रमांकावर
              उघडतील.
            </p>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              दूरध्वनी क्रमांक
            </label>
            <input
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              पत्ता
            </label>
            <input
              value={form.address}
              onChange={(e) => set('address', e.target.value)}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              Google Maps लिंक
            </label>
            <input
              value={form.google_maps_url}
              onChange={(e) => set('google_maps_url', e.target.value)}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              आमच्याबद्दल मजकूर (मराठी)
            </label>
            <textarea
              value={form.about_description}
              onChange={(e) => set('about_description', e.target.value)}
              rows={5}
              className="input-field resize-y"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              About Us text (English)
            </label>
            <textarea
              value={form.about_description_en ?? ''}
              onChange={(e) => set('about_description_en', e.target.value)}
              rows={5}
              className="input-field resize-y"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              हमारे बारे में (हिंदी)
            </label>
            <textarea
              value={form.about_description_hi ?? ''}
              onChange={(e) => set('about_description_hi', e.target.value)}
              rows={5}
              className="input-field resize-y"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              व्यवसाय वेळ
            </label>
            <input
              value={form.business_hours}
              onChange={(e) => set('business_hours', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              सोशल मीडिया लिंक (ऐच्छिक)
            </label>
            <input
              value={form.social_links}
              onChange={(e) => set('social_links', e.target.value)}
              placeholder="Facebook, Instagram लिंक"
              className="input-field"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-6 !px-8 !py-3">
          सेटिंग्स जतन करा
        </button>
      </form>
    </div>
  );
}
