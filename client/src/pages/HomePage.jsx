import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import useInView from '../hooks/useInView';
import { StarIcon } from '@heroicons/react/24/solid';

const CATEGORIES = [
  { name: 'Lips', icon: '💋', img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600' },
  { name: 'Eyes', icon: '👁', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600' },
  { name: 'Face', icon: '✨', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600' },
  { name: 'Skincare', icon: '🌸', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600' },
  { name: 'Fragrance', icon: '🕊', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600' },
];

const VALUES = [
  { label: 'Cruelty-Free', icon: '🐰' },
  { label: 'Vegan', icon: '🌿' },
  { label: 'Organic', icon: '🌱' },
  { label: 'Sustainable', icon: '♻️' },
];

const REVIEWS = [
  { name: 'Amélie R.', initials: 'AR', text: 'The Velvet Rose lipstick is everything — that creamy texture, the way it stays put through dinner, the subtle scent of roses. I have already repurchased three times.', rating: 5 },
  { name: 'Sophie L.', initials: 'SL', text: 'LUMIÈRE skincare transformed my routine. My skin has never looked more luminous. Worth every penny — this is the real thing.', rating: 5 },
  { name: 'Isabelle M.', initials: 'IM', text: 'Elegant packaging, impeccable quality, and clean ingredients. Finally a beauty brand that aligns with my values without compromising on luxury.', rating: 5 },
];

let visitTracked = false;

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroRef, heroVisible] = useInView();
  const [catRef, catVisible] = useInView();
  const [featRef, featVisible] = useInView();
  const [storyRef, storyVisible] = useInView();
  const [reviewsRef, reviewsVisible] = useInView();

  useEffect(() => {
    api.get('/products/featured').then(({ data }) => setFeatured(data)).finally(() => setLoading(false));
    if (!visitTracked) {
      visitTracked = true;
      api.post('/visitors/track').catch(() => {});
    }
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-cream/80 via-white/60 to-brand-50/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>
        <div ref={heroRef} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full fade-up ${heroVisible ? 'visible' : ''}`}>
          <div className="max-w-2xl">
            <p className="text-brand-600 text-xs font-semibold uppercase tracking-[0.4em] mb-6">New Season</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-stone-900 leading-[1.05] mb-8 font-medium">
              Timeless Beauty,<br/>
              <span className="italic text-brand-500">Modern</span> Luxury.
            </h1>
            <p className="text-stone-600 text-lg mb-10 leading-relaxed max-w-lg font-light">
              Discover cosmetics crafted with uncompromising ingredients and an artist's eye. For the woman who refuses to choose between clean and couture.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-brand-500 text-white px-9 py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 transition-colors shadow-soft">Shop the Collection</Link>
              <Link to="/products?category=Lips" className="border-2 border-stone-900 text-stone-900 px-9 py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-colors">Explore Lips</Link>
            </div>
            <div className="flex items-center gap-8 mt-16 pt-8 border-t border-stone-300/60">
              <div>
                <p className="font-display text-3xl text-stone-900">20K+</p>
                <p className="text-xs text-stone-500 tracking-widest uppercase mt-1">Reviews</p>
              </div>
              <div>
                <p className="font-display text-3xl text-stone-900">4.9★</p>
                <p className="text-xs text-stone-500 tracking-widest uppercase mt-1">Avg. Rating</p>
              </div>
              <div>
                <p className="font-display text-3xl text-stone-900">120+</p>
                <p className="text-xs text-stone-500 tracking-widest uppercase mt-1">Products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div ref={catRef} className={`fade-up ${catVisible ? 'visible' : ''}`}>
          <div className="text-center mb-14">
            <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Curated for You</p>
            <h2 className="font-display text-4xl sm:text-5xl text-stone-900 font-medium">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link key={cat.name} to={`/products?category=${cat.name}`}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-brand-50 hover:shadow-petal transition-all duration-500">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500'; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-center">
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <p className="font-display text-xl text-white tracking-wide">{cat.name}</p>
                  <p className="text-[10px] text-brand-200 tracking-widest uppercase mt-1">Shop now →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-gradient-to-b from-cream to-brand-50/30 py-24">
        <div ref={featRef} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-up ${featVisible ? 'visible' : ''}`}>
          <div className="flex flex-wrap items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Our Edit</p>
              <h2 className="font-display text-4xl sm:text-5xl text-stone-900 font-medium">Bestsellers</h2>
              <p className="text-stone-500 mt-3 font-light">The most-loved pieces from our collection</p>
            </div>
            <Link to="/products" className="text-brand-600 font-semibold text-sm tracking-widest uppercase hover:text-brand-700 transition-colors border-b border-brand-600 pb-1">Shop All →</Link>
          </div>
          {loading ? <Spinner /> : featured.length === 0 ? (
            <p className="text-center text-stone-400 py-12">No featured products yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div ref={storyRef} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center fade-up ${storyVisible ? 'visible' : ''}`}>
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-petal">
              <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800" alt="LUMIÈRE craft" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-500 text-white rounded-2xl p-6 shadow-petal hidden md:block">
              <p className="font-display text-4xl italic">15</p>
              <p className="text-xs tracking-widest uppercase">years of craft</p>
            </div>
          </div>
          <div>
            <p className="text-gold-600 text-xs font-semibold uppercase tracking-[0.4em] mb-5">Our Story</p>
            <h2 className="font-display text-4xl sm:text-5xl text-stone-900 font-medium mb-8 leading-tight">The Art of Beauty</h2>
            <p className="text-stone-600 leading-relaxed mb-5 font-light">
              LUMIÈRE was born from a quiet rebellion — a belief that clean, conscious cosmetics could still feel indulgent. That luxury and ethics need not be enemies. Every shade, every texture, every bottle is designed with the same obsessive care a couturier brings to silk.
            </p>
            <p className="text-stone-600 leading-relaxed mb-10 font-light">
              We formulate in small batches. We source from women-owned cooperatives. We test on ourselves, never animals. And we make only what we love to wear.
            </p>
            <Link to="/products" className="inline-block border-2 border-stone-900 text-stone-900 px-8 py-3.5 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-colors">Discover Our Story</Link>
          </div>
        </div>
      </section>

      {/* VALUES BAR */}
      <section className="bg-stone-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {VALUES.map((v) => (
            <div key={v.label} className="flex flex-col items-center">
              <div className="text-4xl mb-3">{v.icon}</div>
              <p className="font-display text-xl tracking-wide">{v.label}</p>
              <div className="h-0.5 w-8 bg-gold-500 mt-3" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="rounded-3xl bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 text-white p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold-400/30 blur-3xl translate-y-1/2 -translate-x-1/4" />
          <div className="relative">
            <p className="text-brand-100 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Members Only</p>
            <h3 className="font-display text-4xl md:text-5xl mb-5 font-medium">Join the LUMIÈRE Circle</h3>
            <p className="text-brand-50 max-w-lg mx-auto mb-8 font-light">Early access to new launches, members-only shades, and complimentary samples with every order.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" className="flex-1 px-5 py-4 rounded-xl text-stone-900 focus:outline-none focus:ring-2 focus:ring-gold-400" />
              <button type="submit" className="bg-stone-900 text-white px-8 py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-stone-800 transition-colors">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-brand-50/40 py-24">
        <div ref={reviewsRef} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-up ${reviewsVisible ? 'visible' : ''}`}>
          <div className="text-center mb-14">
            <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-4">Loved by Thousands</p>
            <h2 className="font-display text-4xl sm:text-5xl text-stone-900 font-medium">She Says</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-white rounded-2xl p-8 shadow-soft border border-brand-100/60">
                <div className="flex mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <StarIcon key={s} className={`w-4 h-4 ${s <= r.rating ? 'text-gold-500' : 'text-stone-200'}`} />
                  ))}
                </div>
                <p className="text-stone-700 leading-relaxed mb-6 italic font-light">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-brand-100">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center text-white font-semibold">{r.initials}</div>
                  <div>
                    <p className="font-semibold text-stone-900 text-sm">{r.name}</p>
                    <p className="text-xs text-stone-400">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
