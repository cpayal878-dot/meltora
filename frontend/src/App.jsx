
import { useState, useEffect } from 'react';
import './App.css';

// MELTORA PRODUCT PHOTOGRAPHS

const images = [
  'https://images.pexels.com/photos/8627518/pexels-photo-8627518.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1000&q=85',
  'https://images.pexels.com/photos/15833455/pexels-photo-15833455.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/11178478/pexels-photo-11178478.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/9285191/pexels-photo-9285191.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/19121798/pexels-photo-19121798.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/19863265/pexels-photo-19863265.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/20856311/pexels-photo-20856311.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/6167345/pexels-photo-6167345.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/20875020/pexels-photo-20875020.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/15550433/pexels-photo-15550433.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/38773549/pexels-photo-38773549.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/995724/pexels-photo-995724.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/21348176/pexels-photo-21348176.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/14275689/pexels-photo-14275689.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/7407278/pexels-photo-7407278.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/14275559/pexels-photo-14275559.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/32397286/pexels-photo-32397286.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://boematelier.ro/cdn/shop/files/image-of-a-various-gourmet-chocolate-products-made-in-a-artisanal-patisserie-chocolaterie_b6e69752-0353-44db-b14b-075371f3bf4b.png?v=1762420091',
  'https://papabubble.co.jp/cdn/shop/articles/IMG_8182_1.jpg?v=1767945446',
  'https://tofuu.getjusto.com/orioneat-local/resized2/wAENsqd9PQ5aTpQJ5-2400-x.webp',
  'https://xocolatlchocolate.com/cdn/shop/collections/Winter_Holiday_Banner_A_web_304fdda9-413e-453e-a9bb-535547ca6254.jpg?v=1758656705&width=1445',
  'https://udora.ae/data/flowers/524x524/88/1773462675_69262088.jpg',
  'https://lepure.in/cdn/shop/files/BirthdayHamper.png?v=1750824452&width=2600',
  'https://canonica.com/cdn/shop/files/Coffret_compe.png?crop=center&height=840&v=1764586490&width=840',
  'https://i.etsystatic.com/47437658/r/il/b7e9ae/5572604028/il_600x600.5572604028_dfss.jpg',
  'https://stcroixchocolateco.com/cdn/shop/files/signature-16-piece-03.jpg?v=1730988938&width=2400',
  'https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/AR0MnJvVwvCNlJl2/1-mk3q0vxeJptgrqWm.jpg',
  'https://static.wixstatic.com/media/5e394a_923a0a69e9ca4ef8a9ff94ef9a0f080f~mv2.webp',
  'https://deluxyflowers.com/cdn/shop/files/Rose_Rosa_e_Praline_d_Autore.jpg?v=1760034896',
  'https://www.gebzecicek.com.tr/uploads/slider/69efc8147efa6_1777322004.webp',
  'https://bloomsandbeyond.shop/assets/home-studio-hamper.png',
  'https://media.bleems.com/flowers/410741080824155948819655_item.jpg',
  'https://floriva.ae/cdn/shop/files/Chocolates_-_Section_-_01.png?v=1752670429',
  'https://aliartsweet.com/cdn/shop/articles/5-3.jpg?v=1722842945&width=1100'
];

// PRODUCT CATEGORIES

const productGroups = [
  {
    category: 'Dark Chocolate',
    items: [
      ['Midnight Truffle', 499, 0],
      ['70% Cocoa Classic', 399, 3],
      ['Espresso Noir', 549, 4],
      ['Sea Salt Dark', 449, 9],
      ['Velvet Cacao', 599, 28]
    ]
  },
  {
    category: 'Milk Chocolate',
    items: [
      ['Golden Indulgence', 599, 1],
      ['Hazelnut Cream', 429, 5],
      ['Caramel Melt', 479, 7],
      ['Silky Milk Bar', 349, 2],
      ['Vanilla Praline', 499, 8]
    ]
  },
  {
    category: 'Truffles',
    items: [
      ['Cocoa Dust Truffles', 399, 10],
      ['Rose Velvet Truffle', 499, 17],
      ['Espresso Truffle', 449, 19],
      ['Salted Caramel Truffle', 529, 25],
      ['Hazelnut Truffle', 479, 27]
    ]
  },
  {
    category: 'Gourmet Lollipops',
    items: [
      ['Cocoa Pop Lollipops', 329, 11],
      ['Rose Gold Pops', 399, 12],
      ['Swirl Delight', 299, 13],
      ['Caramel Cloud Pops', 349, 14],
      ['Berry Choco Pops', 379, 20]
    ]
  },
  {
    category: 'Artisan Candy',
    items: [
      ['Crystal Rock Candy', 349, 29],
      ['Midnight Candy Jar', 429, 20],
      ['Golden Toffee Drops', 299, 13],
      ['Rose Petal Candy', 379, 14],
      ['Citrus Jewel Candy', 329, 11]
    ]
  },
  {
    category: 'Gift Hampers',
    items: [
      ['The Signature Hamper', 1499, 22],
      ['Celebration Truffle Hamper', 1199, 23],
      ['Grand Cocoa Hamper', 1799, 24],
      ['Golden Moments Hamper', 1599, 31],
      ['The Sweetest Gift', 999, 32]
    ]
  },
  {
    category: 'Chocolate Bonbons',
    items: [
      ['Velvet Bonbon Box', 699, 17],
      ['Raspberry Ganache', 599, 26],
      ['Pistachio Bonbon', 649, 33],
      ['Caramel Praline', 549, 28],
      ['Rose Ganache', 699, 19]
    ]
  },
  {
    category: 'Nutty Collection',
    items: [
      ['Pistachio Praline', 549, 3],
      ['Hazelnut Crunch', 429, 5],
      ['Almond Delight', 479, 8],
      ['Cashew Caramel', 499, 21],
      ['Pecan Praline', 599, 25]
    ]
  },
  {
    category: 'Signature Bars',
    items: [
      ['Dark Classic Bar', 349, 9],
      ['Golden Hazelnut Bar', 449, 1],
      ['Sea Salt Cocoa Bar', 399, 2],
      ['Almond Crunch Bar', 429, 18],
      ['Ruby Cocoa Bar', 499, 27]
    ]
  },
  {
    category: 'Boutique Boxes',
    items: [
      ['Boutique Tasting Box', 999, 22],
      ['The Mini Indulgence', 699, 25],
      ['The Grand Assortment', 1299, 26],
      ['Cocoa Discovery Box', 899, 24],
      ['The Elegant Selection', 1099, 18]
    ]
  },
  {
    category: 'Floral Chocolate Boutique',
    items: [
      ['Rose & Cocoa Bouquet', 1499, 30],
      ['Blush Rose Praline Box', 899, 31],
      ['The Petal Gift Duo', 1299, 32],
      ['Chocolate Rose Bouquet', 1699, 33],
      ['Petal & Cocoa Atelier', 1999, 34]
    ]
  }
];

const products = productGroups.flatMap((group, groupIndex) =>
  group.items.map(([name, price, imageIndex], itemIndex) => ({
    id: `${groupIndex}-${itemIndex}`,
    name,
    category: group.category,
    price,
    image: images[imageIndex]
  }))
);

const categories = [
  'All',
  ...productGroups.map(group => group.category)
];

function App() {
  const demoMode = import.meta.env.VITE_DEMO_MODE === 'true';
  const [backendStatus, setBackendStatus] = useState(
    demoMode ? 'Demo mode - orders are not saved' : 'Connecting...'
  );

  useEffect(() => {
    if (demoMode) return;

    fetch("http://127.0.0.1:5000/api/health")
      .then((response) => response.json())
      .then((data) => {
        setBackendStatus(data.message);
      })
      .catch(() => {
        setBackendStatus("Backend not connected");
      });
  }, [demoMode]);
  // MAIN STATES

  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [orderDetails, setOrderDetails] = useState(null);

  // SEARCH AND FILTER STATES

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // DELIVERY FORM STATES

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  // CART TOTALS

  const bagCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // PRODUCT FILTERING

  const filteredProducts = products.filter(product => {
    const searchMatch =
      `${product.name} ${product.category}`
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());

    const categoryMatch =
      activeCategory === 'All' ||
      product.category === activeCategory;

    return searchMatch && categoryMatch;
  });

  // ADD TO CART

  const addToCart = (product, quantity = 1) => {
    setCartItems(current => {
      const existing = current.find(
        item => item.id === product.id
      );

      if (existing) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...current, { ...product, quantity }];
    });

    setSelectedProduct(null);
    setCheckoutOpen(false);
    setCartOpen(true);
  };

  // CHANGE QUANTITY

  const changeQuantity = (id, change) => {
    setCartItems(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // REMOVE PRODUCT

  const removeFromCart = id => {
    setCartItems(current =>
      current.filter(item => item.id !== id)
    );
  };

  // PLACE DEMO ORDER

  const placeOrder = event => {
    event.preventDefault();

    if (cartItems.length === 0) return;

    const newOrder = {
      orderNumber: `MLT-${Date.now().toString().slice(-7)}`,
      name: customerName,
      phone,
      address,
      city,
      pincode,
      items: cartItems.map(item => ({ ...item })),
      total: cartTotal
    };

    // Save order separately from cart.
    setOrderDetails(newOrder);

    // Close cart, reset form and empty bag.
    // Confirmation screen is outside the cart.
    setCartOpen(false);
    setCheckoutOpen(false);
    setCartItems([]);

    setCustomerName('');
    setPhone('');
    setAddress('');
    setCity('');
    setPincode('');

    setSelectedProduct(null);
  };

  return (
    <div className="meltora">
    <div style={{
  background: "#f5ead7",
  color: "#4b2c20",
  padding: "8px",
  textAlign: "center",
  fontSize: "13px"
}}>
  Backend Status: {backendStatus}
</div>

      {/* ANNOUNCEMENT BAR */}

      <div className="announcement">
        AN EXPERIENCE WORTH SAVOURING ✦ FREE SHIPPING ABOVE ₹999
      </div>

      {/* NAVIGATION */}

      <header className="navbar">

        <a href="#home" className="brand">
          MELTORA<span>®</span>
        </a>

        <nav>
          <a href="#home">HOME</a>
          <a href="#collection">COLLECTION</a>
          <a href="#story">OUR STORY</a>
        </nav>

        <button
          type="button"
          className="bag"
          onClick={() => {
            setCheckoutOpen(false);
            setCartOpen(true);
          }}
        >
          BAG ({bagCount})
        </button>

      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">

          <div className="hero-copy">

            <p className="eyebrow">
              A WORLD OF FINE CHOCOLATE
            </p>

            <h1>
              Indulge in<br />
              something<br />
              <em>extraordinary.</em>
            </h1>

            <p className="hero-description">
              Discover the art of chocolate,
              where rich flavours meet timeless elegance.
              From handcrafted truffles to beautiful
              confectionery, every bite tells a story.
            </p>

            <a href="#collection" className="primary-button">
              DISCOVER OUR WORLD ↗
            </a>

            <div className="hero-bottom-text">
              HANDCRAFTED WITH LOVE · MADE TO BE REMEMBERED
            </div>

          </div>

          <div className="hero-visual">

            <img
              src={products[0].image}
              alt="Meltora signature chocolate"
            />

            <div className="hero-image-overlay"></div>

            <div className="hero-image-label">
              <span>01 — THE SIGNATURE EDITION</span>

              <h3>
                A taste of<br />
                <em>perfection.</em>
              </h3>
            </div>

            <div className="floating-seal">
              MELTORA<br />
              <span>EST. 2026</span>
            </div>

          </div>

        </section>

        {/* BRAND PROMISE */}

        <section className="promise">
          <span>✦ PREMIUM CACAO</span>
          <span>✦ ARTISAN CRAFT</span>
          <span>✦ MADE WITH PASSION</span>
          <span>✦ PURE INDULGENCE</span>
        </section>

        {/* PRODUCT COLLECTION */}

        <section className="collection" id="collection">

          <div className="section-heading">

            <div>

              <p className="eyebrow">
                CURATED FOR CHOCOLATE LOVERS
              </p>

              <h2>
                The art of <em>indulgence.</em>
              </h2>

            </div>

            <p>
              55 little luxuries, beautifully crafted.
            </p>

          </div>

          {/* SEARCH */}

          <div className="collection-tools">

            <div className="search-box">
              <span>⌕</span>

              <input
                type="search"
                placeholder="Search your favourite chocolate..."
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
              />
            </div>

            {/* CATEGORY FILTERS */}

            <div className="category-filters">

              {categories.map(category => (

                <button
                  key={category}
                  className={`filter-button ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>

              ))}

            </div>

          </div>

          <p className="eyebrow">
            SHOWING {filteredProducts.length} OF {products.length} PRODUCTS
          </p>

          {/* PRODUCT GRID */}

          <div className="product-grid">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product, index) => (

                <article className="product-card" key={product.id}>

                  <div className="product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                      loading={index > 5 ? 'lazy' : 'eager'}
                    />

                    <span className="product-badge">
                      SIGNATURE
                    </span>

                    <button
                      className="quick-add"
                      onClick={() => addToCart(product)}
                    >
                      ADD TO BAG +
                    </button>

                  </div>

                  <div className="product-info">

                    <div>
                      <p>{product.category}</p>
                      <h3>{product.name}</h3>
                    </div>

                    <strong>₹{product.price}</strong>

                  </div>

                  <button
                    type="button"
                    className="detail-trigger"
                    onClick={() => {
                      setSelectedProduct(product);
                      setDetailQuantity(1);
                    }}
                  >
                    VIEW DETAILS ↗
                  </button>

                </article>

              ))

            ) : (

              <div className="no-products">
                <h3>No chocolates found.</h3>
                <p>Try another search or explore our collection.</p>

                <button
                  className="filter-button active"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('All');
                  }}
                >
                  VIEW ALL PRODUCTS
                </button>
              </div>

            )}

          </div>

        </section>

        {/* GIFT STUDIO */}

        <section className="closing">

          <p className="eyebrow">
            THE MELTORA GIFT STUDIO
          </p>

          <h2>
            Gifts made<br />
            with <em>meaning.</em>
          </h2>

          <p>
            From thoughtful little treats to grand
            chocolate hampers, discover something
            beautiful for every special moment.
          </p>

          <a href="#collection" className="primary-button">
            EXPLORE GIFT COLLECTION ↗
          </a>

        </section>

        {/* BRAND STORY */}

        <section className="story" id="story">

          <div className="story-image">

            <img
              src={products[1].image}
              alt="Meltora chocolate collection"
            />

          </div>

          <div className="story-copy">

            <p className="eyebrow">
              THE MELTORA PHILOSOPHY
            </p>

            <h2>
              Not just<br />
              chocolate.<br />
              <em>An emotion.</em>
            </h2>

            <p>
              We believe every little moment deserves
              something extraordinary. Meltora brings
              together the richness of chocolate and
              the beauty of thoughtful craftsmanship.
            </p>

            <a href="#home" className="story-link">
              EXPLORE OUR STORY ↗
            </a>

          </div>

        </section>

        {/* FINAL BANNER */}

        <section className="closing">

          <p className="eyebrow">
            A LITTLE MAGIC IN EVERY BITE
          </p>

          <h2>
            Life is sweeter<br />
            with <em>Meltora.</em>
          </h2>

          <a href="#collection" className="primary-button">
            FIND YOUR FAVOURITE ↗
          </a>

        </section>

      </main>

      {/* PRODUCT DETAIL PAGE */}

      {selectedProduct && (

        <div
          className="product-detail-backdrop"
          onClick={() => setSelectedProduct(null)}
        >

          <section
            className="product-detail-panel"
            onClick={event => event.stopPropagation()}
          >

            <button
              className="detail-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="product-detail-layout">

              <div className="product-detail-visual">

                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                />

                <span>THE MELTORA EDITION</span>

              </div>

              <div className="product-detail-copy">

                <p className="eyebrow">
                  {selectedProduct.category}
                </p>

                <h2>{selectedProduct.name}</h2>

                <div className="detail-price">
                  ₹{selectedProduct.price.toLocaleString('en-IN')}
                </div>

                <p className="detail-description">
                  Discover a little moment of indulgence with
                  {` ${selectedProduct.name}`}. Part of our
                  exclusive {selectedProduct.category} collection,
                  selected for beautiful gifting and memorable
                  everyday moments.
                </p>

                <div className="detail-divider"></div>

                <p className="detail-label">
                  THE MELTORA EXPERIENCE
                </p>

                <div className="detail-features">
                  <span>✦ A BEAUTIFUL LITTLE LUXURY</span>
                  <span>✦ PERFECT FOR GIFTING</span>
                  <span>✦ SIGNATURE COLLECTION</span>
                </div>

                <div className="detail-quantity">

                  <span>SELECT QUANTITY</span>

                  <div className="quantity-control">

                    <button
                      onClick={() =>
                        setDetailQuantity(quantity => Math.max(1, quantity - 1))
                      }
                    >
                      −
                    </button>

                    <span>{detailQuantity}</span>

                    <button
                      onClick={() =>
                        setDetailQuantity(quantity => quantity + 1)
                      }
                    >
                      +
                    </button>

                  </div>

                </div>

                <button
                  className="detail-add-button"
                  onClick={() => addToCart(selectedProduct, detailQuantity)}
                >
                  ADD TO BAG — ₹
                  {(selectedProduct.price * detailQuantity).toLocaleString('en-IN')}
                </button>

                <button
                  className="detail-back-button"
                  onClick={() => setSelectedProduct(null)}
                >
                  ← BACK TO COLLECTION
                </button>

              </div>

            </div>

          </section>

        </div>

      )}

      {/* SHOPPING BAG AND DELIVERY CHECKOUT */}

      {cartOpen && (

        <div
          className={`cart-backdrop ${checkoutOpen ? 'checkout-backdrop' : ''}`}
          onClick={() => {
            setCartOpen(false);
            setCheckoutOpen(false);
          }}
        >

          <aside
            className={`cart-drawer ${checkoutOpen ? 'checkout-drawer' : ''}`}
            onClick={event => event.stopPropagation()}
          >

            <div className="cart-header">

              <div>
                <p>THE MELTORA SELECTION</p>

                <h2>
                  {checkoutOpen ? 'Delivery Details' : 'Your Shopping Bag'}
                </h2>
              </div>

              <button
                className="cart-close"
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutOpen(false);
                }}
              >
                ×
              </button>

            </div>

            {/* LUXURY DELIVERY FORM */}

            {checkoutOpen ? (

              <form
                className="meltora-checkout-v2"
                onSubmit={placeOrder}
              >

                <div className="checkout-v2-top">

                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                  >
                    ← BACK TO BAG
                  </button>

                  <span>
                    SECURE DEMO CHECKOUT · MELTORA
                  </span>

                </div>

                <div className="checkout-v2-heading">

                  <p className="eyebrow">
                    THE MELTORA EXPERIENCE
                  </p>

                  <h2>
                    Made special.<br />
                    Delivered with <em>love.</em>
                  </h2>

                  <p>
                    Just a few details before your little luxury
                    begins its journey.
                  </p>

                </div>

                <div className="checkout-v2-progress">

                  <span>01 BAG</span>
                  <i></i>
                  <strong>02 DELIVERY</strong>
                  <i></i>
                  <span>03 CONFIRMED</span>

                </div>

                <div className="checkout-v2-layout">

                  {/* DELIVERY FORM */}

                  <section className="checkout-v2-fields">

                    <div className="checkout-v2-section-title">

                      <span>01</span>

                      <div>
                        <h3>Delivery information</h3>
                        <p>Where should we send your sweetness?</p>
                      </div>

                    </div>

                    <label>
                      FULL NAME *

                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={customerName}
                        onChange={event => setCustomerName(event.target.value)}
                        required
                      />
                    </label>

                    <label>
                      PHONE NUMBER *

                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={event => setPhone(event.target.value)}
                        pattern="[0-9]{10}"
                        maxLength="10"
                        required
                      />
                    </label>

                    <label>
                      COMPLETE DELIVERY ADDRESS *

                      <textarea
                        placeholder="House number, street, locality..."
                        value={address}
                        onChange={event => setAddress(event.target.value)}
                        rows="3"
                        required
                      />
                    </label>

                    <div className="checkout-v2-fields-row">

                      <label>
                        CITY *

                        <input
                          type="text"
                          placeholder="Your city"
                          value={city}
                          onChange={event => setCity(event.target.value)}
                          required
                        />
                      </label>

                      <label>
                        PIN CODE *

                        <input
                          type="text"
                          placeholder="6-digit PIN"
                          value={pincode}
                          onChange={event => setPincode(event.target.value)}
                          pattern="[0-9]{6}"
                          maxLength="6"
                          required
                        />
                      </label>

                    </div>

                    <div className="checkout-v2-note">
                      <span>✦</span>

                      <p>
                        Your information is used only for this
                        demonstration. No real delivery is arranged.
                      </p>
                    </div>

                  </section>

                  {/* ORDER SUMMARY */}

                  <aside className="checkout-v2-summary">

                    <p className="checkout-v2-mini-title">
                      YOUR MELTORA SELECTION
                    </p>

                    <h3>Order summary</h3>

                    <div className="checkout-v2-items">

                      {cartItems.map(item => (

                        <div className="checkout-v2-item" key={item.id}>

                          <img
                            src={item.image}
                            alt={item.name}
                          />

                          <div>
                            <h4>{item.name}</h4>
                            <p>{item.category}</p>
                            <span>Quantity: {item.quantity}</span>
                          </div>

                          <strong>
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </strong>

                        </div>

                      ))}

                    </div>

                    <div className="checkout-v2-total-row">
                      <span>Subtotal</span>
                      <strong>
                        ₹{cartTotal.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <div className="checkout-v2-total-row">
                      <span>Delivery</span>
                      <strong>Calculated later</strong>
                    </div>

                    <div className="checkout-v2-grand-total">
                      <span>ORDER TOTAL</span>
                      <strong>
                        ₹{cartTotal.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <p className="checkout-v2-payment-note">
                      DEMO ORDER · NO REAL PAYMENT REQUIRED
                    </p>

                    <button
                      type="submit"
                      className="checkout-v2-place-order"
                    >
                      PLACE MY ORDER <span>↗</span>
                    </button>

                    <p className="checkout-v2-footer">
                      ✦ PACKED WITH CARE · MADE TO DELIGHT
                    </p>

                  </aside>

                </div>

              </form>

            ) : cartItems.length === 0 ? (

              <div className="empty-cart">

                <span>✧</span>

                <h3>Your bag is waiting.</h3>

                <p>
                  Discover something delicious from MELTORA.
                </p>

                <button
                  className="checkout-button"
                  onClick={() => {
                    setCartOpen(false);
                    document.getElementById('collection')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  EXPLORE COLLECTION
                </button>

              </div>

            ) : (

              <>

                <div className="cart-products">

                  {cartItems.map(item => (

                    <div className="cart-item" key={item.id}>

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-info">

                        <p>{item.category}</p>

                        <h3>{item.name}</h3>

                        <strong>₹{item.price}</strong>

                        <div className="cart-controls">

                          <button
                            type="button"
                            onClick={() => changeQuantity(item.id, -1)}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            type="button"
                            onClick={() => changeQuantity(item.id, 1)}
                          >
                            +
                          </button>

                          <button
                            type="button"
                            className="remove-item"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

                <div className="cart-footer">

                  <div className="cart-summary">
                    <span>Subtotal</span>

                    <strong>
                      ₹{cartTotal.toLocaleString('en-IN')}
                    </strong>
                  </div>

                  <p>
                    Delivery charges calculated at checkout.
                  </p>

                  <button
                    type="button"
                    className="checkout-button"
                    onClick={() => setCheckoutOpen(true)}
                  >
                    PROCEED TO DELIVERY ↗
                  </button>

                </div>

              </>

            )}

          </aside>

        </div>

      )}

      {/* INDEPENDENT ORDER CONFIRMATION */}

      {orderDetails && (

        <div className="order-confirmation-backdrop">

          <section className="order-confirmation">

            <button
              className="confirmation-close"
              onClick={() => setOrderDetails(null)}
              aria-label="Close confirmation"
            >
              ×
            </button>

            <p className="confirmation-brand">
              MELTORA®
            </p>

            <div className="success-mark">
              ✓
            </div>

            <p className="eyebrow">
              ORDER SUCCESSFULLY PLACED
            </p>

            <h2>
              Something sweet<br />
              is on its <em>way.</em>
            </h2>

            <p className="confirmation-message">
              Thank you, {orderDetails.name}.
              Your little luxury has been beautifully packed.
            </p>

            {/* MELTORA LUXURY SHOPPING BAG */}

            <div className="confirmation-bag">

              <div className="bag-handle"></div>

              <div className="bag-body">

                <span className="bag-brand">
                  MELTORA
                </span>

                <span className="bag-stars">
                  ✦ ✧ ✦
                </span>

                <span className="bag-caption">
                  A LITTLE MAGIC<br />
                  IN EVERY BITE
                </span>

              </div>

              <div className="bag-ribbon"></div>

            </div>

            {/* ORDER RECEIPT */}

            <div className="order-receipt">

              <p>YOUR ORDER NUMBER</p>

              <strong>
                {orderDetails.orderNumber}
              </strong>

              <div className="receipt-divider"></div>

              {orderDetails.items.map(item => (

                <div className="receipt-item" key={item.id}>

                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </strong>

                </div>

              ))}

              <div className="receipt-divider"></div>

              <div className="receipt-total">

                <span>ORDER TOTAL</span>

                <strong>
                  ₹{orderDetails.total.toLocaleString('en-IN')}
                </strong>

              </div>

            </div>

            <p className="confirmation-address">
              DELIVERY DESTINATION<br />
              {orderDetails.city} · {orderDetails.pincode}
            </p>

            <p className="confirmation-tagline">
              Wrapped with love, exclusively for you.
            </p>

            <button
              className="checkout-button"
              onClick={() => setOrderDetails(null)}
            >
              CONTINUE EXPLORING ↗
            </button>

          </section>

        </div>

      )}

      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="brand">
          MELTORA<span>®</span>
        </a>

        <p>
          A LITTLE MAGIC IN EVERY BITE.
        </p>

        <div className="footer-signature">

          <span>
            © 2026 MELTORA. ALL RIGHTS RESERVED.
          </span>

          <span>
            BRAND CONCEPT & CREATIVE DIRECTION BY
            <strong> PAYAL CHAUHAN</strong>
          </span>

        </div>

      </footer>

    </div>
  );
}

export default App;
