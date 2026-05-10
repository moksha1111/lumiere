import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/axios';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', password: '', address: user?.address || {} });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name: form.name, email: form.email, address: form.address };
      if (form.password) payload.password = form.password;
      const { data } = await api.put('/users/profile', payload);
      login({ ...user, ...data });
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-3">Your Account</p>
        <h1 className="font-display text-5xl text-stone-900 font-medium">My Profile</h1>
      </div>

      <div className="bg-white rounded-2xl border border-brand-100/60 p-10 shadow-soft">
        <div className="flex items-center gap-5 mb-10 pb-10 border-b border-brand-100">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-300 via-brand-400 to-brand-600 flex items-center justify-center text-3xl font-display font-medium text-white shadow-petal">{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <p className="font-display text-2xl text-stone-900">{user?.name}</p>
            <p className="text-stone-500 text-sm font-light mt-0.5">{user?.email}</p>
            <span className="inline-block mt-2 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-brand-100 text-brand-700">{user?.role}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {[['name','Full Name','text'],['email','Email','email']].map(([field,label,type]) => (
            <div key={field}>
              <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">{label}</label>
              <input type={type} value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">New Password <span className="normal-case tracking-normal text-stone-400">(leave blank to keep current)</span></label>
            <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500" placeholder="••••••••" />
          </div>

          <div className="border-t border-brand-100 pt-6">
            <h3 className="font-display text-xl text-stone-900 mb-5">Shipping Address</h3>
            <div className="grid grid-cols-2 gap-4">
              {[['street','Street','col-span-2'],['city','City',''],['state','State',''],['zip','ZIP',''],['country','Country','']].map(([field,label,cls]) => (
                <div key={field} className={cls}>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">{label}</label>
                  <input value={form.address?.[field] || ''} onChange={e => setForm({...form, address: {...form.address, [field]: e.target.value}})} className="w-full border border-brand-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-brand-500" />
                </div>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-brand-500 text-white py-3.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 transition-colors shadow-soft">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
