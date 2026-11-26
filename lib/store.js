export const SHIPPING_FEE = 6.9;

export const categories = [
  {
    id: 1,
    name: 'Sport Watches',
    tagline: 'Engineered for altitude, depth, and high-precision timing.',
    description:
      'Screw-down crowns, luminous indices, and 300m-rated titanium or brushed steel cases built for demanding conditions.',
  },
  {
    id: 2,
    name: 'Classic Watches',
    tagline: 'Guilloche dials, Roman numerals, and slim dress proportions.',
    description:
      'Timeless mechanical calibers housed in polished steel cases paired with hand-stitched full-grain leather straps.',
  },
  {
    id: 3,
    name: 'Smart Watches',
    tagline: 'Minimalist modern silhouettes with contemporary precision.',
    description:
      'Clean architectural dial geometry and modern wrist ergonomics designed for seamless daily wear.',
  },
];

export const watches = [
  {
    id: 1,
    reference: 'WS-101',
    name: 'Ball World Timer',
    price: 1250,
    category_id: 1,
    featured: true,
    movement: 'Automatic Caliber RR1501',
    caseDiameter: '42 mm Brushed Titanium',
    waterResistance: '300 m / 1000 ft',
    strap: 'Integrated Titanium Bracelet',
    description:
      'Dual-crown world timer engineered with micro-gas luminous tubes and a rotating 24-city bezel for effortless multi-zone tracking.',
    inStock: true,
    reviews: [
      {
        author: 'Marcus Vance',
        date: 'October 2026',
        rating: 5,
        comment: 'Exceptional legibility in low light and surprisingly light on the wrist for a 42mm titanium case.',
      },
      {
        author: 'Elena Rostova',
        date: 'September 2026',
        rating: 4,
        comment: 'The internal city ring rotates smoothly with crisp clicks. Keeps time within two seconds a day.',
      },
    ],
  },
  {
    id: 2,
    reference: 'WS-204',
    name: 'Frederique Constant Geneve',
    price: 1850,
    category_id: 2,
    featured: true,
    movement: 'FC-303 Automatic Caliber',
    caseDiameter: '40 mm Polished Steel',
    waterResistance: '50 m / 165 ft',
    strap: 'Black Alligator-Pattern Calfskin',
    description:
      'Silvered guilloche dial framed by classic Roman numerals and an inset radial pointer-date subdial under convex sapphire crystal.',
    inStock: true,
    reviews: [
      {
        author: 'Julian Mercer',
        date: 'October 2026',
        rating: 5,
        comment: 'The guilloche texture catches daylight beautifully. Effortlessly slips beneath a tailored cuff.',
      },
    ],
  },
  {
    id: 3,
    reference: 'WS-308',
    name: 'H. Moser Swiss Alp',
    price: 950,
    category_id: 3,
    featured: true,
    movement: 'Manual-Wind Caliber HMC 324',
    caseDiameter: '38.2 x 44 mm Steel',
    waterResistance: '30 m / 100 ft',
    strap: 'Kudu Leather with Green Lining',
    description:
      'Rounded rectangular profile uniting a sunray fume dial, small seconds subdial, and hand-finished mechanical architecture.',
    inStock: true,
    reviews: [
      {
        author: 'Soren Lindqvist',
        date: 'August 2026',
        rating: 5,
        comment: 'A brilliant modern silhouette. The fume dial transition from charcoal to silver is captivating.',
      },
    ],
  },
  {
    id: 4,
    reference: 'WS-112',
    name: 'Steel Chronograph',
    price: 420,
    category_id: 1,
    featured: false,
    movement: 'Precision Mecha-Quartz',
    caseDiameter: '43 mm 316L Stainless Steel',
    waterResistance: '100 m / 330 ft',
    strap: 'Solid Link Steel Bracelet',
    description:
      'Tri-compax dark slate chronograph featuring gold-toned baton hands, tachymeter scale, and crisp mechanical-feel pushers.',
    inStock: true,
    reviews: [
      {
        author: 'Devon Carter',
        date: 'September 2026',
        rating: 4,
        comment: 'Solid bracelet weight and clean chronograph reset action. Great everyday sport piece.',
      },
    ],
  },
  {
    id: 5,
    reference: 'WS-119',
    name: 'Rolex Deepsea',
    price: 3400,
    category_id: 1,
    featured: false,
    movement: 'Perpetual Caliber 3235',
    caseDiameter: '44 mm Oystersteel',
    waterResistance: '3900 m / 12800 ft',
    strap: 'Oyster Bracelet with Glidelock',
    description:
      'Deep-ocean saturation diver with D-blue gradient dial, unidirectional ceramic bezel, and helium escape valve.',
    inStock: true,
    reviews: [
      {
        author: 'Henrik Solberg',
        date: 'October 2026',
        rating: 5,
        comment: 'Built like an underwater vault. The Glidelock clasp makes fine sizing adjustments effortless.',
      },
    ],
  },
  {
    id: 6,
    reference: 'WS-215',
    name: 'Timex Chronograph',
    price: 220,
    category_id: 2,
    featured: false,
    movement: 'Indiglo Quartz Chronograph',
    caseDiameter: '41 mm Brushed Steel',
    waterResistance: '100 m / 330 ft',
    strap: 'Cognac Croc-Embossed Leather',
    description:
      'Warm cream field chronograph combining an engraved rotating timing bezel, 1/20th-second subdial, and stitched leather strap.',
    inStock: true,
    reviews: [
      {
        author: 'Claire Bennett',
        date: 'July 2026',
        rating: 4,
        comment: 'The cream dial pairs wonderfully with the brown leather strap. Easy to read at a glance.',
      },
    ],
  },
  {
    id: 7,
    reference: 'WS-314',
    name: 'Rider Minimalist',
    price: 180,
    category_id: 3,
    featured: false,
    movement: 'Slim Automatic 9015',
    caseDiameter: '39 mm Polished Steel',
    waterResistance: '50 m / 165 ft',
    strap: 'Saddle Brown Horween Leather',
    description:
      'Bauhaus-inspired matte white dial accented by heat-blued hands, crisp Arabic markers, and a discreet date window at three.',
    inStock: true,
    reviews: [
      {
        author: 'Nadia Patel',
        date: 'October 2026',
        rating: 5,
        comment: 'Clean, quiet elegance. The blued hands stand out sharply against the white dial.',
      },
    ],
  },
];

export function getCategoryById(id) {
  const numId = Number(id);
  return categories.find((c) => c.id === numId) || null;
}

export function getWatchById(id) {
  const numId = Number(id);
  return watches.find((w) => w.id === numId) || null;
}

export function filterAndSortWatches({ categoryId = null, query = '', sort = 'featured' } = {}) {
  const parsedCategory = categoryId ? Number(categoryId) : null;
  const normalizedQuery = typeof query === 'string' ? query.trim().toLowerCase() : '';

  let result = watches.filter((watch) => {
    if (parsedCategory && watch.category_id !== parsedCategory) {
      return false;
    }
    if (normalizedQuery) {
      const category = getCategoryById(watch.category_id);
      const haystack = `${watch.name} ${watch.reference} ${watch.movement} ${category ? category.name : ''}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  if (sort === 'price-asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  } else if (sort === 'name-asc') {
    result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
  }

  return result;
}

export function addToCart(cart, productId, quantity = 1) {
  const id = Number(productId);
  const watch = getWatchById(id);
  if (!watch) return Array.isArray(cart) ? [...cart] : [];

  const qty = Math.max(1, Math.min(20, Math.floor(Number(quantity) || 1)));
  const current = Array.isArray(cart) ? cart.map((item) => ({ ...item })) : [];
  const existing = current.find((item) => item.id === id);

  if (existing) {
    existing.quantity = Math.min(20, existing.quantity + qty);
  } else {
    current.push({ id, quantity: qty });
  }

  return current;
}

export function updateCartQuantity(cart, productId, quantity) {
  const id = Number(productId);
  const qty = Math.floor(Number(quantity) || 0);
  const current = Array.isArray(cart) ? cart.map((item) => ({ ...item })) : [];

  if (qty <= 0) {
    return current.filter((item) => item.id !== id);
  }

  return current.map((item) =>
    item.id === id ? { ...item, quantity: Math.min(20, qty) } : item
  );
}

export function removeFromCart(cart, productId) {
  const id = Number(productId);
  if (!Array.isArray(cart)) return [];
  return cart.filter((item) => item.id !== id);
}

export function buildCartSummary(cart) {
  const current = Array.isArray(cart) ? cart : [];
  const items = current
    .map((entry) => {
      const watch = getWatchById(entry.id);
      if (!watch) return null;
      const quantity = Math.max(1, Math.min(20, Math.floor(Number(entry.quantity) || 1)));
      const category = getCategoryById(watch.category_id);
      return {
        ...watch,
        categoryName: category ? category.name : 'Timepiece',
        quantity,
        lineTotal: Number((watch.price * quantity).toFixed(2)),
      };
    })
    .filter(Boolean);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subTotal = Number(items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2));
  const shipping = items.length > 0 ? SHIPPING_FEE : 0;
  const total = Number((subTotal + shipping).toFixed(2));

  return {
    items,
    itemCount,
    subTotal,
    shipping,
    total,
  };
}

export function validateCheckoutForm(input = {}) {
  const fullName = typeof input.fullName === 'string' ? input.fullName.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim() : '';
  const phone = typeof input.phone === 'string' ? input.phone.trim() : '';
  const address = typeof input.address === 'string' ? input.address.trim() : '';
  const city = typeof input.city === 'string' ? input.city.trim() : '';
  const postalCode = typeof input.postalCode === 'string' ? input.postalCode.trim() : '';

  const errors = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phone.length < 6) {
    errors.phone = 'Please enter a contact phone number.';
  }
  if (address.length < 4) {
    errors.address = 'Please enter your street delivery address.';
  }
  if (city.length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (postalCode.length < 3) {
    errors.postalCode = 'Please enter your postal code.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: { fullName, email, phone, address, city, postalCode },
  };
}

export function createOrderSummary({ summary, customer }) {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return {
    orderNumber: `WS-${suffix}`,
    date: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    items: summary.items,
    subTotal: summary.subTotal,
    shipping: summary.shipping,
    total: summary.total,
    customer,
  };
}
