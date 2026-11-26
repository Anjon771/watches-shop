import express from 'express';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  categories,
  watches,
  getCategoryById,
  getWatchById,
  filterAndSortWatches,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  buildCartSummary,
  validateCheckoutForm,
  createOrderSummary,
} from './lib/store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const subscribers = new Set();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'watches-shop-dev-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { sameSite: 'lax' },
  })
);

for (const dir of ['assets', 'css', 'img', 'js']) {
  app.use(`/${dir}`, express.static(path.join(__dirname, dir)));
  app.use(`/watches-shop/${dir}`, express.static(path.join(__dirname, dir)));
}
app.use('/src/assets/images', express.static(path.join(__dirname, 'src/assets/images')));

app.use((req, res, next) => {
  const summary = buildCartSummary(req.session.cart);
  res.locals.cartCount = summary.itemCount;
  res.locals.subscribed = Boolean(req.session.subscribed);
  req.session.subscribed = false;
  next();
});

function enrichCategories() {
  return categories.map((category) => ({
    ...category,
    count: watches.filter((w) => w.category_id === category.id).length,
  }));
}

function enrichWatches(list) {
  return list.map((watch) => {
    const category = getCategoryById(watch.category_id);
    return {
      ...watch,
      categoryName: category ? category.name : 'Collection',
    };
  });
}

// Home
app.get(['/', '/index.php', '/watches-shop/index.php'], (req, res) => {
  const featuredWatches = enrichWatches(watches.filter((w) => w.featured));
  res.render('index', {
    currentPage: 'home',
    categories: enrichCategories(),
    featuredWatches,
  });
});

// Categories
app.get(['/categories', '/working/shop/categories.php', '/watches-shop/working/shop/categories.php'], (req, res) => {
  res.render('categories', {
    currentPage: 'categories',
    categories: enrichCategories(),
  });
});

// Shop
app.get(['/shop', '/shop.php', '/working/shop/shop.php', '/watches-shop/working/shop/shop.php'], (req, res) => {
  const categoryId = req.query.id ? Number(req.query.id) : null;
  const selectedCategory = categoryId ? getCategoryById(categoryId) : null;
  const query = typeof req.query.q === 'string' ? req.query.q : '';
  const sort = typeof req.query.sort === 'string' ? req.query.sort : 'featured';
  const addedId = req.query.added ? Number(req.query.added) : null;
  const addedWatch = addedId ? getWatchById(addedId) : null;

  const products = enrichWatches(
    filterAndSortWatches({
      categoryId: selectedCategory ? selectedCategory.id : null,
      query,
      sort,
    })
  );

  res.render('shop', {
    currentPage: 'shop',
    categories: enrichCategories(),
    selectedCategory,
    products,
    query,
    sort,
    addedWatch,
    currentUrl: req.originalUrl,
  });
});

// Product detail
app.get(['/product', '/product.php', '/working/shop/product.php', '/watches-shop/working/shop/product.php'], (req, res) => {
  const product = getWatchById(req.query.id);
  if (!product) {
    return res.redirect('/shop');
  }
  const category = getCategoryById(product.category_id);

  res.render('product', {
    currentPage: 'shop',
    product,
    category,
  });
});

// Add to bag from PDP
app.post(['/product', '/product.php', '/working/shop/product.php', '/watches-shop/working/shop/product.php'], (req, res) => {
  const product = getWatchById(req.query.id);
  if (!product) {
    return res.redirect('/shop');
  }
  req.session.cart = addToCart(req.session.cart, product.id, req.body.quantity);
  res.redirect('/cart');
});

// Quick add to bag from Shop
app.post('/cart/add', (req, res) => {
  const product = getWatchById(req.body.id);
  if (!product) {
    return res.redirect('/shop');
  }
  req.session.cart = addToCart(req.session.cart, product.id, req.body.quantity || 1);

  const returnTo = typeof req.body.returnTo === 'string' && req.body.returnTo.startsWith('/shop')
    ? req.body.returnTo
    : '/shop';
  const url = new URL(returnTo, 'http://localhost');
  url.searchParams.set('added', String(product.id));
  res.redirect(url.pathname + url.search);
});

// Submit product review
app.post('/product/review', (req, res) => {
  const product = getWatchById(req.query.id);
  if (!product) {
    return res.redirect('/shop');
  }

  const author = typeof req.body.author === 'string' ? req.body.author.trim() : '';
  const comment = typeof req.body.comment === 'string' ? req.body.comment.trim() : '';
  const rating = Math.max(1, Math.min(5, Math.floor(Number(req.body.rating) || 5)));

  if (author.length >= 2 && comment.length >= 4) {
    product.reviews.unshift({
      author,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      rating,
      comment,
    });
  }

  res.redirect(`/product?id=${product.id}#reviews`);
});

// Cart
app.get(['/cart', '/working/shop/cart.php', '/watches-shop/working/shop/cart.php'], (req, res) => {
  const summary = buildCartSummary(req.session.cart);
  res.render('cart', {
    currentPage: 'cart',
    summary,
  });
});

// Update cart quantity
app.post('/cart/update', (req, res) => {
  req.session.cart = updateCartQuantity(req.session.cart, req.body.id, req.body.quantity);
  res.redirect('/cart');
});

// Remove item from cart
app.get(['/delete_cart', '/working/shop/delete_cart.php', '/watches-shop/working/shop/delete_cart.php'], (req, res) => {
  req.session.cart = removeFromCart(req.session.cart, req.query.id);
  res.redirect('/cart');
});

// Checkout form
app.get(['/checkout', '/working/shop/checkout.php', '/watches-shop/working/shop/checkout.php'], (req, res) => {
  const summary = buildCartSummary(req.session.cart);
  res.render('checkout', {
    currentPage: 'cart',
    summary,
    order: null,
    errors: {},
    formData: {},
  });
});

// Checkout submit
app.post('/checkout', (req, res) => {
  const summary = buildCartSummary(req.session.cart);
  if (summary.items.length === 0) {
    return res.redirect('/cart');
  }

  const validation = validateCheckoutForm(req.body);
  if (!validation.valid) {
    return res.render('checkout', {
      currentPage: 'cart',
      summary,
      order: null,
      errors: validation.errors,
      formData: validation.values,
    });
  }

  const order = createOrderSummary({
    summary,
    customer: validation.values,
  });

  req.session.cart = [];
  res.locals.cartCount = 0;

  res.render('checkout', {
    currentPage: 'cart',
    summary: buildCartSummary([]),
    order,
    errors: {},
    formData: {},
  });
});

// Newsletter subscription
app.post('/subscribe', (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  if (email) {
    subscribers.add(email);
    req.session.subscribed = true;
  }
  const backUrl = req.get('Referer') || '/';
  res.redirect(backUrl);
});

app.listen(PORT, HOST, () => {
  console.log(`Watches Shop server running at http://${HOST}:${PORT}`);
});
