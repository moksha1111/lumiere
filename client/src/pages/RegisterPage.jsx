import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/auth/register', { name: form.name, email: form.email, password: form.password });
      login(data);
      toast.success('Welcome to LUMIÈRE');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-cream">
      {/* Left visual */}
      <div className="hidden lg:block relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1200" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-400/40 via-brand-600/40 to-stone-900/60" />
        <div className="relative h-full flex flex-col justify-between p-14 text-white">
          <Link to="/" className="font-display text-3xl tracking-[0.3em] font-bold">LUMIÈRE</Link>
          <div>
            <p className="text-brand-100 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Join the Circle</p>
            <h1 className="font-display text-5xl leading-tight mb-6">A beauty house built for the devoted.</h1>
            <p className="text-white/80 font-light max-w-md">Complimentary samples, members-only shades, and early access to every launch.</p>
          </div>
          <p className="text-xs text-white/60 tracking-widest uppercase">Cruelty-free · Vegan · Clean</p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden block text-center font-display text-3xl text-brand-600 tracking-[0.3em] font-bold mb-8">LUMIÈRE</Link>
          <div className="bg-white rounded-3xl shadow-petal p-10 border border-brand-100/60">
            <div className="mb-8">
              <h2 className="font-display text-3xl text-stone-900 font-medium">Create Account</h2>
              <p className="text-stone-500 text-sm mt-2 font-light">Begin your ritual with us.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                ['name', 'Full Name', 'text', 'Your full name'],
                ['email', 'Email', 'email', 'you@example.com'],
                ['password', 'Password', 'password', '••••••••'],
                ['confirm', 'Confirm Password', 'password', '••••••••']
              ].map(([field, label, type, placeholder]) => (
                <div key={field}>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">{label}</label>
                  <input type={type} required value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 transition-all" placeholder={placeholder} />
                </div>
              ))}
              <button type="submit" disabled={loading} className="w-full bg-brand-500 text-white py-3.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 transition-colors shadow-soft">
                {loading ? 'Creating...' : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-sm text-stone-500 mt-8 font-light">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-600 font-semibold hover:text-brand-700 underline underline-offset-4">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
