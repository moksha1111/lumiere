import { useState, useEffect } from 'react';
import api from '../../utils/axios';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';
import { TrashIcon, ShieldCheckIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../context/AuthContext';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user: me } = useAuth();

  useEffect(() => {
    api.get('/users').then(({ data }) => setUsers(data)).finally(() => setLoading(false));
  }, []);

  const toggleRole = async (u) => {
    const action = u.role === 'admin' ? 'remove admin rights from' : 'make admin';
    if (!confirm(`Are you sure you want to ${action} ${u.name}?`)) return;
    try {
      const { data } = await api.put(`/users/${u._id}/role`);
      setUsers(users.map(x => x._id === u._id ? { ...x, role: data.role } : x));
      toast.success(`${u.name} is now ${data.role}`);
    } catch (err) { toast.error(err.response?.data?.message || 'Role update failed'); }
  };

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    try { await api.delete(`/users/${id}`); setUsers(users.filter(u => u._id !== id)); toast.success('User removed'); }
    catch { toast.error('Delete failed'); }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="mb-8">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-2">Customers</p>
        <h1 className="font-display text-4xl text-stone-900 font-medium">Users <span className="text-stone-400 text-2xl font-light">({users.length})</span></h1>
      </div>

      <div className="bg-white rounded-2xl border border-brand-100/60 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 border-b border-brand-100">
              <tr>{['User','Email','Role','Joined','Actions'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-[10px] font-bold text-stone-500 uppercase tracking-widest">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-brand-100/50">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center text-sm font-semibold text-white">{u.name?.[0]?.toUpperCase()}</div>
                      <span className="font-medium text-stone-900">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-stone-500">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${u.role === 'admin' ? 'bg-gold-500/20 text-gold-600' : 'bg-stone-100 text-stone-600'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-stone-400 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3">
                    {u._id !== me._id ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleRole(u)}
                          title={u.role === 'admin' ? 'Remove admin' : 'Make admin'}
                          className={`p-2 rounded-lg transition-colors ${u.role === 'admin' ? 'text-gold-600 hover:bg-gold-500/10' : 'text-stone-400 hover:bg-stone-100'}`}
                        >
                          {u.role === 'admin' ? <ShieldCheckIcon className="w-4 h-4" /> : <ShieldExclamationIcon className="w-4 h-4" />}
                        </button>
                        <button onClick={() => deleteUser(u._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><TrashIcon className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <span className="text-[10px] text-stone-300 tracking-widest uppercase">You</span>
                    )}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan="5" className="px-5 py-10 text-center text-stone-400 font-light">No users yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
