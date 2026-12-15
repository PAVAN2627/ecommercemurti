import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Eye, EyeOff } from 'lucide-react';
import type { BusinessSettings, Category, Product } from '../../types';
import { slugify } from '../../lib/whatsapp';

interface CategoriesTabProps {
  data: { categories: Category[]; products: Product[]; settings: BusinessSettings };
  setData: (data: { categories: Category[]; products: Product[]; settings: BusinessSettings }) => void;
}

const emptyCategory = (): Category => ({
  id: 'cat-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  name: '',
  slug: '',
  image: '',
  description: '',
  is_active: true,
  created_at: new Date().toISOString(),
});

export default function CategoriesTab({ data, setData }: CategoriesTabProps) {
  const { categories, products } = data;
  const [editing, setEditing] = useState<Category | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Category | null>(null);

  const save = (c: Category) => {
    const exists = categories.some((x) => x.id === c.id);
    const next = exists
      ? categories.map((x) => (x.id === c.id ? c : x))
      : [...categories, c];
    setData({ ...data, categories: next });
    setEditing(null);
  };

  const remove = (c: Category) => {
    setData({
      ...data,
      categories: categories.filter((x) => x.id !== c.id),
      products: products.map((p) =>
        p.category_id === c.id ? { ...p, category_id: '' } : p
      ),
    });
    setConfirmDelete(null);
  };

  const toggleActive = (c: Category) => {
    setData({
      ...data,
      categories: categories.map((x) =>
        x.id === c.id ? { ...x, is_active: !x.is_active } : x
      ),
    });
  };

  const productCount = (id: string) =>
    products.filter((p) => p.category_id === id).length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brown-900">
          श्रेणी व्यवस्थापन ({categories.length})
        </h2>
        <button
          onClick={() => setEditing(emptyCategory())}
          className="btn-primary !px-4 !py-2.5 !text-xs sm:!text-sm"
        >
          <Plus size={16} />
          नवीन श्रेणी
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <div
            key={c.id}
            className="overflow-hidden rounded-xl bg-white shadow-card"
          >
            <div className="aspect-[3/2] bg-cream-200">
              {c.image && (
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-brown-900">
                    {c.name || '(नाव नाही)'}
                  </p>
                  <p className="mt-0.5 text-xs text-brown-500">
                    {productCount(c.id)} उत्पादने
                  </p>
                </div>
                <span
                  className={`flex-shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    c.is_active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-brown-800/10 text-brown-600'
                  }`}
                >
                  {c.is_active ? 'दिसते' : 'लपविले'}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-brown-600">
                {c.description}
              </p>
              <div className="mt-3 flex gap-1.5">
                <button
                  onClick={() => toggleActive(c)}
                  title={c.is_active ? 'लपवा' : 'दाखवा'}
                  className={`inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                    c.is_active
                      ? 'border-brown-700/15 text-brown-600 hover:bg-brown-700/5'
                      : 'border-gold-500 bg-gold-400/10 text-gold-700'
                  }`}
                >
                  {c.is_active ? <EyeOff size={14} /> : <Eye size={14} />}
                  {c.is_active ? 'लपवा' : 'दाखवा'}
                </button>
                <button
                  onClick={() => setEditing(c)}
                  title="संपादित करा"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brown-700/15 text-brown-600 transition-colors hover:bg-brown-700/5"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => setConfirmDelete(c)}
                  title="काढून टाका"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition-colors hover:bg-red-50"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <CategoryEditor
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brown-900/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-cardHover">
            <h3 className="font-display text-lg font-bold text-brown-900">
              श्रेणी काढून टाकायची आहे?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brown-600">
              "{confirmDelete.name}" ही श्रेणी काढून टाकली जाईल. या श्रेणीतील{' '}
              {productCount(confirmDelete.id)} उत्पादने श्रेणीविना राहतील
              (उत्पादने काढून टाकली जाणार नाहीत).
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => remove(confirmDelete)}
                className="flex-1 rounded-lg bg-maroon-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-maroon-700"
              >
                होय, काढून टाका
              </button>
              <button
                onClick={() => setConfirmDelete(null)}
                className="btn-outline flex-1"
              >
                रद्द करा
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CategoryEditor({
  initial,
  onClose,
  onSave,
}: {
  initial: Category;
  onClose: () => void;
  onSave: (c: Category) => void;
}) {
  const [form, setForm] = useState<Category>(initial);
  const [error, setError] = useState('');

  const set = <K extends keyof Category>(key: K, value: Category[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('श्रेणीचे नाव आवश्यक आहे.');
      return;
    }
    setError('');
    onSave({ ...form, slug: form.slug.trim() || slugify(form.name) || form.id });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brown-900/60 p-4">
      <div className="mx-auto my-10 w-full max-w-md rounded-2xl bg-white shadow-cardHover">
        <div className="flex items-center justify-between border-b border-brown-700/10 px-5 py-4">
          <h3 className="font-display text-lg font-bold text-brown-900">
            {initial.name ? 'श्रेणी संपादित करा' : 'नवीन श्रेणी'}
          </h3>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-brown-600 transition-colors hover:bg-brown-700/5"
            aria-label="बंद करा"
          >
            <X size={19} />
          </button>
        </div>
        <form onSubmit={submit} className="px-5 py-5">
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                श्रेणीचे नाव (मराठी) *
              </label>
              <input
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="उदा. गणपती बाप्पा"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                Category Name (English)
              </label>
              <input
                value={form.name_en ?? ''}
                onChange={(e) => set('name_en', e.target.value)}
                placeholder="e.g. Ganpati Bappa"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                श्रेणी का नाम (हिंदी)
              </label>
              <input
                value={form.name_hi ?? ''}
                onChange={(e) => set('name_hi', e.target.value)}
                placeholder="उदा. गणपती बाप्पा"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                प्रतिमा लिंक
              </label>
              <input
                value={form.image}
                onChange={(e) => set('image', e.target.value)}
                placeholder="https://उदाहरण.कॉम/प्रतिमा.jpg"
                className="input-field"
              />
              {form.image && (
                <div className="mt-2 h-24 w-full overflow-hidden rounded-lg bg-cream-200">
                  <img
                    src={form.image}
                    alt="श्रेणी प्रतिमा"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                वर्णन (मराठी)
              </label>
              <textarea
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                rows={3}
                className="input-field resize-y"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                Description (English)
              </label>
              <textarea
                value={form.description_en ?? ''}
                onChange={(e) => set('description_en', e.target.value)}
                rows={3}
                className="input-field resize-y"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                विवरण (हिंदी)
              </label>
              <textarea
                value={form.description_hi ?? ''}
                onChange={(e) => set('description_hi', e.target.value)}
                rows={3}
                className="input-field resize-y"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-brown-800">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => set('is_active', e.target.checked)}
                className="h-4 w-4 accent-gold-600"
              />
              वेबसाइटवर दिसते
            </label>
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <div className="mt-6 flex gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline flex-1"
            >
              रद्द करा
            </button>
            <button type="submit" className="btn-primary flex-1">
              जतन करा
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
