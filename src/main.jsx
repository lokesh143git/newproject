import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Truck,
  User,
  X,
  Zap
} from 'lucide-react';
import './styles.css';

const products = [
  {
    id: 1,
    brand: 'Roadster',
    name: 'Washed denim overshirt',
    category: 'Men',
    type: 'Shirts',
    price: 1299,
    mrp: 2599,
    rating: 4.4,
    reviews: 2680,
    tag: 'Bestseller',
    palette: '#54748b',
    image: '/assets/denim-overshirt.svg'
  },
  {
    id: 2,
    brand: 'Sangria',
    name: 'Printed straight kurta set',
    category: 'Women',
    type: 'Ethnic',
    price: 1599,
    mrp: 3999,
    rating: 4.6,
    reviews: 5900,
    tag: 'Festive',
    palette: '#bf5d59',
    image: '/assets/kurta-set.svg'
  },
  {
    id: 3,
    brand: 'HRX',
    name: 'Training dry-fit tee',
    category: 'Men',
    type: 'Sportswear',
    price: 699,
    mrp: 1399,
    rating: 4.2,
    reviews: 1940,
    tag: 'Fast Move',
    palette: '#5d7060',
    image: '/assets/training-tee.svg'
  },
  {
    id: 4,
    brand: 'DressBerry',
    name: 'Textured mini sling bag',
    category: 'Accessories',
    type: 'Bags',
    price: 899,
    mrp: 1799,
    rating: 4.5,
    reviews: 3210,
    tag: 'New',
    palette: '#916f4a',
    image: '/assets/sling-bag.svg'
  },
  {
    id: 5,
    brand: 'Mast & Harbour',
    name: 'Relaxed linen co-ord',
    category: 'Women',
    type: 'Co-ords',
    price: 2199,
    mrp: 4499,
    rating: 4.3,
    reviews: 1120,
    tag: 'Premium',
    palette: '#777d71',
    image: '/assets/linen-coord.svg'
  },
  {
    id: 6,
    brand: 'Puma',
    name: 'Court street sneakers',
    category: 'Footwear',
    type: 'Sneakers',
    price: 2899,
    mrp: 5999,
    rating: 4.7,
    reviews: 8540,
    tag: 'Deal',
    palette: '#44545e',
    image: '/assets/sneakers.svg'
  },
  {
    id: 7,
    brand: 'Anouk',
    name: 'Hand-block saree',
    category: 'Women',
    type: 'Sarees',
    price: 1999,
    mrp: 4999,
    rating: 4.8,
    reviews: 2750,
    tag: 'Craft',
    palette: '#9a6268',
    image: '/assets/saree.svg'
  },
  {
    id: 8,
    brand: 'Jack & Jones',
    name: 'Tapered cargo trousers',
    category: 'Men',
    type: 'Trousers',
    price: 1799,
    mrp: 3599,
    rating: 4.1,
    reviews: 980,
    tag: 'Utility',
    palette: '#5a6658',
    image: '/assets/cargo-trousers.svg'
  }
];

const categories = ['All', 'Women', 'Men', 'Footwear', 'Accessories'];
const sorters = {
  Popular: (items) => [...items].sort((a, b) => b.reviews - a.reviews),
  Discount: (items) => [...items].sort((a, b) => discount(b) - discount(a)),
  Price: (items) => [...items].sort((a, b) => a.price - b.price),
  Rating: (items) => [...items].sort((a, b) => b.rating - a.rating)
};

function discount(product) {
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('Popular');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [quickView, setQuickView] = useState(products[1]);
  const [mobileFilters, setMobileFilters] = useState(false);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const haystack = `${product.brand} ${product.name} ${product.category} ${product.type}`.toLowerCase();
      const categoryMatch = category === 'All' || product.category === category;
      return categoryMatch && haystack.includes(query.toLowerCase());
    });
    return sorters[sort](filtered);
  }, [category, query, sort]);

  const subtotal = cart.reduce((sum, product) => sum + product.price, 0);
  const savings = cart.reduce((sum, product) => sum + product.mrp - product.price, 0);

  const addToCart = (product) => {
    setCart((current) => [...current, product]);
  };

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  return (
    <main>
      <header className="topbar">
        <button className="icon-button mobile-only" aria-label="Menu">
          <Menu size={20} />
        </button>
        <a className="brand" href="#top" aria-label="ModeMint home">
          <span>MM</span>
          ModeMint
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#women">Women</a>
          <a href="#men">Men</a>
          <a href="#footwear">Footwear</a>
          <a href="#accessories">Accessories</a>
        </nav>
        <label className="search">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for brands and styles"
          />
        </label>
        <div className="top-actions">
          <button className="icon-button" aria-label="Profile">
            <User size={19} />
          </button>
          <button className="icon-button badge" aria-label="Wishlist" data-count={wishlist.length}>
            <Heart size={19} />
          </button>
          <button className="icon-button badge" aria-label="Bag" data-count={cart.length}>
            <ShoppingBag size={19} />
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-media">
          <img
            src="/assets/hero-fashion.svg"
            alt="Fashion storefront editorial scene"
            loading="eager"
          />
        </div>
        <div className="hero-content">
          <div className="offer-pill">
            <Sparkles size={16} />
            Fresh drop live
          </div>
          <h1>ModeMint</h1>
          <p>Curated fashion deals with instant filters, quick previews, and a cleaner checkout flow.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#products">
              Shop the edit
            </a>
            <a className="secondary-button" href="#checkout">
              View bag
            </a>
          </div>
        </div>
      </section>

      <section className="service-band" aria-label="Service highlights">
        <div>
          <Zap size={19} />
          <span>Fast local catalog</span>
        </div>
        <div>
          <Truck size={19} />
          <span>2 day delivery in metros</span>
        </div>
        <div>
          <Star size={19} />
          <span>Handpicked trending styles</span>
        </div>
      </section>

      <section className="shop-layout" id="products">
        <aside className={`filters ${mobileFilters ? 'is-open' : ''}`}>
          <div className="filter-title">
            <h2>Filters</h2>
            <button className="icon-button mobile-only" onClick={() => setMobileFilters(false)} aria-label="Close filters">
              <X size={18} />
            </button>
          </div>
          <div className="filter-group">
            <span>Category</span>
            <div className="chips">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? 'chip active' : 'chip'}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span>Sort</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              {Object.keys(sorters).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="price-note">
            <strong>Smart UI change</strong>
            Compact controls, visible savings, and a sticky bag panel make shopping faster than the usual marketplace layout.
          </div>
        </aside>

        <section className="catalog">
          <div className="catalog-head">
            <div>
              <p>Showing {visibleProducts.length} styles</p>
              <h2>Today&apos;s fashion picks</h2>
            </div>
            <button className="filter-toggle" onClick={() => setMobileFilters(true)}>
              <SlidersHorizontal size={18} />
              Filters
            </button>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <button
                  className={wishlist.includes(product.id) ? 'wish active' : 'wish'}
                  aria-label="Toggle wishlist"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart size={18} />
                </button>
                <button className="product-image" onClick={() => setQuickView(product)}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span style={{ backgroundColor: product.palette }}>{product.tag}</span>
                </button>
                <div className="product-copy">
                  <div className="rating">
                    <Star size={14} fill="currentColor" />
                    {product.rating} <span>({product.reviews.toLocaleString()})</span>
                  </div>
                  <h3>{product.brand}</h3>
                  <p>{product.name}</p>
                  <div className="price-row">
                    <strong>Rs. {product.price.toLocaleString()}</strong>
                    <s>Rs. {product.mrp.toLocaleString()}</s>
                    <span>{discount(product)}% off</span>
                  </div>
                  <button className="add-button" onClick={() => addToCart(product)}>
                    <ShoppingBag size={16} />
                    Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="bag-panel" id="checkout">
          <h2>Bag</h2>
          {cart.length === 0 ? (
            <p className="empty">Add styles to build your checkout summary.</p>
          ) : (
            <div className="bag-list">
              {cart.slice(-4).map((product, index) => (
                <div className="bag-item" key={`${product.id}-${index}`}>
                  <img src={product.image} alt="" loading="lazy" />
                  <div>
                    <strong>{product.brand}</strong>
                    <span>Rs. {product.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="summary-line">
            <span>Subtotal</span>
            <strong>Rs. {subtotal.toLocaleString()}</strong>
          </div>
          <div className="summary-line savings">
            <span>Savings</span>
            <strong>Rs. {savings.toLocaleString()}</strong>
          </div>
          <button className="checkout-button" disabled={!cart.length}>
            Checkout
          </button>
        </aside>
      </section>

      {quickView && (
        <section className="quick-view" aria-label="Selected product preview">
          <img src={quickView.image} alt={quickView.name} loading="lazy" />
          <div>
            <span>{quickView.category} / {quickView.type}</span>
            <h2>{quickView.brand}</h2>
            <p>{quickView.name}</p>
            <div className="price-row">
              <strong>Rs. {quickView.price.toLocaleString()}</strong>
              <s>Rs. {quickView.mrp.toLocaleString()}</s>
              <span>{discount(quickView)}% off</span>
            </div>
            <button className="primary-button" onClick={() => addToCart(quickView)}>
              Add selected style
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
