import React, { useEffect, useState, createContext, useContext } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  MapPin,
  Check,
  ShieldCheck,
  Heart,
  Package,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  BookOpen,
  Truck,
  School,
  Mail,
  Phone,
} from "lucide-react";
import {
  business,
  groups,
  products,
  photos,
  money,
  type Product,
} from "./data";
import "./styles.css";
type Item = { id: string; size: string; color: string; qty: number };
function readCart(): Item[] {
  try {
    const x = JSON.parse(localStorage.getItem("ab-cart") || "[]");
    return Array.isArray(x)
      ? x.filter(
          (v: Item) =>
            products.some((p) => p.id === v.id) &&
            typeof v.size === "string" &&
            typeof v.color === "string" &&
            Number.isInteger(v.qty) &&
            v.qty > 0 &&
            v.qty <= 99,
        )
      : [];
  } catch {
    return [];
  }
}
const CartContext = createContext<{
  cart: Item[];
  setCart: React.Dispatch<React.SetStateAction<Item[]>>;
  add: (p: Product, size: string, color: string, qty: number) => void;
}>({ cart: [], setCart: () => {}, add: () => {} });
const useCart = () => useContext(CartContext);
function Picture({
  src,
  alt,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      {...rest}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = import.meta.env.BASE_URL + "fallback.svg";
      }}
    />
  );
}
function App() {
  const [cart, setCart] = useState<Item[]>(readCart);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem("ab-cart", JSON.stringify(cart));
    } catch {
      setNotice("Your browser could not save the cart. Keep this page open.");
    }
  }, [cart]);
  function add(p: Product, size: string, color: string, qty: number) {
    setCart((prev) => {
      const match = prev.find(
        (i) => i.id === p.id && i.size === size && i.color === color,
      );
      return match
        ? prev.map((i) =>
            i === match ? { ...i, qty: Math.min(99, i.qty + qty) } : i,
          )
        : [...prev, { id: p.id, size, color, qty }];
    });
    setNotice(`${p.name} added to your bag`);
  }
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 3500);
      return () => clearTimeout(t);
    }
  }, [notice]);
  return (
    <CartContext.Provider value={{ cart, setCart, add }}>
      <HashRouter>
        <Layout notice={notice} />
      </HashRouter>
    </CartContext.Provider>
  );
}
function Layout({ notice }: { notice: string }) {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
    const title = location.pathname.startsWith("/shop")
      ? decodeURIComponent(location.pathname.split("/")[2] || "Shop")
      : location.pathname.startsWith("/product")
        ? products.find((p) => p.id === location.pathname.split("/")[2])?.name
        : location.pathname.slice(1).replaceAll("-", " ");
    document.title = `${title || "Everything for School"} | AB School Uniforms & Stationery`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        `Explore ${title || "school uniforms, stationery, shoes and bags"} in Harare with AB School Uniforms & Stationery. Demonstration catalogue; enquire to confirm prices and availability.`,
      );
  }, [location]);
  return (
    <>
      <div className="announcement">
        A fresh start. A bright future.{" "}
        <span>Get ready for the school year with AB.</span>
        <Link to="/shop">Explore school essentials</Link>
      </div>
      <header>
        <div className="masthead wrap">
          <Link to="/" className="brand" aria-label="AB home">
            <span className="brand-mark">
              AB<span>✦</span>
            </span>
            <span>
              SCHOOL UNIFORMS<small>& STATIONERY</small>
            </span>
          </Link>
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              nav("/shop?q=" + encodeURIComponent(q));
            }}
          >
            <Search size={20} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="What’s on your school list?"
              aria-label="Search products"
            />
            <button aria-label="Submit search">Search</button>
          </form>
          <span className="harare">
            <MapPin size={19} /> Harare, Zimbabwe
          </span>
          <Link
            className="bag"
            to="/cart"
            aria-label={`Shopping bag, ${cart.reduce((s, i) => s + i.qty, 0)} items`}
          >
            <ShoppingBag />
            <span>{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </Link>
          <button
            className="mobile-toggle icon"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          className={"navigation " + (open ? "open" : "")}
          aria-label="Main navigation"
        >
          <div className="wrap">
            <Link to="/">Home</Link>
            {Object.keys(groups).map((g) => (
              <Link key={g} to={"/shop/" + encodeURIComponent(g)}>
                {g}
              </Link>
            ))}
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <Link className="bulk-nav" to="/bulk-orders">
              <School size={17} /> School bulk orders
            </Link>
          </div>
        </nav>
      </header>
      <div className="demo-banner">
        Demonstration catalogue · Sample USD prices, stock, colours and
        illustrative images. Confirm all details with the business.
      </div>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop/:group?" element={<Catalogue />} />
          <Route path="/product/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Enquiry kind="checkout" />} />
          <Route path="/bulk-orders" element={<Enquiry kind="bulk" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={
              <div className="wrap section">
                <h1>Page not found</h1>
                <Link className="button" to="/">
                  Return home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      {notice && (
        <div className="toast" role="status">
          <Check size={19} />
          {notice}
        </div>
      )}
    </>
  );
}
const categoryCards = [
  [
    "School Uniforms",
    photos.uniform,
    "School Uniforms",
    "Made for the school day",
  ],
  ["School Shoes", photos.shoes, "School Shoes", "Put your best foot forward"],
  [
    "School Bags",
    photos.bags,
    "Bags & Accessories",
    "Ready for every adventure",
  ],
  ["Stationery", photos.pencils, "Stationery", "Big ideas start here"],
  ["Exercise Books", photos.books, "Stationery", "A new chapter of learning"],
  ["Writing Instruments", photos.stationery, "Stationery", "Make your mark"],
  [
    "Art & Craft Supplies",
    photos.pencils,
    "Stationery",
    "Let creativity shine",
  ],
  [
    "Office Stationery",
    photos.stationery,
    "Stationery",
    "Essentials that work",
  ],
];
function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> YOUR SCHOOL YEAR STARTS HERE
            </span>
            <h1>
              Get ready for school.
              <br />
              <em>Get ready to shine.</em>
            </h1>
            <p className="hero-full">
              GET READY FOR SCHOOL WITH AB SCHOOL UNIFORMS & STATIONERY
            </p>
            <p>
              Your trusted destination in Harare for quality school uniforms,
              stationery, school shoes, bags and everyday learning essentials.
            </p>
            <div className="actions">
              <Link className="button" to="/shop/School%20Uniforms">
                Shop school uniforms
              </Link>
              <Link className="button outline" to="/shop/Stationery">
                Explore stationery
              </Link>
            </div>
            <div className="hero-note">
              <Check size={17} /> Everything for School. Everything for Success.
            </div>
          </div>
          <div className="hero-art">
            <Picture
              src={photos.bags}
              alt="Illustrative school backpack for the new term"
              className="hero-main"
            />
            <div className="hero-mini">
              <Picture
                src={photos.pencils}
                alt="Colourful art and writing essentials"
              />
            </div>
            <div className="hero-sticker">
              <BookOpen size={28} />
              <strong>
                Little essentials.
                <br />
                Big possibilities.
              </strong>
            </div>
            <span className="art-label">A FRESH START, ALL IN ONE PLACE</span>
          </div>
        </div>
      </section>
      <div className="benefits wrap">
        {[
          [
            ShieldCheck,
            "Quality you can count on",
            "Essentials for everyday learning",
          ],
          [
            Heart,
            "Value for every school list",
            "Practical choices for families",
          ],
          [
            Package,
            "One list. So many essentials.",
            "Uniforms, stationery & more",
          ],
        ].map(([Icon, title, sub]) => (
          <div key={String(title)}>
            {React.createElement(Icon as typeof ShieldCheck, { size: 27 })}
            <span>
              <strong>{String(title)}</strong>
              <small>{String(sub)}</small>
            </span>
          </div>
        ))}
      </div>
      <section className="wrap section">
        <div className="section-head">
          <div>
            <span className="eyebrow">TICK OFF YOUR SCHOOL LIST</span>
            <h2>Shop by category</h2>
          </div>
          <Link className="text-link" to="/shop">
            View all essentials
          </Link>
        </div>
        <div className="categories">
          {categoryCards.map(([name, img, group, sub]) => (
            <Link
              to={
                "/shop/" +
                encodeURIComponent(group) +
                (name === "Exercise Books"
                  ? "?q=Exercise%20Books"
                  : name === "Writing Instruments"
                    ? "?q=Pens"
                    : name === "Art & Craft Supplies"
                      ? "?q=Paint"
                      : name === "Office Stationery"
                        ? "?q=Office"
                        : "")
              }
              className="category"
              key={name}
            >
              <div>
                <Picture src={img} alt={`${name} illustration`} />
              </div>
              <h3>{name}</h3>
              <p>{sub}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="featured section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">START WITH THE ESSENTIALS</span>
              <h2>A few school-list favourites</h2>
            </div>
            <Link className="text-link" to="/shop">
              Browse the catalogue
            </Link>
          </div>
          <div className="product-grid">
            {[products[0], products[20], products[21], products[38]].map(
              (p) => (
                <ProductCard key={p.id} p={p} />
              ),
            )}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="promo">
          <div>
            <span className="eyebrow">NEW TERM. NEW POSSIBILITIES.</span>
            <h2>
              Back to school?
              <br />
              We have everything you need!
            </h2>
            <p>
              From the first page to the last bell, get their essentials
              together.
            </p>
            <Link className="button gold" to="/shop">
              Shop now
            </Link>
          </div>
          <div className="promo-icon">
            <BookOpen size={95} />
            <span>
              Ready.
              <br />
              Set. School.
            </span>
          </div>
        </div>
      </section>
      <section className="wrap school-banner">
        <School size={40} />
        <div>
          <h2>Big school list? Let’s talk.</h2>
          <p>
            Uniform enquiries, classroom packages and supplies for your
            institution.
          </p>
        </div>
        <Link to="/bulk-orders" className="button outline">
          Request a bulk quotation
        </Link>
      </section>
      <section className="wrap section why">
        <span className="eyebrow">YOUR PARTNER IN SCHOOL PREPARATION</span>
        <h2>Every learner deserves a good start.</h2>
        <p>
          We focus on quality school essentials, affordable choices, a wide
          selection, convenient shopping and friendly customer service. Put your
          list together and enquire about what you need.
        </p>
      </section>
    </>
  );
}
function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <article className="product-card">
      <Link to={"/product/" + p.id} className="product-image">
        <Picture src={p.image} alt={`${p.name} — illustrative image`} />
        <span className="sample-tag">SAMPLE</span>
      </Link>
      <div className="product-body">
        <small>{p.group}</small>
        <Link to={"/product/" + p.id}>
          <h3>{p.name}</h3>
        </Link>
        <p className="price">
          {money(p.price)} <small>sample price</small>
        </p>
        <span className="availability">
          {p.available
            ? "Sample: available"
            : "Sample: enquire for availability"}
        </span>
        <div className="card-actions">
          <Link to={"/product/" + p.id} className="button outline">
            View product
          </Link>
          <button
            className="button"
            onClick={() =>
              p.sizes.length
                ? location.assign("#/product/" + p.id)
                : add(p, "", p.colors[0], 1)
            }
          >
            {p.sizes.length ? "Select options" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
function Catalogue() {
  const loc = useLocation();
  const urlGroup = decodeURIComponent(loc.pathname.split("/")[2] || "");
  const query = new URLSearchParams(loc.search).get("q") || "";
  const [search, setSearch] = useState(query);
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [fit, setFit] = useState("");
  const [max, setMax] = useState("");
  const [stock, setStock] = useState(false);
  useEffect(() => {
    setSearch(query);
    setCategory("");
    setSize("");
    setColor("");
    setFit("");
    setMax("");
    setStock(false);
  }, [urlGroup, query]);
  const list = products.filter(
    (p) =>
      (!urlGroup || p.group === urlGroup) &&
      (!category || p.name === category) &&
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (!size || p.sizes.includes(size)) &&
      (!color || p.colors.includes(color)) &&
      (!fit || p.fit === fit) &&
      (!max || p.price <= Number(max)) &&
      (!stock || p.available),
  );
  const nav = useNavigate();
  return (
    <div className="wrap section">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / Shop / {urlGroup || "All essentials"}
      </div>
      <div className="page-heading">
        <span className="eyebrow">PREPARED FOR EVERY SCHOOL DAY</span>
        <h1>{urlGroup || "All school essentials"}</h1>
        <p>
          Build your school list. Enquire to confirm current prices and
          availability.
        </p>
      </div>
      <div className="catalogue">
        <aside className="filters">
          <h2>Find your essentials</h2>
          <label>
            Search
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catalogue"
            />
          </label>
          <label>
            Department
            <select
              value={urlGroup}
              onChange={(e) =>
                nav("/shop/" + encodeURIComponent(e.target.value))
              }
            >
              <option value="">All departments</option>
              {Object.keys(groups).map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label>
            Product category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All products</option>
              {(urlGroup
                ? groups[urlGroup] || []
                : Object.values(groups).flat()
              ).map((g, i) => (
                <option key={g + i}>{g}</option>
              ))}
            </select>
          </label>
          <label>
            Size
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">All sizes</option>
              {Array.from(new Set(products.flatMap((p) => p.sizes))).map(
                (s) => (
                  <option key={s}>{s}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Colour
            <select value={color} onChange={(e) => setColor(e.target.value)}>
              <option value="">All colours</option>
              {["White", "Navy", "Royal blue", "Grey", "Black", "Assorted"].map(
                (c) => (
                  <option key={c}>{c}</option>
                ),
              )}
            </select>
          </label>
          <label>
            Fit
            <select value={fit} onChange={(e) => setFit(e.target.value)}>
              <option value="">All fits</option>
              {["Unisex", "Boys", "Girls"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            Maximum sample price (USD)
            <input
              type="number"
              min="0"
              step="0.5"
              value={max}
              onChange={(e) => setMax(e.target.value)}
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={stock}
              onChange={(e) => setStock(e.target.checked)}
            />
            Sample available only
          </label>
          <button
            className="text-link"
            onClick={() => {
              setSearch("");
              setCategory("");
              setSize("");
              setColor("");
              setFit("");
              setMax("");
              setStock(false);
            }}
          >
            Clear filters
          </button>
        </aside>
        <div>
          <p className="results">
            {list.length} essentials to explore · Demonstration data
          </p>
          {list.length ? (
            <div className="product-grid catalogue-products">
              {list.map((p) => (
                <ProductCard p={p} key={p.id} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <Search />
              <h2>No products match</h2>
              <p>Try a different search or clear your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function Details() {
  const loc = useLocation();
  const p = products.find((p) => p.id === loc.pathname.split("/")[2]);
  const { add } = useCart();
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  useEffect(() => {
    setSize("");
    setColor(p?.colors[0] || "");
    setQty(1);
  }, [p?.id]);
  if (!p)
    return (
      <div className="wrap section">
        <h1>Product not found</h1>
        <Link to="/shop">Browse products</Link>
      </div>
    );
  return (
    <div className="wrap section">
      <div className="breadcrumb">
        <Link to="/shop">Shop</Link> / {p.group} / {p.name}
      </div>
      <div className="details">
        <div className="detail-image">
          <Picture
            src={p.image}
            alt={`${p.name} — illustrative catalogue photo`}
          />
          <p>Illustrative image. Actual product appearance may differ.</p>
        </div>
        <div>
          <span className="eyebrow">{p.group}</span>
          <h1>{p.name}</h1>
          <p className="price large">
            {money(p.price)} <small>sample USD price</small>
          </p>
          <p>
            A practical addition to your school essentials list. Ask AB School
            Uniforms & Stationery to confirm the exact specification, material,
            available options and current price before ordering.
          </p>
          <p className="notice">
            {p.available
              ? "Sample stock: available"
              : "Sample stock: availability on enquiry"}
            . All catalogue information is for demonstration.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              add(p, size, color, qty);
            }}
          >
            {p.sizes.length > 0 && (
              <label>
                Choose size
                <select
                  value={size}
                  required
                  onChange={(e) => setSize(e.target.value)}
                >
                  <option value="">Select a size</option>
                  {p.sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Colour
              <select value={color} onChange={(e) => setColor(e.target.value)}>
                {p.colors.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Quantity
              <input
                type="number"
                min="1"
                max="99"
                required
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
              />
            </label>
            <button className="button">
              <ShoppingBag size={19} /> Add to cart
            </button>
          </form>
          <p className="fine">
            An enquiry is confirmed only after the business confirms
            availability and pricing.
          </p>
        </div>
      </div>
      <h2>You might also need</h2>
      <div className="product-grid">
        {products
          .filter((x) => x.group === p.group && x.id !== p.id)
          .slice(0, 4)
          .map((x) => (
            <ProductCard p={x} key={x.id} />
          ))}
      </div>
    </div>
  );
}
function Cart() {
  const { cart, setCart } = useCart();
  const total = cart.reduce(
    (s, i) => s + products.find((p) => p.id === i.id)!.price * i.qty,
    0,
  );
  function update(index: number, value: Partial<Item>) {
    setCart((c) => c.map((i, n) => (n === index ? { ...i, ...value } : i)));
  }
  return (
    <div className="wrap section">
      <span className="eyebrow">ONE STEP CLOSER TO SCHOOL READY</span>
      <h1>Your shopping bag</h1>
      {!cart.length ? (
        <div className="empty">
          <ShoppingBag size={45} />
          <h2>A fresh start for your school list</h2>
          <p>Add essentials from the catalogue to prepare your enquiry.</p>
          <Link className="button" to="/shop">
            Explore essentials
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            {cart.map((i, n) => {
              const p = products.find((p) => p.id === i.id)!;
              return (
                <article className="cart-row" key={n}>
                  <Picture src={p.image} alt={p.name + " illustration"} />
                  <div>
                    <Link to={"/product/" + p.id}>
                      <h3>{p.name}</h3>
                    </Link>
                    <p>{money(p.price)} · sample unit price</p>
                    <div className="cart-options">
                      {p.sizes.length > 0 && (
                        <label>
                          Size
                          <select
                            value={i.size}
                            onChange={(e) =>
                              update(n, { size: e.target.value })
                            }
                          >
                            {p.sizes.map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                          </select>
                        </label>
                      )}
                      <label>
                        Colour
                        <select
                          value={i.color}
                          onChange={(e) => update(n, { color: e.target.value })}
                        >
                          {p.colors.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <div className="quantity">
                      <button
                        aria-label={"Decrease " + p.name}
                        disabled={i.qty <= 1}
                        onClick={() => update(n, { qty: i.qty - 1 })}
                      >
                        <Minus size={15} />
                      </button>
                      <span>{i.qty}</span>
                      <button
                        aria-label={"Increase " + p.name}
                        disabled={i.qty >= 99}
                        onClick={() => update(n, { qty: i.qty + 1 })}
                      >
                        <Plus size={15} />
                      </button>
                      <button
                        className="remove"
                        aria-label={"Remove " + p.name}
                        onClick={() =>
                          setCart((c) => c.filter((_, j) => j !== n))
                        }
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <strong>{money(p.price * i.qty)}</strong>
                </article>
              );
            })}
            <Link className="text-link" to="/shop">
              Continue shopping
            </Link>
          </div>
          <aside className="order-summary">
            <h2>Enquiry summary</h2>
            <p>
              Sample subtotal <strong>{money(total)}</strong>
            </p>
            <p>
              Collection / delivery <span>To be arranged</span>
            </p>
            <hr />
            <p>
              Sample total <strong>{money(total)}</strong>
            </p>
            <p className="fine">
              Prices are demonstration data. Delivery fees, applicable taxes and
              final pricing must be confirmed by the business. No payment is
              collected.
            </p>
            <Link to="/checkout" className="button">
              Proceed to enquiry
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
function Enquiry({ kind }: { kind: "checkout" | "bulk" | "contact" }) {
  const { cart } = useCart();
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const bulk = kind === "bulk";
  const checkout = kind === "checkout";
  useEffect(() => {
    setMessage("");
    setStatus("");
  }, [kind]);
  if (checkout && !cart.length)
    return (
      <div className="wrap section empty">
        <h1>Your bag is empty</h1>
        <Link className="button" to="/shop">
          Start your school list
        </Link>
      </div>
    );
  function generate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const fields = Array.from(d.entries())
      .filter(([, v]) => String(v).trim())
      .map(([k, v]) => `${k}: ${String(v).trim()}`)
      .join("\n");
    const lines = checkout
      ? cart
          .map((i) => {
            const p = products.find((p) => p.id === i.id)!;
            return `${p.name} | ${i.size || "No size"} | ${i.color} | Qty ${i.qty} | Sample ${money(p.price * i.qty)}`;
          })
          .join("\n")
      : "";
    const total = cart.reduce(
      (s, i) => s + products.find((p) => p.id === i.id)!.price * i.qty,
      0,
    );
    setMessage(
      `AB School Uniforms & Stationery — ${bulk ? "Bulk quotation request" : checkout ? "Order enquiry" : "Contact enquiry"}\n\n${fields}${checkout ? "\n\nProducts:\n" + lines + "\nSample subtotal: " + money(total) : ""}\n\nThis is an enquiry, not a confirmed order. Please confirm actual pricing, availability and any collection/delivery costs.`,
    );
    setStatus("Enquiry prepared locally. It has not been sent.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(
        "Enquiry copied. Share it through a verified business contact.",
      );
    } catch {
      setStatus(
        "Copy is unavailable. Select and copy the message below manually.",
      );
    }
  }
  return (
    <section className="wrap section">
      <div className="page-heading">
        <span className="eyebrow">
          {bulk ? "FOR SCHOOLS & INSTITUTIONS" : "LET’S GET YOUR LIST TOGETHER"}
        </span>
        <h1>
          {bulk
            ? "Big plans. Thoughtful supply."
            : checkout
              ? "Prepare your order enquiry"
              : "Send us an enquiry"}
        </h1>
        <p>
          {bulk
            ? "Bulk uniforms, custom requirements, classroom stationery packages and large supply requests."
            : "No payment is collected. Availability and pricing require confirmation by the business."}
        </p>
      </div>
      <div className="enquiry-layout">
        <form className="enquiry-form" onSubmit={generate} key={kind}>
          {bulk && (
            <label>
              School or organisation name
              <input name="Organisation" required maxLength={160} />
            </label>
          )}
          <div className="form-grid">
            <label>
              {bulk ? "Contact person" : "Full name"}
              <input name="Name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Contact number
              <input
                name="Phone"
                type="tel"
                autoComplete="tel"
                pattern="[+0-9 ()-]{7,25}"
                title="Enter a phone number using 7 to 25 digits, spaces, +, brackets or hyphens"
                required
              />
            </label>
            <label>
              Email address {checkout ? "(optional)" : ""}
              <input
                name="Email"
                type="email"
                autoComplete="email"
                required={!checkout}
                maxLength={160}
              />
            </label>
            {checkout && (
              <label>
                School name (optional)
                <input name="School" maxLength={160} />
              </label>
            )}
          </div>
          {checkout ? (
            <label>
              Preferred arrangement
              <select name="Arrangement" required>
                <option value="">Select collection or delivery</option>
                <option>Collection — details to be confirmed</option>
                <option>
                  Delivery enquiry — availability and fee to be confirmed
                </option>
              </select>
            </label>
          ) : (
            <label>
              {bulk ? "Product requirements" : "Your message"}
              <textarea
                name="Requirements"
                required
                maxLength={5000}
                rows={5}
              />
            </label>
          )}
          {bulk && (
            <label>
              Estimated quantities
              <input
                name="Estimated quantities"
                required
                maxLength={300}
                placeholder="e.g. 100 shirts, 200 exercise books"
              />
            </label>
          )}
          <label>
            Additional instructions{" "}
            {checkout ? "(include delivery area if relevant)" : "(optional)"}
            <textarea name="Instructions" maxLength={3000} rows={4} />
          </label>
          <p className="fine">
            Your information stays in this browser until you choose to copy or
            share it. Please avoid including sensitive information.
          </p>
          <button className="button">
            {bulk
              ? "Request a bulk quotation"
              : checkout
                ? "Prepare order enquiry"
                : "Prepare contact enquiry"}
          </button>
        </form>
        <aside className="enquiry-info">
          <MessageCircle size={36} />
          <h2>A conversation comes first.</h2>
          <p>
            We’ll help you prepare a clear enquiry with everything the business
            needs to review your request.
          </p>
          <div className="notice">
            Business WhatsApp:{" "}
            {business.whatsapp || "[WhatsApp number to be supplied]"}
          </div>
          <p>
            WhatsApp sending will be available once the business configures its
            verified number. You can copy your prepared enquiry now.
          </p>
          {checkout && (
            <>
              <h3>Your school list</h3>
              {cart.map((i, n) => (
                <p key={n}>
                  {i.qty} × {products.find((p) => p.id === i.id)!.name}{" "}
                  {i.size && `(${i.size})`}
                </p>
              ))}
            </>
          )}
        </aside>
      </div>
      {message && (
        <div className="prepared">
          <h2>Your enquiry is ready</h2>
          <p role="status">{status}</p>
          <textarea
            aria-label="Prepared enquiry message"
            readOnly
            value={message}
            rows={12}
          />
          <div className="actions">
            <button className="button" onClick={copy}>
              Copy enquiry
            </button>
            {/^\d{7,15}$/.test(business.whatsapp) ? (
              <a
                className="button outline"
                target="_blank"
                rel="noopener noreferrer"
                href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`}
              >
                Send via WhatsApp
              </a>
            ) : (
              <button className="button outline" disabled>
                WhatsApp number pending
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
function About() {
  return (
    <section className="wrap section">
      <div className="about-grid">
        <div>
          <span className="eyebrow">
            SCHOOL ESSENTIALS. EVERYDAY POSSIBILITIES.
          </span>
          <h1>
            Everything for School.
            <br />
            <em>Everything for Success.</em>
          </h1>
          <p>
            AB School Uniforms & Stationery is a Harare-based supplier focused
            on helping parents, learners, teachers and institutions access
            everyday educational essentials.
          </p>
          <p>
            From uniforms and shoes to bags, books and writing materials, our
            focus is to make preparing for school convenient, with a broad
            selection in one place.
          </p>
          <p>
            We welcome enquiries from families putting together a school list,
            as well as schools and businesses seeking supplies in larger
            quantities.
          </p>
          <Link className="button" to="/shop">
            Explore our essentials
          </Link>
        </div>
        <Picture
          src={photos.books}
          alt="Illustrative books representing learning essentials"
        />
      </div>
      <div className="about-values">
        {[
          "Supporting parents and learners",
          "Serving schools and institutions",
          "Convenient access to essentials",
        ].map((v) => (
          <div key={v}>
            <Check />
            <h3>{v}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  return (
    <>
      <section className="wrap section">
        <span className="eyebrow">WE’RE HERE FOR YOUR SCHOOL LIST</span>
        <h1>Let’s talk school essentials.</h1>
        <div className="contact-grid">
          {[
            [Phone, "Phone", business.phone || "[Phone number to be supplied]"],
            [
              MessageCircle,
              "WhatsApp",
              business.whatsapp || "[WhatsApp number to be supplied]",
            ],
            [Mail, "Email", business.email || "[Email address to be supplied]"],
            [
              MapPin,
              "Visit us",
              business.address ||
                "[Street address to be supplied], Harare, Zimbabwe",
            ],
          ].map(([Icon, title, value]) => (
            <div className="contact-card" key={String(title)}>
              {React.createElement(Icon as typeof Phone)}
              <h3>{String(title)}</h3>
              <p>{String(value)}</p>
            </div>
          ))}
        </div>
        <p>
          Opening hours: {business.hours || "[Business hours to be supplied]"}
        </p>
        <div className="map-placeholder">
          <MapPin size={36} />
          <h3>Find us in Harare</h3>
          <p>
            Map will be added when the business confirms its street address.
          </p>
        </div>
        <button
          className="button"
          onClick={() =>
            document
              .getElementById("contact-enquiry")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Prepare a WhatsApp enquiry
        </button>
      </section>
      <div id="contact-enquiry">
        <Enquiry kind="contact" />
      </div>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark">
              AB<span>✦</span>
            </span>
            <span>
              SCHOOL UNIFORMS<small>& STATIONERY</small>
            </span>
          </Link>
          <p>
            Everything for School.
            <br />
            Everything for Success.
          </p>
          <p>
            School uniforms, stationery and everyday learning essentials in
            Harare, Zimbabwe.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/bulk-orders">School bulk orders</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/cart">Your shopping bag</Link>
        </div>
        <div>
          <h3>School essentials</h3>
          {Object.keys(groups).map((g) => (
            <Link key={g} to={"/shop/" + encodeURIComponent(g)}>
              {g}
            </Link>
          ))}
        </div>
        <div>
          <h3>Get in touch</h3>
          <p>Harare, Zimbabwe</p>
          <p>{business.phone || "[Phone number pending]"}</p>
          <p>{business.email || "[Email address pending]"}</p>
          <p>[Social media links pending]</p>
          <Link to="/contact">Prepare an enquiry</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} AB School Uniforms & Stationery.
        </span>
        <span>Sample catalogue. Confirm prices and stock before ordering.</span>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
