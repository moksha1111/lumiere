import { useState, useEffect } from 'react';
import api from '../../utils/axios';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';
import { TrashIcon } from '@heroicons/react/24/outline';

function StatCard({ label, value, icon, color }) {
  return (
    <div className="relative bg-white rounded-2xl p-5 border border-brand-100/60 shadow-soft overflow-hidden">
      <div className={`absolute top-0 right-0 w-20 h-20 rounded-full ${color} opacity-10 blur-2xl translate-x-6 -translate-y-6`} />
      <div className="relative">
        <div className="text-2xl mb-2">{icon}</div>
        <div className="font-display text-3xl text-stone-900 font-medium">{value}</div>
        <div className="text-[10px] font-semibold tracking-widest uppercase text-stone-500 mt-1">{label}</div>
      </div>
    </div>
  );
}

function BarChart({ data, label }) {
  const max = Math.max(...(data || []).map(d => d.count), 1);
  return (
    <div className="bg-white rounded-2xl border border-brand-100/60 p-5 shadow-soft">
      <h3 className="font-display text-lg text-stone-900 mb-4">{label}</h3>
      <div className="space-y-2.5">
        {(data || []).map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-sm text-stone-600 w-28 truncate" title={item.name}>{item.name}</span>
            <div className="flex-1 bg-brand-50 rounded-full h-5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-brand-400 to-brand-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(item.count / max) * 100}%` }}
              />
            </div>
            <span className="text-sm font-semibold text-stone-700 w-10 text-right">{item.count}</span>
          </div>
        ))}
        {(!data || data.length === 0) && <p className="text-stone-400 text-sm font-light">No data yet</p>}
      </div>
    </div>
  );
}

function HourlyChart({ data }) {
  const hours = Array.from({ length: 24 }, (_, i) => {
    const match = (data || []).find(d => d.hour === i);
    return { hour: i, count: match ? match.count : 0 };
  });
  const max = Math.max(...hours.map(h => h.count), 1);

  return (
    <div className="bg-white rounded-2xl border border-brand-100/60 p-5 shadow-soft">
      <h3 className="font-display text-lg text-stone-900 mb-4">Today's Traffic by Hour</h3>
      <div className="flex items-end gap-1 h-32">
        {hours.map(h => (
          <div key={h.hour} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full bg-gradient-to-t from-brand-500 to-brand-300 rounded-t transition-all duration-500 min-h-[2px]"
              style={{ height: `${(h.count / max) * 100}%` }}
              title={`${h.hour}:00 — ${h.count} visits`}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-1 mt-1">
        {hours.filter((_, i) => i % 6 === 0).map(h => (
          <span key={h.hour} className="text-[10px] text-stone-400" style={{ width: '25%' }}>
            {h.hour}:00
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AdminVisitorsPage() {
  const [stats, setStats] = useState(null);
  const [visitors, setVisitors] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterDevice, setFilterDevice] = useState('');
  const [filterBrowser, setFilterBrowser] = useState('');

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/visitors/stats');
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats', err);
    }
  };

  const fetchVisitors = async () => {
    try {
      const params = new URLSearchParams({ page, limit: 30 });
      if (search) params.append('search', search);
      if (filterDevice) params.append('device', filterDevice);
      if (filterBrowser) params.append('browser', filterBrowser);
      const { data } = await api.get(`/visitors?${params}`);
      setVisitors(data.visitors || []);
      setTotalPages(data.pages || 1);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('Failed to load visitors', err);
    }
  };

  useEffect(() => {
    Promise.all([fetchStats(), fetchVisitors()]).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchVisitors();
  }, [page, filterDevice, filterBrowser]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchVisitors();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this visit?')) return;
    try {
      await api.delete(`/visitors/${id}`);
      setVisitors(prev => prev.filter(v => v._id !== id));
      setTotal(t => t - 1);
      toast.success('Visit deleted');
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm('Delete ALL visits? This cannot be undone.')) return;
    try {
      const { data } = await api.delete('/visitors');
      toast.success(`${data.deletedCount} visits deleted`);
      setVisitors([]);
      setTotal(0);
      setPage(1);
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-2">Insights</p>
          <h1 className="font-display text-4xl text-stone-900 font-medium">Visitor Analytics</h1>
        </div>
        {total > 0 && (
          <button onClick={handleDeleteAll} className="flex items-center gap-2 bg-red-50 text-red-600 px-5 py-2.5 rounded-xl text-sm font-semibold tracking-widest uppercase hover:bg-red-100 transition-colors">
            <TrashIcon className="w-4 h-4" /> Clear All
          </button>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        <StatCard label="Total Visits" value={stats?.total || 0} icon="👁" color="bg-brand-500" />
        <StatCard label="Unique Visitors" value={stats?.uniqueVisitors || 0} icon="👤" color="bg-purple-500" />
        <StatCard label="Today" value={stats?.today || 0} icon="📅" color="bg-green-500" />
        <StatCard label="This Week" value={stats?.thisWeek || 0} icon="📊" color="bg-blue-500" />
        <StatCard label="This Month" value={stats?.thisMonth || 0} icon="📈" color="bg-yellow-500" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <HourlyChart data={stats?.hourlyToday || []} />
        <BarChart data={stats?.topCountries || []} label="Top Countries" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <BarChart data={stats?.topBrowsers || []} label="Browsers" />
        <BarChart data={stats?.devices || []} label="Devices" />
        <BarChart data={stats?.topPages || []} label="Top Pages" />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-brand-100/60 p-5 mb-6 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-[240px]">
            <input
              type="text"
              placeholder="Search IP, city, or country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-brand-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500"
            />
            <button type="submit" className="bg-brand-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold tracking-widest uppercase hover:bg-brand-600 transition-colors">
              Search
            </button>
          </form>
          <select
            value={filterDevice}
            onChange={(e) => { setFilterDevice(e.target.value); setPage(1); }}
            className="border border-brand-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-brand-500"
          >
            <option value="">All Devices</option>
            <option value="Desktop">Desktop</option>
            <option value="Mobile">Mobile</option>
            <option value="Tablet">Tablet</option>
          </select>
          <select
            value={filterBrowser}
            onChange={(e) => { setFilterBrowser(e.target.value); setPage(1); }}
            className="border border-brand-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-brand-500"
          >
            <option value="">All Browsers</option>
            <option value="Chrome">Chrome</option>
            <option value="Firefox">Firefox</option>
            <option value="Safari">Safari</option>
            <option value="Edge">Edge</option>
            <option value="Opera">Opera</option>
          </select>
          <span className="text-sm text-stone-500">{total} results</span>
        </div>
      </div>

      {/* Visitors Table */}
      <div className="bg-white rounded-2xl border border-brand-100/60 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 text-left text-stone-500 border-b border-brand-100">
                {['IP Address','Location','Browser','OS','Device','Page','ISP','Time','Actions'].map((h, i) => (
                  <th key={h} className={`px-4 py-3 text-[10px] font-bold uppercase tracking-widest ${i === 8 ? 'text-right' : ''}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100/50">
              {visitors.map((v) => (
                <tr key={v._id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-brand-600">{v.ip}</td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-stone-800">{v.city}</span>
                    <span className="text-stone-400 ml-1">/ {v.country}</span>
                  </td>
                  <td className="px-4 py-3 text-stone-700">{v.browser}</td>
                  <td className="px-4 py-3 text-stone-700">{v.os}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      v.device === 'Mobile' ? 'bg-green-100 text-green-700' :
                      v.device === 'Tablet' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>{v.device}</span>
                  </td>
                  <td className="px-4 py-3 text-stone-500 max-w-[200px] truncate" title={v.page}>{v.page}</td>
                  <td className="px-4 py-3 text-stone-500 text-xs">{v.isp}</td>
                  <td className="px-4 py-3 text-stone-500 text-xs whitespace-nowrap">
                    {new Date(v.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => handleDelete(v._id)} className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete visit">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {visitors.length === 0 && (
                <tr><td colSpan="9" className="px-4 py-10 text-center text-stone-400 font-light">No visitors recorded yet</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-brand-100">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 text-xs tracking-widest uppercase font-semibold bg-stone-100 rounded-lg hover:bg-stone-200 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm text-stone-500">Page {page} of {totalPages}</span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 text-xs tracking-widest uppercase font-semibold bg-stone-100 rounded-lg hover:bg-stone-200 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
