"use client";

import { useEffect, useRef, useState } from "react";
import {
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  brands,
  categories,
  categoryName,
  inr,
  policies,
  productById,
  products,
  whatsappHref,
} from "@/lib/data";
import { useStore } from "@/lib/store";
import { Logo, Photo, Stars } from "./catalog";
import { IconBag, IconClose, IconHeart, IconInstagram, IconMenu, IconSearch, IconUser } from "./icons";
import { useClock } from "./use-clock";

const GENERIC_WHATSAPP = whatsappHref(
  "Hello Hey Ladies, I would like to ask about a piece from the boutique.",
);

function useFocusTrap<T extends HTMLElement>(active: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!active) return;
    const node = ref.current;
    if (!node) return;
    const focusable = () =>
      Array.from(
        node.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])',
        ),
      );
    focusable()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    node.addEventListener("keydown", onKey);
    return () => node.removeEventListener("keydown", onKey);
  }, [active]);
  return ref;
}

export function Announcement() {
  const clock = useClock();
  const status = !clock ? "Open late in Maninagar" : clock.isOpen ? `Open until ${clock.closeLabel}` : "Opens at 10:00 AM";

  return (
    <div className="announce">
      <p>
        <span className="announce-item">PAN-India delivery</span>
        <a className="announce-item" href={GENERIC_WHATSAPP} target="_blank" rel="noopener noreferrer">
          WhatsApp to order
        </a>
        <a className="announce-item" href="#visit">
          {status}
        </a>
      </p>
    </div>
  );
}

export function Header() {
  const { count, wishlist, openDrawer, closeAll, shopCategory } = useStore();
  const scrolledRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = scrolledRef.current;
    if (!node) return;
    const onScroll = () => node.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="header" ref={scrolledRef}>
      <div className="header-inner">
        <button type="button" className="icon-btn menu-btn" aria-label="Open menu" onClick={() => openDrawer("menu")}>
          <IconMenu />
        </button>
        <a
          href="#top"
          className="logo-link"
          onClick={(event) => {
            event.preventDefault();
            closeAll();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Logo />
        </a>
        <nav className="nav" aria-label="Primary">
          <a
            href="#edit"
            onClick={(event) => {
              event.preventDefault();
              shopCategory("all");
            }}
          >
            Shop
          </a>
          <a href="#bridal">Bridal</a>
          <a href="#brands">Brands</a>
          <a href="#fit">Fit</a>
          <a href="#visit">The store</a>
        </nav>
        <div className="tools">
          <button type="button" className="icon-btn" aria-label="Search the sample edit" onClick={() => openDrawer("search")}>
            <IconSearch />
          </button>
          <button type="button" className="icon-btn account-btn" aria-label="Account" onClick={() => openDrawer("account")}>
            <IconUser />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={`Wishlist, ${wishlist.length} saved`}
            onClick={() => openDrawer("wishlist")}
          >
            <IconHeart />
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </button>
          <button type="button" className="icon-btn" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`} onClick={() => openDrawer("cart")}>
            <IconBag />
            {count > 0 && <span className="badge">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { shopCategory, openPolicy } = useStore();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo variant="footer" />
          <p className="footer-blurb">
            A premium fashion boutique on the ground floor of Rajratna Arcade, opposite Maninagar Railway Station.
          </p>
        </div>
        <div>
          <h2>Shop</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <button type="button" onClick={() => shopCategory(category.id)}>
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Help</h2>
          <ul>
            <li>
              <a href="#fit">Find your fit</a>
            </li>
            <li>
              <a href={GENERIC_WHATSAPP} target="_blank" rel="noopener noreferrer">
                WhatsApp the store
              </a>
            </li>
            {Object.entries(policies).map(([id, policy]) => (
              <li key={id}>
                <button type="button" onClick={() => openPolicy(id)}>
                  {policy.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            <li>Rajratna Arcade, C/55-55/3</li>
            <li>Maninagar, Ahmedabad 380008</li>
            <li>
              <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                Instagram @heyladies_6
              </a>
            </li>
            <li>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap fineprint">
        <p>© {new Date().getFullYear()} Hey Ladies · Maninagar, Ahmedabad. Sample storefront — checkout is not live.</p>
        <p>Editorial photography from Pexels. Houses we carry: {brands.join(", ")}.</p>
      </div>
    </footer>
  );
}

function DrawerHead({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="drawer-head">
      <h2>{title}</h2>
      <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
        <IconClose />
      </button>
    </div>
  );
}

function CartDrawer() {
  const { cart, setQty, removeLine, closeDrawer, shopCategory } = useStore();
  const ref = useFocusTrap<HTMLElement>(true);
  const lines = cart
    .map((line) => ({ ...line, product: productById(line.id) }))
    .filter((line) => line.product);
  const subtotal = lines.reduce((sum, line) => sum + line.product!.price * line.qty, 0);
  const message = [
    "Hello Hey Ladies, I would like to ask about these pieces from your website preview. Prices are samples:",
    ...lines.map(
      (line) =>
        `• ${line.product!.brand} — ${line.product!.name}, size ${line.size}, qty ${line.qty}, sample price ${inr(line.product!.price)}`,
    ),
    "",
    "Please tell me what is in stock.",
  ].join("\n");

  return (
    <aside className="drawer" role="dialog" aria-modal="true" aria-label="Bag" ref={ref}>
      <DrawerHead title="Your bag" onClose={closeDrawer} />
      <div className="drawer-body">
        {lines.length === 0 ? (
          <div className="empty">
            <p>Your bag is empty.</p>
            <button type="button" className="btn btn-primary" onClick={() => shopCategory("all")}>
              Browse the edit
            </button>
          </div>
        ) : (
          <ul className="lines">
            {lines.map((line) => (
              <li key={`${line.id}-${line.size}`} className="line">
                <Photo src={line.product!.image} alt="" position={line.product!.position} sizes="72px" />
                <div>
                  <p className="card-brand">{line.product!.brand}</p>
                  <h3>{line.product!.name}</h3>
                  <p className="meta">
                    Size {line.size} · {inr(line.product!.price)}
                  </p>
                  <div className="line-actions">
                    <div className="qty" aria-label="Quantity">
                      <button type="button" aria-label="Decrease quantity" onClick={() => setQty(line.id, line.size, line.qty - 1)}>
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => setQty(line.id, line.size, line.qty + 1)}>
                        +
                      </button>
                    </div>
                    <button type="button" className="remove" onClick={() => removeLine(line.id, line.size)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {lines.length > 0 && (
        <div className="drawer-foot">
          <p className="subtotal">
            <span>Sample total</span>
            <strong>{inr(subtotal)}</strong>
          </p>
          <p className="fine">Checkout opens with the full store. Send this list to the boutique and they will confirm stock and price.</p>
          <a className="btn btn-primary btn-block" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">
            Send list on WhatsApp
          </a>
        </div>
      )}
    </aside>
  );
}

function WishlistDrawer() {
  const { wishlist, toggleWish, addToCart, closeDrawer, shopCategory } = useStore();
  const ref = useFocusTrap<HTMLElement>(true);
  const saved = wishlist.map((id) => productById(id)).filter((product) => product !== undefined);

  return (
    <aside className="drawer" role="dialog" aria-modal="true" aria-label="Wishlist" ref={ref}>
      <DrawerHead title="Saved" onClose={closeDrawer} />
      <div className="drawer-body">
        {saved.length === 0 ? (
          <div className="empty">
            <p>Nothing saved yet.</p>
            <button type="button" className="btn btn-primary" onClick={() => shopCategory("all")}>
              Browse the edit
            </button>
          </div>
        ) : (
          <ul className="lines">
            {saved.map((product) => (
              <li key={product.id} className="line">
                <Photo src={product.image} alt="" position={product.position} sizes="72px" />
                <div>
                  <p className="card-brand">{product.brand}</p>
                  <h3>{product.name}</h3>
                  <p className="meta">{inr(product.price)} · Sample</p>
                  <div className="line-actions">
                    <button type="button" className="btn btn-secondary btn-small" onClick={() => addToCart(product.id, product.sizes[0])}>
                      Add
                    </button>
                    <button type="button" className="remove" onClick={() => toggleWish(product.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

function SearchSheet() {
  const { search, setSearch, closeDrawer, openProduct } = useStore();
  const ref = useFocusTrap<HTMLDivElement>(true);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  const query = search.trim().toLowerCase();
  const results =
    query.length === 0
      ? products.filter((product) => product.rails.includes("best"))
      : products.filter((product) =>
          [product.name, product.brand, product.category, product.blurb].join(" ").toLowerCase().includes(query),
        );

  return (
    <div className="sheet-full" role="dialog" aria-modal="true" aria-label="Search" ref={ref}>
      <div className="sheet-bar">
        <p className="eyebrow">Search the sample edit</p>
        <button type="button" className="icon-btn" onClick={closeDrawer} aria-label="Close search">
          <IconClose />
        </button>
      </div>
      <label className="search-label" htmlFor="site-search">
        Search pieces and brands
      </label>
      <input
        id="site-search"
        ref={inputRef}
        className="search-input"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Bras, nightwear, Jockey…"
        autoComplete="off"
      />
      <p className="result-count">{query.length === 0 ? "Often browsed" : `${results.length} found`}</p>
      <ul className="results">
        {results.map((product) => (
          <li key={product.id}>
            <button type="button" className="result-row" onClick={() => openProduct(product.id)}>
              <Photo src={product.image} alt="" position={product.position} sizes="56px" />
              <span>
                <span className="card-brand">
                  {product.brand} · {categoryName(product.category)}
                </span>
                <span className="result-name">{product.name}</span>
              </span>
              <span className="card-price">{inr(product.price)}</span>
            </button>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="empty">Nothing in the sample edit matches that.</p>}
    </div>
  );
}

function AccountDrawer() {
  const { closeDrawer } = useStore();
  const ref = useFocusTrap<HTMLElement>(true);
  return (
    <aside className="drawer" role="dialog" aria-modal="true" aria-label="Account" ref={ref}>
      <DrawerHead title="Account" onClose={closeDrawer} />
      <div className="drawer-body prose">
        <p>A private account arrives with the online store. There is nothing to sign in to on this preview, and no password is asked for.</p>
        <p>For an order, a size, or what is on the shelf today, message the boutique.</p>
        <a className="btn btn-primary btn-block" href={GENERIC_WHATSAPP} target="_blank" rel="noopener noreferrer">
          WhatsApp {PHONE_DISPLAY}
        </a>
        <a className="btn btn-secondary btn-block" href="#visit" onClick={closeDrawer}>
          Visit the store
        </a>
      </div>
    </aside>
  );
}

function MenuSheet() {
  const { closeDrawer, shopCategory, openDrawer } = useStore();
  const ref = useFocusTrap<HTMLDivElement>(true);
  return (
    <div className="sheet-full menu-sheet" role="dialog" aria-modal="true" aria-label="Menu" ref={ref}>
      <div className="sheet-bar">
        <Logo />
        <button type="button" className="icon-btn" onClick={closeDrawer} aria-label="Close menu">
          <IconClose />
        </button>
      </div>
      <ul className="menu-list">
        <li>
          <button type="button" onClick={() => shopCategory("all")}>
            Shop
          </button>
        </li>
        <li>
          <a href="#bridal" onClick={closeDrawer}>
            Bridal
          </a>
        </li>
        <li>
          <button type="button" onClick={() => shopCategory("nightwear")}>
            Nightwear
          </button>
        </li>
        <li>
          <a href="#brands" onClick={closeDrawer}>
            Brands
          </a>
        </li>
        <li>
          <a href="#fit" onClick={closeDrawer}>
            Fit guide
          </a>
        </li>
        <li>
          <a href="#visit" onClick={closeDrawer}>
            The store
          </a>
        </li>
        <li>
          <button type="button" onClick={() => openDrawer("account")}>
            Account
          </button>
        </li>
      </ul>
      <div className="menu-foot">
        <a href={GENERIC_WHATSAPP} target="_blank" rel="noopener noreferrer">
          WhatsApp {PHONE_DISPLAY}
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <IconInstagram /> @heyladies_6
        </a>
      </div>
    </div>
  );
}

function ProductModal() {
  const { productId, closeProduct, addToCart, toggleWish, wishlist } = useStore();
  const product = productId ? productById(productId) : undefined;
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const ref = useFocusTrap<HTMLDivElement>(Boolean(product));

  useEffect(() => {
    if (product) setSize(product.sizes[0]);
  }, [product]);

  if (!product) return null;
  const wished = wishlist.includes(product.id);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="product-title" ref={ref}>
      <button type="button" className="icon-btn modal-close" onClick={closeProduct} aria-label="Close">
        <IconClose />
      </button>
      <div className="modal-grid">
        <div className="modal-photo">
          <Photo src={product.image} alt="" position={product.position} sizes="(max-width: 800px) 100vw, 460px" />
        </div>
        <div className="modal-copy">
          <p className="card-brand">
            {product.brand} · {categoryName(product.category)} · Sample
          </p>
          <h2 id="product-title">{product.name}</h2>
          <p className="modal-price">{inr(product.price)}</p>
          <p>{product.blurb}</p>
          <p className="fine">Sample piece and price. The boutique confirms stock, size and colour on WhatsApp.</p>
          <fieldset className="sizes">
            <legend>Size</legend>
            <div className="size-list">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={size === option}
                  onClick={() => setSize(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="modal-actions">
            <button type="button" className="btn btn-primary" onClick={() => addToCart(product.id, size)}>
              Add to bag
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              aria-pressed={wished}
              onClick={() => toggleWish(product.id)}
            >
              <IconHeart filled={wished} size={16} />
              {wished ? "Saved" : "Save"}
            </button>
          </div>
          <a
            className="text-link"
            href={whatsappHref(
              `Hello Hey Ladies, I would like to ask about this piece from your website preview:\n${product.brand} — ${product.name}\nSize: ${size}\nSample price: ${inr(product.price)}\nPlease tell me if it is in stock.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ask on WhatsApp about this piece
          </a>
        </div>
      </div>
    </div>
  );
}

function PolicyModal() {
  const { policy, closeAll } = useStore();
  const ref = useFocusTrap<HTMLDivElement>(Boolean(policy));
  if (!policy || !policies[policy]) return null;
  const entry = policies[policy];
  return (
    <div className="modal policy-modal" role="dialog" aria-modal="true" aria-labelledby="policy-title" ref={ref}>
      <button type="button" className="icon-btn modal-close" onClick={closeAll} aria-label="Close">
        <IconClose />
      </button>
      <p className="eyebrow">Placeholder</p>
      <h2 id="policy-title">{entry.title}</h2>
      {entry.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <a className="btn btn-primary" href={GENERIC_WHATSAPP} target="_blank" rel="noopener noreferrer">
        Message the store
      </a>
    </div>
  );
}

export function Overlays() {
  const { drawer, policy, productId, closeAll, count, wishlist } = useStore();
  const open = drawer !== null || policy !== null || productId !== null;
  return (
    <>
      {open && <div className="scrim" onClick={closeAll} />}
      {drawer === "cart" && <CartDrawer />}
      {drawer === "wishlist" && <WishlistDrawer />}
      {drawer === "search" && <SearchSheet />}
      {drawer === "account" && <AccountDrawer />}
      {drawer === "menu" && <MenuSheet />}
      {productId && <ProductModal />}
      {policy && <PolicyModal />}
      <p className="sr-only" aria-live="polite">
        {count} in bag, {wishlist.length} saved
      </p>
    </>
  );
}

export function RatingLink() {
  return (
    <a className="hero-rating" href="https://www.google.com/maps?cid=15712466627534263157" target="_blank" rel="noopener noreferrer">
      <Stars />
      <span>4.6 on Google · 28 reviews</span>
    </a>
  );
}
