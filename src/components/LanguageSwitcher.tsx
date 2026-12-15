import { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { languageNames, useLanguage, type Lang } from '../i18n';

export default function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const langs: Lang[] = ['mr', 'en', 'hi'];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Change language / भाषा बदला"
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${
          dark
            ? 'text-cream-100 hover:bg-cream-50/10'
            : 'border border-brown-700/20 text-brown-700 hover:bg-brown-700/5'
        }`}
      >
        <Globe size={16} />
        <span className="hidden sm:inline">{languageNames[lang]}</span>
        <ChevronDown
          size={13}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1.5 w-40 overflow-hidden rounded-lg bg-white shadow-cardHover ring-1 ring-brown-700/10">
          {langs.map((l) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-sm font-semibold transition-colors ${
                l === lang
                  ? 'bg-gold-400/15 text-gold-700'
                  : 'text-brown-700 hover:bg-brown-700/5'
              }`}
            >
              {languageNames[l]}
              {l === lang && <Check size={15} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
