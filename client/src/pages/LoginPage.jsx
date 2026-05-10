import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      toast.success(`Welcome back, ${data.name.split(' ')[0]}`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-cream">
      {/* Left visual */}
      <div className="hidden lg:block relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-500/40 via-brand-600/30 to-stone-900/60" />
        <div className="relative h-full flex flex-col justify-between p-14 text-white">
          <Link to="/" className="font-display text-3xl tracking-[0.3em] font-bold">LUMIÈRE</Link>
          <div>
            <p className="text-brand-100 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Welcome Back</p>
            <h1 className="font-display text-5xl leading-tight mb-6">Your beauty ritual, continued.</h1>
            <p className="text-white/80 font-light max-w-md">Sign in to view your orders, manage your profile, and unlock members-only shades.</p>
          </div>
          <p className="text-xs text-white/60 tracking-widest uppercase">Crafted with intention · Made to last</p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden block text-center font-display text-3xl text-brand-600 tracking-[0.3em] font-bold mb-8">LUMIÈRE</Link>
          <div className="bg-white rounded-3xl shadow-petal p-10 border border-brand-100/60">
            <div className="mb-8">
              <h2 className="font-display text-3xl text-stone-900 font-medium">Sign In</h2>
              <p className="text-stone-500 text-sm mt-2 font-light">Welcome back to the collection.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Email</label>
                <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">Password</label>
                <input type="password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all" placeholder="••••••••" />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-brand-500 text-white py-3.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 transition-colors shadow-soft">
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="text-center text-sm text-stone-500 mt-8 font-light">
              New to LUMIÈRE?{' '}
              <Link to="/register" className="text-brand-600 font-semibold hover:text-brand-700 underline underline-offset-4">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
