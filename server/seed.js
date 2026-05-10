const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');

// Verified working Unsplash photo IDs (tested 2026-04-18)
const IMG = {
  lipstick: '1522335789203-aabd1fc54bc9',
  makeupBottles: '1596462502278-27bfdc403348',
  brushes: '1512496015851-a90fb38ba796',
  palette: '1515688594390-b649af70d282',
  flatlay: '1570554886111-e80fcca6a029',
  eyeshadow: '1586495777744-4413f21062fa',
  perfume: '1571875257727-256c39da42af',
  perfume2: '1541643600914-78b084683601',
  skincareOil: '1556228720-195a672e8a03',
  skincareJar: '1556228578-8c89e6adf883',
  beautyLay: '1598440947619-2c35fc9aa908',
  cream: '1617897903246-719242758050',
  serum: '1620916566398-39f1143ab7be',
  skinRoutine: '1608248543803-ba4f8c70ae0b',
  lipGloss: '1616683693504-3ea7e9ad6fec',
  powderCompact: '1631730486572-226d1f595b68',
  foundation: '1522337360788-8b13dee7a37e',
  mascara: '1526947425960-945c6e72858f',
  cleanser: '1585386959984-a4155224a1ad',
  serumDrop: '1608248597279-f99d160bfcbc',
  perfumeGold: '1629198688000-71f23e745b6e',
  fragrance: '1612528443702-f6741f70a049',
  lipProduct: '1522337094846-8a818192de1f',
  eyeLiner: '1563804447971-6e113ab80713',
  blush: '1612817288484-6f916006741a',
};

const img = (id) => `https://images.unsplash.com/photo-${id}?w=600`;

const products = [
  // =============== LIPS (5) ===============
  {
    name: 'Velvet Matte Lipstick in Ruby Noir',
    description: 'An opulent, long-wearing matte lipstick crafted with silk powder and jojoba oil for a weightless, velvet finish. Ruby Noir is a deep, seductive crimson that sculpts the lips in pure pigment. One swipe delivers eight hours of saturated color without drying.',
    price: 38.00,
    originalPrice: 45.00,
    category: 'Lips',
    brand: 'LUMIÈRE',
    images: [img(IMG.lipstick), img(IMG.lipProduct), img(IMG.flatlay)],
    stock: 85,
    rating: 4.8,
    numReviews: 214,
    featured: true,
    shade: 'Ruby Noir',
    finish: 'Matte',
    volume: '3.5g',
    ingredients: ['Silk Powder', 'Jojoba Oil', 'Vitamin E', 'Shea Butter', 'Rose Wax'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },
  {
    name: 'Liquid Lip Lacquer in Rose Quartz',
    description: 'A high-shine liquid lacquer that glides on like a balm and dries to a mirror-glossy finish. Infused with hyaluronic acid and peptides to plump and hydrate over time. Rose Quartz is a luminous pink-nude with a subtle shimmer.',
    price: 32.00,
    originalPrice: 38.00,
    category: 'Lips',
    brand: 'Éclat Paris',
    images: [img(IMG.lipGloss), img(IMG.lipstick), img(IMG.flatlay)],
    stock: 72,
    rating: 4.6,
    numReviews: 156,
    featured: true,
    shade: 'Rose Quartz',
    finish: 'Glossy',
    volume: '6ml',
    ingredients: ['Hyaluronic Acid', 'Peptide Complex', 'Coconut Oil', 'Vitamin E'],
    tags: ['vegan', 'cruelty-free', 'new']
  },
  {
    name: 'Satin Crème Lipstick in Nude Blush',
    description: 'A buttery satin lipstick with a cushioned, creamy glide. Nude Blush is the perfect your-lips-but-better rosy beige — wearable, refined, effortlessly chic. Enriched with argan oil and hyaluronic acid for all-day comfort.',
    price: 28.00,
    originalPrice: 34.00,
    category: 'Lips',
    brand: 'Noir Couture',
    images: [img(IMG.lipstick), img(IMG.lipProduct), img(IMG.beautyLay)],
    stock: 94,
    rating: 4.5,
    numReviews: 98,
    featured: false,
    shade: 'Nude Blush',
    finish: 'Satin',
    volume: '3.5g',
    ingredients: ['Argan Oil', 'Hyaluronic Acid', 'Mango Butter', 'Vitamin E'],
    tags: ['cruelty-free', 'organic']
  },
  {
    name: 'Plumping Lip Oil in Berry Sunset',
    description: 'A non-sticky lip oil infused with maxi-lip peptides and nourishing squalane for visibly fuller lips. Berry Sunset delivers a sheer wash of sun-ripened berry with a gleaming, glass-like finish that revives dull lips instantly.',
    price: 26.00,
    originalPrice: 30.00,
    category: 'Lips',
    brand: 'LUMIÈRE',
    images: [img(IMG.lipGloss), img(IMG.lipstick), img(IMG.flatlay)],
    stock: 60,
    rating: 4.7,
    numReviews: 183,
    featured: false,
    shade: 'Berry Sunset',
    finish: 'Glossy',
    volume: '6ml',
    ingredients: ['Squalane', 'Maxi-Lip Peptide', 'Raspberry Seed Oil', 'Vitamin E'],
    tags: ['vegan', 'cruelty-free', 'new']
  },
  {
    name: 'Couture Matte Lipstick in Plum Velvet',
    description: 'A couture-grade bullet lipstick delivering full-coverage matte pigment with an airy, weightless feel. Plum Velvet is a smoky, jewel-toned plum infused with rosehip oil to prevent flaking. The finish is rich, soft, and undeniably French.',
    price: 42.00,
    originalPrice: 48.00,
    category: 'Lips',
    brand: 'Éclat Paris',
    images: [img(IMG.lipstick), img(IMG.flatlay), img(IMG.lipProduct)],
    stock: 48,
    rating: 4.9,
    numReviews: 267,
    featured: true,
    shade: 'Plum Velvet',
    finish: 'Matte',
    volume: '3.5g',
    ingredients: ['Rosehip Oil', 'Shea Butter', 'Silk Powder', 'Vitamin E', 'Candelilla Wax'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },

  // =============== EYES (5) ===============
  {
    name: 'Nuit Étoilée Eyeshadow Palette — 12 Shades',
    description: 'A celestial palette of 12 ultra-blendable shades in mattes, satins, and metallic foils. Inspired by starlit Parisian nights, the quad moves from champagne warmth to midnight smolder. Finely milled Italian pigments lock in for 10+ hours.',
    price: 78.00,
    originalPrice: 95.00,
    category: 'Eyes',
    brand: 'Éclat Paris',
    images: [img(IMG.palette), img(IMG.eyeshadow), img(IMG.flatlay)],
    stock: 32,
    rating: 4.9,
    numReviews: 412,
    featured: true,
    shade: 'Nuit Étoilée',
    finish: 'Shimmer',
    volume: '14g',
    ingredients: ['Mica', 'Silk Powder', 'Jojoba Oil', 'Vitamin E', 'Talc-Free'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },
  {
    name: 'Volume Noir Mascara',
    description: 'A legendary volumizing mascara with a patented hourglass brush that lifts, separates, and fans each lash. The inky black-noir formula is infused with biotin and panthenol to strengthen lashes over time. No flaking, no smudging — just 12 hours of wow.',
    price: 34.00,
    originalPrice: 42.00,
    category: 'Eyes',
    brand: 'LUMIÈRE',
    images: [img(IMG.mascara), img(IMG.eyeshadow), img(IMG.flatlay)],
    stock: 120,
    rating: 4.7,
    numReviews: 523,
    featured: true,
    shade: 'Noir',
    finish: 'Matte',
    volume: '10ml',
    ingredients: ['Biotin', 'Panthenol', 'Carnauba Wax', 'Beeswax', 'Vitamin E'],
    tags: ['cruelty-free', 'bestseller']
  },
  {
    name: 'Precision Gel Eyeliner in Onyx',
    description: 'An ultra-fine felt-tip liquid liner that draws whisper-thin wings or bold graphic flicks with equal precision. The quick-drying, 16-hour, waterproof gel formula in deep Onyx will not budge, flake, or fade — even through tears.',
    price: 24.00,
    originalPrice: 28.00,
    category: 'Eyes',
    brand: 'Noir Couture',
    images: [img(IMG.eyeLiner), img(IMG.mascara), img(IMG.flatlay)],
    stock: 90,
    rating: 4.6,
    numReviews: 287,
    featured: false,
    shade: 'Onyx',
    finish: 'Matte',
    volume: '4ml',
    ingredients: ['Carbon Black', 'Acrylic Copolymer', 'Panthenol', 'Vitamin E'],
    tags: ['vegan', 'cruelty-free']
  },
  {
    name: 'Shimmer Eye Quartet in Golden Hour',
    description: 'A pocket-sized quartet of four foiled metallic shades capturing the glow of a Mediterranean golden hour. Champagne, rose gold, molten bronze, and burnished copper — wet or dry — for an editorial eye in under a minute.',
    price: 48.00,
    originalPrice: 58.00,
    category: 'Eyes',
    brand: 'LUMIÈRE',
    images: [img(IMG.palette), img(IMG.eyeshadow), img(IMG.flatlay)],
    stock: 45,
    rating: 4.8,
    numReviews: 164,
    featured: true,
    shade: 'Golden Hour',
    finish: 'Shimmer',
    volume: '4.8g',
    ingredients: ['Mica', 'Silica', 'Jojoba Oil', 'Tocopherol', 'Talc-Free'],
    tags: ['vegan', 'cruelty-free', 'new']
  },
  {
    name: 'Brow Architect Pencil in Auburn Taupe',
    description: 'A micro-fine brow pencil with an ultra-thin 1.5mm tip for hair-stroke realism and a spoolie for seamless blending. The long-wear, waterproof formula in Auburn Taupe sculpts, fills, and defines brows without looking drawn-on.',
    price: 28.00,
    originalPrice: 32.00,
    category: 'Eyes',
    brand: 'Éclat Paris',
    images: [img(IMG.eyeLiner), img(IMG.flatlay), img(IMG.brushes)],
    stock: 70,
    rating: 4.5,
    numReviews: 134,
    featured: false,
    shade: 'Auburn Taupe',
    finish: 'Matte',
    volume: '0.09g',
    ingredients: ['Synthetic Wax', 'Iron Oxides', 'Panthenol', 'Vitamin E'],
    tags: ['vegan', 'cruelty-free']
  },

  // =============== FACE (5) ===============
  {
    name: 'Radiant Skin Foundation SPF 30 — Porcelain',
    description: 'A weightless, skin-perfecting foundation that looks like second skin and lasts 24 hours. Buildable medium coverage blurs pores and blemishes while hyaluronic acid and niacinamide hydrate. Broad-spectrum SPF 30 shields against UV damage.',
    price: 52.00,
    originalPrice: 62.00,
    category: 'Face',
    brand: 'LUMIÈRE',
    images: [img(IMG.foundation), img(IMG.makeupBottles), img(IMG.flatlay)],
    stock: 65,
    rating: 4.7,
    numReviews: 389,
    featured: true,
    shade: 'Porcelain',
    finish: 'Dewy',
    volume: '30ml',
    ingredients: ['Hyaluronic Acid', 'Niacinamide', 'Titanium Dioxide', 'Glycerin', 'Vitamin E'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },
  {
    name: 'Rose Gold Highlighting Palette',
    description: 'A trio of silk-milled highlighters in rose gold, champagne, and pearl that catch the light from every angle. The creamy-powder hybrid formula melts into skin for a lit-from-within glow — never glittery, always luminous.',
    price: 58.00,
    originalPrice: 70.00,
    category: 'Face',
    brand: 'Noir Couture',
    images: [img(IMG.palette), img(IMG.powderCompact), img(IMG.flatlay)],
    stock: 40,
    rating: 4.8,
    numReviews: 231,
    featured: true,
    shade: 'Rose Gold Trio',
    finish: 'Shimmer',
    volume: '12g',
    ingredients: ['Mica', 'Silica', 'Squalane', 'Vitamin E', 'Jojoba Oil'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },
  {
    name: 'Silk Finish Setting Powder — Translucent',
    description: 'A featherweight translucent setting powder milled ten times for an invisible, blur-perfect finish. Sets makeup for 16 hours without flashback, creasing, or dry-down. Infused with silk peptides for a soft-focus, filter-like effect.',
    price: 36.00,
    originalPrice: 42.00,
    category: 'Face',
    brand: 'Éclat Paris',
    images: [img(IMG.powderCompact), img(IMG.foundation), img(IMG.flatlay)],
    stock: 75,
    rating: 4.6,
    numReviews: 198,
    featured: false,
    shade: 'Translucent',
    finish: 'Matte',
    volume: '10g',
    ingredients: ['Silica', 'Silk Peptides', 'Rice Powder', 'Talc-Free'],
    tags: ['vegan', 'cruelty-free']
  },
  {
    name: 'Blush Cream in Peach Glow',
    description: 'A pillowy cream blush that melts into skin for a natural, flushed-from-within finish. Peach Glow is a warm apricot that flatters every undertone. Buildable pigment, zero-feel texture, and a dewy luminous result.',
    price: 30.00,
    originalPrice: 36.00,
    category: 'Face',
    brand: 'LUMIÈRE',
    images: [img(IMG.blush), img(IMG.powderCompact), img(IMG.flatlay)],
    stock: 80,
    rating: 4.7,
    numReviews: 176,
    featured: false,
    shade: 'Peach Glow',
    finish: 'Dewy',
    volume: '6g',
    ingredients: ['Squalane', 'Jojoba Oil', 'Mango Butter', 'Vitamin E'],
    tags: ['vegan', 'cruelty-free', 'new']
  },
  {
    name: 'Sculpting Contour Stick in Cashmere',
    description: 'A creamy contour stick that blends like a dream to carve cheekbones, slim the jaw, and define the nose. Cashmere is a cool-taupe shade that reads as natural shadow — never muddy. The soft-focus formula wears for 12 hours without settling.',
    price: 32.00,
    originalPrice: 38.00,
    category: 'Face',
    brand: 'Noir Couture',
    images: [img(IMG.foundation), img(IMG.blush), img(IMG.flatlay)],
    stock: 55,
    rating: 4.5,
    numReviews: 142,
    featured: false,
    shade: 'Cashmere',
    finish: 'Satin',
    volume: '6g',
    ingredients: ['Squalane', 'Shea Butter', 'Vitamin E', 'Iron Oxides'],
    tags: ['vegan', 'cruelty-free']
  },

  // =============== SKINCARE (5) ===============
  {
    name: 'Radiance Renewal Vitamin C Serum',
    description: 'A potent 15% L-Ascorbic Acid serum that brightens, firms, and evens tone in four weeks. Ferulic acid and vitamin E stabilize the formula for maximum antioxidant power. Fades dark spots, smooths texture, and delivers a lit-from-within glow.',
    price: 68.00,
    originalPrice: 85.00,
    category: 'Skincare',
    brand: 'LUMIÈRE',
    images: [img(IMG.serum), img(IMG.serumDrop), img(IMG.skinRoutine)],
    stock: 55,
    rating: 4.9,
    numReviews: 567,
    featured: true,
    shade: 'Clear',
    finish: 'Dewy',
    volume: '30ml',
    ingredients: ['15% L-Ascorbic Acid', 'Ferulic Acid', 'Vitamin E', 'Hyaluronic Acid', 'Squalane'],
    tags: ['vegan', 'cruelty-free', 'bestseller', 'organic']
  },
  {
    name: 'Nuit Regenerating Night Cream',
    description: 'A rich, restorative night cream with retinol, peptides, and ceramides that repairs and resurfaces while you sleep. Wake to firmer, smoother, plumper skin. Nourishes the moisture barrier with squalane and organic rosehip oil.',
    price: 78.00,
    originalPrice: 95.00,
    category: 'Skincare',
    brand: 'Éclat Paris',
    images: [img(IMG.cream), img(IMG.skincareJar), img(IMG.skinRoutine)],
    stock: 42,
    rating: 4.8,
    numReviews: 398,
    featured: true,
    shade: 'Cream',
    finish: 'Dewy',
    volume: '50ml',
    ingredients: ['Retinol 0.3%', 'Peptide Complex', 'Ceramides', 'Squalane', 'Organic Rosehip Oil'],
    tags: ['vegan', 'cruelty-free', 'organic', 'bestseller']
  },
  {
    name: 'Hydrating Rose Cleansing Oil',
    description: 'A silky cleansing oil that melts away makeup, SPF, and pollution without stripping. Organic damask rose and jojoba oils dissolve impurities while leaving skin supple and calm. Emulsifies to a milky rinse — never greasy.',
    price: 42.00,
    originalPrice: 52.00,
    category: 'Skincare',
    brand: 'LUMIÈRE',
    images: [img(IMG.skincareOil), img(IMG.cleanser), img(IMG.skinRoutine)],
    stock: 80,
    rating: 4.7,
    numReviews: 245,
    featured: false,
    shade: 'Rose Gold',
    finish: 'Dewy',
    volume: '150ml',
    ingredients: ['Organic Damask Rose Oil', 'Jojoba Oil', 'Squalane', 'Vitamin E', 'Marula Oil'],
    tags: ['vegan', 'cruelty-free', 'organic']
  },
  {
    name: 'Dewdrop Hyaluronic Hydrating Essence',
    description: 'A bouncy, watery essence with five molecular weights of hyaluronic acid that drench skin with deep, multi-layered hydration. Plant squalane and beta-glucan soothe and plump. Lightweight yet profoundly moisturizing — skin looks glassy instantly.',
    price: 48.00,
    originalPrice: 58.00,
    category: 'Skincare',
    brand: 'Éclat Paris',
    images: [img(IMG.serum), img(IMG.skincareJar), img(IMG.skinRoutine)],
    stock: 68,
    rating: 4.8,
    numReviews: 312,
    featured: false,
    shade: 'Clear',
    finish: 'Dewy',
    volume: '50ml',
    ingredients: ['5x Hyaluronic Acid Complex', 'Squalane', 'Beta-Glucan', 'Panthenol', 'Niacinamide'],
    tags: ['vegan', 'cruelty-free', 'new']
  },
  {
    name: 'Golden Retinol Eye Recovery Cream',
    description: 'A targeted eye treatment with encapsulated retinol, caffeine, and peptides that smooths fine lines, de-puffs, and brightens dark circles. The cushiony-rich cream absorbs on contact without tugging or pilling under concealer.',
    price: 62.00,
    originalPrice: 74.00,
    category: 'Skincare',
    brand: 'Noir Couture',
    images: [img(IMG.skincareJar), img(IMG.cream), img(IMG.skinRoutine)],
    stock: 48,
    rating: 4.7,
    numReviews: 189,
    featured: false,
    shade: 'Cream',
    finish: 'Dewy',
    volume: '15ml',
    ingredients: ['Encapsulated Retinol', 'Caffeine', 'Peptides', 'Hyaluronic Acid', 'Vitamin E'],
    tags: ['cruelty-free', 'organic']
  },

  // =============== FRAGRANCE (5) ===============
  {
    name: 'Nuit de Rose Eau de Parfum',
    description: 'An intoxicating, woody-floral parfum that opens with Bulgarian rose and pink pepper, melts into an amber heart, and settles on a base of sandalwood and vanilla bourbon. Composed in Grasse. Sillage for hours. Unforgettable.',
    price: 95.00,
    originalPrice: 120.00,
    category: 'Fragrance',
    brand: 'Éclat Paris',
    images: [img(IMG.perfume), img(IMG.perfume2), img(IMG.flatlay)],
    stock: 30,
    rating: 4.9,
    numReviews: 478,
    featured: true,
    shade: 'Amber Gold',
    finish: 'Glossy',
    volume: '50ml',
    ingredients: ['Bulgarian Rose Absolute', 'Pink Pepper', 'Amber', 'Sandalwood', 'Vanilla Bourbon'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },
  {
    name: 'Jardin Blanc Eau de Toilette',
    description: 'A luminous white-floral eau de toilette: fresh bergamot and neroli on top, a radiant heart of tuberose and jasmine sambac, cradled in musk and cedarwood. Evokes a sun-warmed Provençal garden at noon. Light, refined, unmistakably elegant.',
    price: 72.00,
    originalPrice: 88.00,
    category: 'Fragrance',
    brand: 'LUMIÈRE',
    images: [img(IMG.perfume2), img(IMG.fragrance), img(IMG.flatlay)],
    stock: 45,
    rating: 4.7,
    numReviews: 289,
    featured: true,
    shade: 'White Opal',
    finish: 'Glossy',
    volume: '75ml',
    ingredients: ['Bergamot', 'Neroli', 'Tuberose', 'Jasmine Sambac', 'White Musk', 'Cedarwood'],
    tags: ['vegan', 'cruelty-free', 'new']
  },
  {
    name: 'Oud Velours Extrait de Parfum',
    description: 'An opulent, oriental extrait built on rare Cambodian oud, smoky leather, saffron, and oriental rose. Lavish, hypnotic, with 24-hour tenacity. A signature scent for the modern connoisseur — unisex, unforgettable, utterly couture.',
    price: 95.00,
    originalPrice: 125.00,
    category: 'Fragrance',
    brand: 'Noir Couture',
    images: [img(IMG.perfumeGold), img(IMG.perfume), img(IMG.flatlay)],
    stock: 22,
    rating: 4.9,
    numReviews: 356,
    featured: true,
    shade: 'Obsidian',
    finish: 'Glossy',
    volume: '50ml',
    ingredients: ['Cambodian Oud', 'Leather Accord', 'Saffron', 'Bulgarian Rose', 'Patchouli'],
    tags: ['vegan', 'cruelty-free', 'bestseller']
  },
  {
    name: 'Citron Soleil Body Mist',
    description: 'A refreshing, hydrating body mist layered with Sicilian lemon, bitter orange, fig leaf, and a whisper of green tea. Formulated with aloe and hyaluronic acid to soften skin. Sheer, bright, and endlessly spritz-able.',
    price: 28.00,
    originalPrice: 34.00,
    category: 'Fragrance',
    brand: 'LUMIÈRE',
    images: [img(IMG.fragrance), img(IMG.perfume2), img(IMG.flatlay)],
    stock: 95,
    rating: 4.5,
    numReviews: 167,
    featured: false,
    shade: 'Sunlit Yellow',
    finish: 'Glossy',
    volume: '100ml',
    ingredients: ['Sicilian Lemon', 'Bitter Orange', 'Fig Leaf', 'Green Tea', 'Aloe Vera', 'Hyaluronic Acid'],
    tags: ['vegan', 'cruelty-free']
  },
  {
    name: 'Vanille Ambre Eau de Parfum',
    description: 'A warm, gourmand parfum of Madagascar vanilla, golden amber, tonka bean, and a drizzle of caramelized praline. Comforting, sensual, and addictive. Wears close to the skin like a cashmere wrap. A winter signature with year-round appeal.',
    price: 85.00,
    originalPrice: 105.00,
    category: 'Fragrance',
    brand: 'Éclat Paris',
    images: [img(IMG.perfumeGold), img(IMG.perfume), img(IMG.flatlay)],
    stock: 38,
    rating: 4.8,
    numReviews: 234,
    featured: false,
    shade: 'Golden Amber',
    finish: 'Glossy',
    volume: '50ml',
    ingredients: ['Madagascar Vanilla', 'Amber', 'Tonka Bean', 'Praline Accord', 'Sandalwood'],
    tags: ['vegan', 'cruelty-free', 'organic']
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Existing data cleared.');

    // Hash passwords manually to bypass pre-save hook when inserting via collection
    const adminSalt = await bcrypt.genSalt(10);
    const adminHash = await bcrypt.hash('admin123', adminSalt);

    const userSalt = await bcrypt.genSalt(10);
    const userHash = await bcrypt.hash('sophie123', userSalt);

    await User.collection.insertMany([
      {
        name: 'Admin',
        email: 'admin@lumiere.com',
        password: adminHash,
        role: 'admin',
        avatar: '',
        address: {},
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Sophie Laurent',
        email: 'sophie@lumiere.com',
        password: userHash,
        role: 'user',
        avatar: '',
        address: {
          street: '12 Rue de Rivoli',
          city: 'Paris',
          state: 'Île-de-France',
          zip: '75004',
          country: 'France'
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);

    console.log('Users seeded: admin@lumiere.com (admin123), sophie@lumiere.com (sophie123)');

    // Insert products
    await Product.insertMany(products);
    console.log(`${products.length} products seeded across 5 categories.`);

    const categories = [...new Set(products.map(p => p.category))];
    console.log('Categories:', categories.join(', '));

    const featuredCount = products.filter(p => p.featured).length;
    console.log(`Featured products: ${featuredCount}`);

    console.log('\nLUMIÈRE seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedDB();
