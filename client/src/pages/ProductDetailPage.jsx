import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { StarIcon, ShoppingBagIcon, MinusIcon, PlusIcon, HeartIcon } from '@heroicons/react/24/solid';
import { ChevronDownIcon, TruckIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';

const FALLBACK = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [showIngredients, setShowIngredients] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${id}`).then(({ data }) => setProduct(data)).finally(() => setLoading(false));
    setActiveImg(0); setQty(1);
  }, [id]);

  if (loading) return <Spinner />;
  if (!product) return <div className="text-center py-20 font-display text-2xl text-stone-500">Product not found.</div>;

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return; }
    try { await addToCart(product._id, qty); toast.success('Added to bag'); }
    catch { toast.error('Failed to add to bag'); }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setSubmitting(true);
    try {
      await api.post(`/products/${id}/reviews`, { rating: reviewRating, comment: reviewComment });
      toast.success('Thank you for your review');
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
      setReviewComment('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally { setSubmitting(false); }
  };

  const shade = product.shade || product.tags?.[0];
  const finish = product.finish || product.tags?.[1];
  const volume = product.volume || product.tags?.[2];
  const ingredients = product.ingredients
    ? (Array.isArray(product.ingredients) ? product.ingredients : product.ingredients.split(',').map(s => s.trim()))
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-xs text-stone-400 mb-6 tracking-widest uppercase">
        <span className="hover:text-brand-500 cursor-pointer" onClick={() => navigate('/')}>Home</span> / <span className="hover:text-brand-500 cursor-pointer" onClick={() => navigate('/products')}>Shop</span> / <span className="text-stone-700">{product.category}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-20">
        {/* Gallery */}
        <div>
          <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-brand-50 to-cream aspect-square mb-4 shadow-soft">
            <img
              src={product.images?.[activeImg] || FALLBACK}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={e => { e.target.src = FALLBACK; }}
            />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-brand-500' : 'border-transparent hover:border-brand-300'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" onError={e => { e.target.src = FALLBACK; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-gold-600 text-xs font-semibold uppercase tracking-[0.4em] mb-3">{product.category} {product.brand && `· ${product.brand}`}</p>
          <h1 className="font-display text-4xl lg:text-5xl text-stone-900 font-medium mb-4 leading-tight">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex">
              {[1,2,3,4,5].map(s => <StarIcon key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'text-gold-500' : 'text-stone-200'}`} />)}
            </div>
            <span className="text-sm text-stone-500">{product.rating?.toFixed(1)} · {product.numReviews} reviews</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-4xl text-stone-900">${product.price?.toFixed(2)}</span>
            {product.originalPrice > product.price && <span className="text-xl text-stone-400 line-through">${product.originalPrice?.toFixed(2)}</span>}
          </div>

          {/* Attribute tags */}
          {(shade || finish || volume) && (
            <div className="grid grid-cols-3 gap-3 mb-8">
              {shade && <AttrBox label="Shade" value={shade} />}
              {finish && <AttrBox label="Finish" value={finish} />}
              {volume && <AttrBox label="Volume" value={volume} />}
            </div>
          )}

          <p className="text-stone-600 leading-relaxed mb-8 font-light">{product.description}</p>

          {/* Quantity and add */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center border border-brand-200 rounded-xl bg-white">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-3 hover:bg-brand-50 transition-colors rounded-l-xl"><MinusIcon className="w-4 h-4" /></button>
              <span className="px-5 py-3 font-semibold">{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="p-3 hover:bg-brand-50 transition-colors rounded-r-xl"><PlusIcon className="w-4 h-4" /></button>
            </div>
            <span className="text-xs text-stone-500 tracking-widest uppercase">{product.stock} in stock</span>
          </div>

          <div className="flex gap-3 mb-8">
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              className="flex-1 flex items-center justify-center gap-2 bg-brand-500 text-white py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-soft">
              <ShoppingBagIcon className="w-5 h-5" />
              {product.stock === 0 ? 'Sold Out' : 'Add to Bag'}
            </button>
            <button className="border-2 border-stone-300 hover:border-brand-500 text-stone-700 hover:text-brand-500 p-4 rounded-xl transition-colors" aria-label="Wishlist">
              <HeartIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Trust icons */}
          <div className="grid grid-cols-2 gap-4 mb-8 pb-8 border-b border-brand-100">
            <div className="flex items-center gap-3">
              <TruckIcon className="w-5 h-5 text-brand-500" />
              <div>
                <p className="text-xs text-stone-400 uppercase tracking-widest">Shipping</p>
                <p className="text-sm font-medium text-stone-800">Free over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <SparklesIcon className="w-5 h-5 text-gold-500" />
              <div>
                <p className="text-xs text-stone-400 uppercase tracking-widest">Free samples</p>
                <p className="text-sm font-medium text-stone-800">With every order</p>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          {ingredients.length > 0 && (
            <div className="mb-6">
              <button onClick={() => setShowIngredients(!showIngredients)} className="flex items-center justify-between w-full text-left py-4 border-b border-brand-100">
                <span className="font-display text-xl text-stone-900">Ingredients</span>
                <ChevronDownIcon className={`w-5 h-5 text-stone-400 transition-transform ${showIngredients ? 'rotate-180' : ''}`} />
              </button>
              {showIngredients && (
                <p className="text-sm text-stone-600 leading-relaxed pt-4 font-light">{ingredients.join(', ')}</p>
              )}
            </div>
          )}

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {product.tags.map(t => <span key={t} className="bg-brand-50 text-brand-700 px-3 py-1 rounded-full text-xs font-medium tracking-wide">{t}</span>)}
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <div className="border-t border-brand-100 pt-14">
        <h2 className="font-display text-3xl text-stone-900 font-medium mb-10">She Says</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            {product.reviews?.length === 0 ? (
              <p className="text-stone-400 font-light">No reviews yet — be the first to share.</p>
            ) : (
              <div className="space-y-5">
                {product.reviews.map((r) => (
                  <div key={r._id} className="bg-white rounded-2xl p-6 border border-brand-100/60 shadow-soft">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 flex items-center justify-center text-white font-semibold text-sm">{r.name?.[0]?.toUpperCase()}</div>
                        <span className="font-semibold text-stone-900">{r.name}</span>
                      </div>
                      <div className="flex">{[1,2,3,4,5].map(s => <StarIcon key={s} className={`w-4 h-4 ${s <= r.rating ? 'text-gold-500' : 'text-stone-200'}`} />)}</div>
                    </div>
                    <p className="text-stone-600 text-sm font-light leading-relaxed">{r.comment}</p>
                    <p className="text-xs text-stone-400 mt-3">{new Date(r.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <div>
              <h3 className="font-display text-2xl text-stone-900 mb-6">Share Your Experience</h3>
              <form onSubmit={handleReview} className="space-y-5 bg-white rounded-2xl p-6 border border-brand-100/60">
                <div>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-3">Rating</label>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(s => (
                      <button key={s} type="button" onClick={() => setReviewRating(s)}>
                        <StarIcon className={`w-8 h-8 transition-colors ${s <= reviewRating ? 'text-gold-500' : 'text-stone-200 hover:text-gold-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-3">Your thoughts</label>
                  <textarea value={reviewComment} onChange={e => setReviewComment(e.target.value)} required placeholder="How was it?" rows={4} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 resize-none" />
                </div>
                <button type="submit" disabled={submitting} className="bg-brand-500 text-white px-8 py-3 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 transition-colors">
                  {submitting ? 'Sending...' : 'Submit Review'}
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-brand-50/50 rounded-2xl p-8 text-center border border-brand-100">
              <p className="text-stone-600 mb-4 font-light">Sign in to leave a review</p>
              <button onClick={() => navigate('/login')} className="bg-brand-500 text-white px-8 py-3 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 transition-colors">Sign In</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AttrBox({ label, value }) {
  return (
    <div className="bg-brand-50/50 border border-brand-100 rounded-2xl p-3 text-center">
      <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-sm font-semibold text-stone-800 truncate">{value}</p>
    </div>
  );
}
