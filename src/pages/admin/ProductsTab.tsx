import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Star,
  Tag,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { BusinessSettings, Category, Product } from '../../types';
import { slugify } from '../../lib/whatsapp';

interface ProductsTabProps {
  data: { categories: Category[]; products: Product[]; settings: BusinessSettings };
  setData: (data: { categories: Category[]; products: Product[]; settings: BusinessSettings }) => void;
}

type EditorState = Product | null | 'new';

const emptyProduct = (): Product => ({
  id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
  sku: '',
  name: '',
  slug: '',
  description: '',
  price: 0,
  discount_price: null,
  category_id: '',
  images: [],
  material: 'पितळ (Brass)',
  height: '',
  width: '',
  weight: '',
  is_featured: false,
  is_new_arrival: false,
  is_available: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

export default function ProductsTab({ data, setData }: ProductsTabProps) {
  const { products, categories } = data;
  const [editing, setEditing] = useState<EditorState>(null);
  const [confirmDelete, setConfirmDelete] = useState<Product | null>(null);

  const save = (p: Product) => {
    const updated = { ...p, updated_at: new Date().toISOString() };
    const exists = products.some((x) => x.id === p.id);
    const next = exists
      ? products.map((x) => (x.id === p.id ? updated : x))
      : [updated, ...products];
    setData({ ...data, products: next });
    setEditing(null);
  };

  const remove = (p: Product) => {
    setData({ ...data, products: products.filter((x) => x.id !== p.id) });
    setConfirmDelete(null);
  };

  const toggleField = (
    p: Product,
    field: 'is_featured' | 'is_new_arrival' | 'is_available'
  ) => {
    setData({
      ...data,
      products: products.map((x) =>
        x.id === p.id ? { ...x, [field]: !x[field] } : x
      ),
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brown-900">
          उत्पादन व्यवस्थापन ({products.length})
        </h2>
        <button
          onClick={() => setEditing('new')}
          className="btn-primary !px-4 !py-2.5 !text-xs sm:!text-sm"
        >
          <Plus size={16} />
          नवीन उत्पादन
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-card">
        <ul className="divide-y divide-brown-700/8">
          {products.map((p) => {
            const cat = categories.find((c) => c.id === p.category_id);
            return (
              <li
                key={p.id}
                className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
              >
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-cream-200 sm:h-14 sm:w-14">
                  {p.images[0] && (
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-brown-900">
                    {p.name || '(नाव नाही)'}
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-brown-500">
                    <span>{cat?.name ?? 'श्रेणी नाही'}</span>
                    <span>· ID: {p.sku || '—'}</span>
                    <span
                      className={`font-semibold ${
                        p.is_available ? 'text-green-700' : 'text-red-600'
                      }`}
                    >
                      · {p.is_available ? 'उपलब्ध' : 'उपलब्ध नाही'}
                    </span>
                  </p>
                  <div className="mt-1.5 flex gap-1.5">
                    {p.is_featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/15 px-2 py-0.5 text-[10px] font-bold text-gold-700">
                        <Star size={10} /> खास
                      </span>
                    )}
                    {p.is_new_arrival && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">
                        <Tag size={10} /> नवीन
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => toggleField(p, 'is_featured')}
                    title="खास उत्पादन"
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      p.is_featured
                        ? 'border-gold-500 bg-gold-400/15 text-gold-700'
                        : 'border-brown-700/15 text-brown-500 hover:bg-brown-700/5'
                    }`}
                  >
                    <Star size={15} />
                  </button>
                  <button
                    onClick={() => toggleField(p, 'is_new_arrival')}
                    title="नवीन आगमन"
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      p.is_new_arrival
                        ? 'border-green-600 bg-green-100 text-green-700'
                        : 'border-brown-700/15 text-brown-500 hover:bg-brown-700/5'
                    }`}
                  >
                    <Tag size={15} />
                  </button>
                  <button
                    onClick={() => toggleField(p, 'is_available')}
                    title="उपलब्धता"
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      p.is_available
                        ? 'border-green-600 bg-green-100 text-green-700'
                        : 'border-red-300 bg-red-50 text-red-600'
                    }`}
                  >
                    {p.is_available ? <Eye size={15} /> : <EyeOff size={15} />}
                  </button>
                  <button
                    onClick={() => setEditing(p)}
                    title="संपादित करा"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brown-700/15 text-brown-600 transition-colors hover:bg-brown-700/5"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setConfirmDelete(p)}
                    title="काढून टाका"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition-colors hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            );
          })}
          {products.length === 0 && (
            <li className="p-8 text-center">
              <p className="text-sm font-semibold text-brown-600">
                अद्याप कोणतीही उत्पादने नाहीत
              </p>
            </li>
          )}
        </ul>
      </div>

      {editing && (
        <ProductEditor
          initial={editing === 'new' ? emptyProduct() : editing}
          categories={categories}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}

      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brown-900/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-cardHover">
            <h3 className="font-display text-lg font-bold text-brown-900">
              उत्पादन काढून टाकायचे आहे?
            </h3>
            <p className="mt-2 text-sm text-brown-600">
              "{confirmDelete.name}" हे उत्पादन कायमचे काढून टाकले जाईल.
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

function ProductEditor({
  initial,
  categories,
  onClose,
  onSave,
}: {
  initial: Product;
  categories: Category[];
  onClose: () => void;
  onSave: (p: Product) => void;
}) {
  const [form, setForm] = useState<Product>(initial);
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');

  const set = <K extends keyof Product>(key: K, value: Product[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const addImage = () => {
    const url = imageUrl.trim();
    if (!url) return;
    if (!/^https?:\/\//i.test(url)) {
      setError('कृपया योग्य प्रतिमा लिंक (http/https) द्या.');
      return;
    }
    set('images', [...form.images, url]);
    setImageUrl('');
    setError('');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('उत्पादनाचे नाव आवश्यक आहे.');
      return;
    }
    if (form.price <= 0) {
      setError('किंमत 0 पेक्षा जास्त असावी.');
      return;
    }
    if (!form.category_id) {
      setError('कृपया श्रेणी निवडा.');
      return;
    }
    if (
      form.discount_price !== null &&
      form.discount_price >= form.price
    ) {
      setError('सूट किंमत मूळ किंमतीपेक्षा कमी असावी.');
      return;
    }
    const slug = form.slug.trim() || slugify(form.name) || form.sku.toLowerCase();
    setError('');
    onSave({
      ...form,
      slug,
      discount_price:
        form.discount_price !== null && form.discount_price > 0
          ? form.discount_price
          : null,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brown-900/60 p-4">
      <div className="mx-auto my-6 w-full max-w-2xl rounded-2xl bg-white shadow-cardHover">
        <div className="sticky top-0 flex items-center justify-between rounded-t-2xl border-b border-brown-700/10 bg-white px-5 py-4 sm:px-6">
          <h3 className="font-display text-lg font-bold text-brown-900">
            {initial.name ? 'उत्पादन संपादित करा' : 'नवीन उत्पादन जोडा'}
          </h3>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-brown-600 transition-colors hover:bg-brown-700/5"
            aria-label="बंद करा"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={submit} className="px-5 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                उत्पादनाचे नाव (मराठी) *
              </label>
              <input
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="उदा. श्री गणेश पितळी मूर्ती"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                Product Name (English)
              </label>
              <input
                value={form.name_en ?? ''}
                onChange={(e) => set('name_en', e.target.value)}
                placeholder="e.g. Shri Ganesha Brass Idol"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                उत्पादन का नाम (हिंदी)
              </label>
              <input
                value={form.name_hi ?? ''}
                onChange={(e) => set('name_hi', e.target.value)}
                placeholder="उदा. श्री गणेश पीतल मूर्ति"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                उत्पादन ID / SKU *
              </label>
              <input
                value={form.sku}
                onChange={(e) => set('sku', e.target.value)}
                placeholder="BR010"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                श्रेणी *
              </label>
              <select
                value={form.category_id}
                onChange={(e) => set('category_id', e.target.value)}
                className="input-field"
              >
                <option value="">— श्रेणी निवडा —</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                किंमत (₹) *
              </label>
              <input
                type="number"
                min={0}
                value={form.price || ''}
                onChange={(e) => set('price', Number(e.target.value))}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                सूट किंमत (₹)
              </label>
              <input
                type="number"
                min={0}
                value={form.discount_price ?? ''}
                onChange={(e) =>
                  set(
                    'discount_price',
                    e.target.value === '' ? null : Number(e.target.value)
                  )
                }
                placeholder="रिकामे ठेवल्यास सूट नाही"
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                तपशील / वर्णन (मराठी)
              </label>
              <textarea
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                rows={4}
                className="input-field resize-y"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                Description (English)
              </label>
              <textarea
                value={form.description_en ?? ''}
                onChange={(e) => set('description_en', e.target.value)}
                rows={4}
                className="input-field resize-y"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                विवरण (हिंदी)
              </label>
              <textarea
                value={form.description_hi ?? ''}
                onChange={(e) => set('description_hi', e.target.value)}
                rows={4}
                className="input-field resize-y"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                साहित्य
              </label>
              <input
                value={form.material}
                onChange={(e) => set('material', e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                वजन
              </label>
              <input
                value={form.weight}
                onChange={(e) => set('weight', e.target.value)}
                placeholder="उदा. 1.2 किलो"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                उंची
              </label>
              <input
                value={form.height}
                onChange={(e) => set('height', e.target.value)}
                placeholder="उदा. 8 इंच"
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                रुंदी
              </label>
              <input
                value={form.width}
                onChange={(e) => set('width', e.target.value)}
                placeholder="उदा. 5 इंच"
                className="input-field"
              />
            </div>

            {/* Images */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold text-brown-700">
                प्रतिमा लिंक ({form.images.length} जोडल्या)
              </label>
              <div className="flex gap-2">
                <input
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://उदाहरण.कॉम/प्रतिमा.jpg"
                  className="input-field"
                />
                <button
                  type="button"
                  onClick={addImage}
                  className="btn-gold flex-shrink-0 !px-4"
                >
                  <Plus size={16} />
                </button>
              </div>
              {form.images.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {form.images.map((img, i) => (
                    <div
                      key={i}
                      className="relative h-16 w-16 overflow-hidden rounded-lg border border-brown-700/15"
                    >
                      <img
                        src={img}
                        alt={`प्रतिमा ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          set(
                            'images',
                            form.images.filter((_, idx) => idx !== i)
                          )
                        }
                        className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-white"
                        aria-label="प्रतिमा काढा"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Toggles */}
            <div className="sm:col-span-2 flex flex-wrap gap-5 rounded-xl bg-cream-100 p-4">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-brown-800">
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(e) => set('is_featured', e.target.checked)}
                  className="h-4 w-4 accent-gold-600"
                />
                खास उत्पादन
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-brown-800">
                <input
                  type="checkbox"
                  checked={form.is_new_arrival}
                  onChange={(e) => set('is_new_arrival', e.target.checked)}
                  className="h-4 w-4 accent-gold-600"
                />
                नवीन आगमन
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-brown-800">
                <input
                  type="checkbox"
                  checked={form.is_available}
                  onChange={(e) => set('is_available', e.target.checked)}
                  className="h-4 w-4 accent-gold-600"
                />
                उपलब्ध आहे
              </label>
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline sm:order-1"
            >
              रद्द करा
            </button>
            <button type="submit" className="btn-primary sm:order-2">
              जतन करा
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
