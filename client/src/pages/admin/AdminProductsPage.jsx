import { useState, useEffect } from 'react';
import api from '../../utils/axios';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';
import { PencilIcon, TrashIcon, PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

const FALLBACK = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=80';

const EMPTY = {
  name: '', description: '', price: '', originalPrice: '', category: 'Lips', brand: 'LUMIÈRE',
  stock: '', images: '', featured: false, tags: '',
  shade: '', finish: '', volume: '', ingredients: ''
};

const CATEGORIES = ['Lips', 'Eyes', 'Face', 'Skincare', 'Fragrance'];

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = () => {
    setLoading(true);
    api.get(`/products?page=${page}&limit=10`)
      .then(({ data }) => { setProducts(data.products || []); setPages(data.pages || 1); })
      .finally(() => setLoading(false));
  };

  useEffect(load, [page]);

  const openCreate = () => { setForm(EMPTY); setEditing(null); setModal(true); };
  const openEdit = (p) => {
    setForm({
      name: p.name || '',
      description: p.description || '',
      price: p.price ?? '',
      originalPrice: p.originalPrice ?? '',
      category: p.category || 'Lips',
      brand: p.brand || 'LUMIÈRE',
      stock: p.stock ?? '',
      images: p.images?.join(', ') || '',
      featured: !!p.featured,
      tags: p.tags?.join(', ') || '',
      shade: p.shade || '',
      finish: p.finish || '',
      volume: p.volume || '',
      ingredients: Array.isArray(p.ingredients) ? p.ingredients.join(', ') : (p.ingredients || ''),
    });
    setEditing(p._id);
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice) || 0,
      stock: Number(form.stock),
      images: form.images.split(',').map(s => s.trim()).filter(Boolean),
      tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
      ingredients: form.ingredients.split(',').map(s => s.trim()).filter(Boolean),
    };
    try {
      if (editing) { await api.put(`/products/${editing}`, payload); toast.success('Product updated'); }
      else { await api.post('/products', payload); toast.success('Product created'); }
      setModal(false); load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving product');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try { await api.delete(`/products/${id}`); toast.success('Deleted'); load(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-2">Catalog</p>
          <h1 className="font-display text-4xl text-stone-900 font-medium">Products</h1>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-brand-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 transition-colors shadow-soft">
          <PlusIcon className="w-4 h-4" /> New Product
        </button>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-2xl border border-brand-100/60 overflow-hidden shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 border-b border-brand-100">
                <tr>{['Image','Name','Category','Price','Stock','Featured','Actions'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-[10px] font-bold text-stone-500 uppercase tracking-widest">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-brand-100/50">
                {products.map(p => (
                  <tr key={p._id} className="hover:bg-brand-50/30 transition-colors">
                    <td className="px-5 py-3">
                      <img src={p.images?.[0]} alt="" className="w-12 h-12 rounded-xl object-cover bg-brand-50"
                        onError={e => { e.target.src = FALLBACK; }} />
                    </td>
                    <td className="px-5 py-3 font-medium text-stone-900 max-w-xs truncate">
                      {p.name}
                      {p.shade && <span className="block text-xs italic text-stone-500 mt-0.5">• {p.shade}</span>}
                    </td>
                    <td className="px-5 py-3 text-stone-500 text-xs uppercase tracking-widest">{p.category}</td>
                    <td className="px-5 py-3 font-semibold">${p.price}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-5 py-3">{p.featured ? <span className="text-gold-600 text-lg">★</span> : <span className="text-stone-300">—</span>}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(p)} className="p-2 text-brand-500 hover:bg-brand-50 rounded-lg transition-colors"><PencilIcon className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(p._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr><td colSpan="7" className="px-5 py-10 text-center text-stone-400 font-light">No products yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {pages > 1 && (
            <div className="flex justify-center gap-2 p-4 border-t border-brand-100">
              {Array.from({length: pages}, (_,i) => i+1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${page===p ? 'bg-brand-500 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>{p}</button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModal(false)}>
          <div className="bg-white rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-petal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl text-stone-900 font-medium">{editing ? 'Edit Product' : 'New Product'}</h2>
              <button onClick={() => setModal(false)} className="p-2 text-stone-400 hover:text-stone-900 rounded-lg"><XMarkIcon className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-5">
              <Field label="Name" required>
                <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputCls} required />
              </Field>
              <Field label="Description" required>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className={inputCls + ' resize-none'} required />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Price" required>
                  <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className={inputCls} required />
                </Field>
                <Field label="Original Price (optional)">
                  <input type="number" step="0.01" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})} className={inputCls} />
                </Field>
                <Field label="Category" required>
                  <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className={inputCls}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Brand">
                  <input value={form.brand} onChange={e => setForm({...form, brand: e.target.value})} className={inputCls} />
                </Field>
                <Field label="Stock" required>
                  <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className={inputCls} required />
                </Field>
                <Field label="Shade (e.g. Ruby Noir)">
                  <input value={form.shade} onChange={e => setForm({...form, shade: e.target.value})} className={inputCls} />
                </Field>
                <Field label="Finish (matte, satin...)">
                  <input value={form.finish} onChange={e => setForm({...form, finish: e.target.value})} className={inputCls} />
                </Field>
                <Field label="Volume (e.g. 30ml)">
                  <input value={form.volume} onChange={e => setForm({...form, volume: e.target.value})} className={inputCls} />
                </Field>
              </div>
              <Field label="Image URLs (comma-separated)">
                <textarea value={form.images} onChange={e => setForm({...form, images: e.target.value})} rows={2} className={inputCls + ' resize-none'} />
              </Field>
              <Field label="Ingredients (comma-separated)">
                <textarea value={form.ingredients} onChange={e => setForm({...form, ingredients: e.target.value})} rows={2} className={inputCls + ' resize-none'} />
              </Field>
              <Field label="Tags (comma-separated)">
                <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} className={inputCls} />
              </Field>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} className="w-4 h-4 rounded accent-brand-500" />
                <span className="text-sm font-medium text-stone-700">Featured product</span>
              </label>
              <div className="flex gap-3 pt-4">
                <button type="submit" disabled={saving} className="flex-1 bg-brand-500 text-white py-3.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 transition-colors shadow-soft">{saving ? 'Saving...' : 'Save'}</button>
                <button type="button" onClick={() => setModal(false)} className="flex-1 border-2 border-stone-300 text-stone-700 py-3.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-stone-50 transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const inputCls = "w-full border border-brand-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500";

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">{label}{required && <span className="text-brand-500 ml-1">*</span>}</label>
      {children}
    </div>
  );
}
