import { Link } from 'react-router-dom';

const COLS = [
  {
    title: 'Shop',
    links: [
      ['All Products', '/products'],
      ['Lips', '/products?category=Lips'],
      ['Eyes', '/products?category=Eyes'],
      ['Face', '/products?category=Face'],
      ['Skincare', '/products?category=Skincare'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Our Story', '#'],
      ['Sustainability', '#'],
      ['Careers', '#'],
      ['Press', '#'],
      ['Journal', '#'],
    ],
  },
  {
    title: 'Support',
    links: [
      ['Contact Us', '#'],
      ['Shipping & Returns', '#'],
      ['FAQ', '#'],
      ['Order Tracking', '/orders'],
      ['Size Guide', '#'],
    ],
  },
  {
    title: 'Connect',
    links: [
      ['Instagram', '#'],
      ['TikTok', '#'],
      ['Pinterest', '#'],
      ['YouTube', '#'],
      ['Newsletter', '#'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-stone-800">
          <div className="col-span-2">
            <h3 className="font-display text-3xl font-bold text-white tracking-[0.25em] mb-4">LUMIÈRE</h3>
            <p className="text-sm leading-relaxed text-stone-400 max-w-xs font-light">Timeless beauty, modern luxury. Cosmetics crafted with intention — clean, ethical, and unapologetically feminine.</p>
            <div className="flex items-center gap-3 mt-6">
              {['Instagram', 'TikTok', 'Pinterest'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-full border border-stone-700 flex items-center justify-center text-xs hover:border-gold-500 hover:text-gold-500 transition-colors">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-5 text-sm tracking-widest uppercase">{col.title}</h4>
              <ul className="space-y-3 text-sm font-light">
                {col.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="hover:text-brand-300 transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} LUMIÈRE Beauty Co. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-300 transition-colors">Cookies</a>
          </div>
          <p className="text-gold-500/60 tracking-widest">CRUELTY-FREE · VEGAN · MADE WITH LOVE</p>
        </div>
      </div>
    </footer>
  );
}
