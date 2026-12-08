"use client";

import { useEffect, useRef, useState } from "react";
import {
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  brands,
  categories,
  moodShots,
  products,
  reviewThemes,
  whatsappHref,
} from "@/lib/data";
import { useStore } from "@/lib/store";
import { Photo, ProductCard, Stars } from "./catalog";
import { IconChevron, IconInstagram } from "./icons";
import { RatingLink } from "./chrome";
import { useClock } from "./use-clock";

const ASK_SIZE = whatsappHref(
  "Hello Hey Ladies, I would like help with a size. I usually wear: ",
);

function Rail({
  id,
  eyebrow,
  title,
  note,
  items,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  note?: string;
  items: typeof products;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  return (
    <section className="section" id={id}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            {note ? <p className="section-note">{note}</p> : null}
          </div>
          <div className="rail-nav">
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scroller.current?.scrollBy({ left: -340, behavior: "smooth" })}
            >
              <IconChevron direction="left" />
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scroller.current?.scrollBy({ left: 340, behavior: "smooth" })}
            >
              <IconChevron direction="right" />
            </button>
          </div>
        </div>
        <div className="rail" ref={scroller}>
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  const clock = useClock();
  const { shopCategory } = useStore();
  const status = !clock ? "Open late in Maninagar" : clock.isOpen ? `Open until ${clock.closeLabel}` : "Opens 10:00 AM IST";

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Design meets desires</p>
        <h1>
          Beautiful, <em>close to the skin.</em>
        </h1>
        <p className="lede">
          Lingerie, nightwear, hair accessories and cosmetics from our boutique in Rajratna Arcade, Maninagar —
          delivered across India.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => shopCategory("all")}>
            Shop the edit
          </button>
          <a className="btn btn-secondary" href={whatsappHref("Hello Hey Ladies, I would like to place an order.")} target="_blank" rel="noopener noreferrer">
            Order on WhatsApp
          </a>
        </div>
        <ul className="hero-meta">
          <li>From ₹199</li>
          <li>PAN-India delivery</li>
          <li>{status}</li>
        </ul>
        <RatingLink />
      </div>
      <div className="hero-media">
        <Photo
          src="/images/hero-robe.jpg"
          alt="Editorial photograph of a woman in a white robe, seen through sheer curtains. Not a picture of boutique stock."
          priority
          position="72% 30%"
          sizes="(max-width: 960px) 100vw, 52vw"
        />
        <p className="hero-caption">Maninagar · since 2019</p>
      </div>
    </section>
  );
}

export function Categories() {
  const { shopCategory } = useStore();
  return (
    <section className="section" id="categories" aria-labelledby="categories-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">The wardrobe</p>
            <h2 id="categories-title">Shop by category</h2>
          </div>
          <p className="section-note">Nine ways into the boutique. Pieces in the preview start at ₹199.</p>
        </div>
        <div className="bento">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`bento-card bento-${category.id}`}
              onClick={() => shopCategory(category.id)}
            >
              <Photo src={category.image} alt="" position={category.position} sizes="(max-width: 900px) 100vw, 30vw" />
              <span className="bento-label">
                <span className="bento-name">{category.name}</span>
                <span className="bento-line">{category.line}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Bestsellers() {
  return (
    <Rail
      eyebrow="Most loved"
      title="Bestsellers"
      note="Sample pieces, chosen to show the range. Ask us what is actually on the shelf."
      items={products.filter((product) => product.rails.includes("best"))}
    />
  );
}

export function QuoteBand() {
  return (
    <section className="quote-band" aria-label="Brand line">
      <div className="quote-media">
        <Photo
          src="/images/rose-satin.jpg"
          alt="Lengths of dusty-rose satin, folded in soft light."
          sizes="(max-width: 900px) 100vw, 55vw"
        />
      </div>
      <blockquote>
        <p>Design meets desires.</p>
        <footer>The line on our mark. A Maninagar boutique, open since 2019.</footer>
      </blockquote>
    </section>
  );
}

export function Edit() {
  const { category, setCategory } = useStore();
  const shown = products.filter((product) => category === "all" || product.category === category);
  return (
    <section className="section" id="edit" aria-labelledby="edit-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Sample edit</p>
            <h2 id="edit-title">Pieces to browse</h2>
          </div>
        </div>
        <p className="sample-banner">
          Names and prices here are placeholders, so the storefront has a shape. They are not live inventory. Message the
          boutique for what is in stock today.
        </p>
        <div className="chips" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            All
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p className="result-count">
          {shown.length} sample {shown.length === 1 ? "piece" : "pieces"}
        </p>
        {shown.length === 0 ? (
          <p className="empty">Nothing in this sample edit.</p>
        ) : (
          <div className="grid">
            {shown.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Bridal() {
  const { shopCategory } = useStore();
  const items = products.filter((product) => product.rails.includes("bridal"));
  return (
    <section className="bridal" id="bridal" aria-labelledby="bridal-title">
      <div className="bridal-grid">
        <div className="bridal-copy">
          <p className="eyebrow">The trousseau edit</p>
          <h2 id="bridal-title">For the nights that begin a chapter.</h2>
          <p>
            Satin, lace and quiet glamour — bridal and honeymoon nightwear, chosen in the boutique and sent across
            India.
          </p>
          <button type="button" className="btn btn-light" onClick={() => shopCategory("bridal")}>
            View the bridal samples
          </button>
        </div>
        <div className="bridal-media">
          <Photo
            src="/images/bridal-gown.jpg"
            alt="Editorial portrait of a woman in a white gown, framed from the knee up. Not a catalogue photograph."
            position="center 15%"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </div>
      <div className="wrap bridal-products">
        <div className="rail">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewArrivals() {
  return (
    <Rail
      id="new"
      eyebrow="Just in"
      title="New in the preview"
      note="A sample of nightwear, lounge and plush. Styles on the rail change with the season."
      items={products.filter((product) => product.rails.includes("new"))}
    />
  );
}

export function Brands() {
  return (
    <section className="section brands" id="brands" aria-labelledby="brands-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">The houses</p>
            <h2 id="brands-title">Brands we carry</h2>
          </div>
          <p className="section-note">
            Innerwear from these houses, plus nightwear, hair accessories and cosmetics. Sample cards above do not list
            every style.
          </p>
        </div>
        <ul className="brand-row">
          {brands.map((brand) => (
            <li key={brand}>{brand}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Fit() {
  return (
    <section className="section fit" id="fit" aria-labelledby="fit-title">
      <div className="wrap">
        <p className="eyebrow">Find your fit</p>
        <h2 id="fit-title">How it should feel.</h2>
        <p className="section-note fit-intro">
          Band, cup, and the letters we mark on sleep sets. This is general guidance, not a measurement chart, and it
          does not replace trying a piece in the store.
        </p>
        <ol className="fit-steps">
          <li>
            <span>01</span>
            <h3>The band</h3>
            <p>
              The band does most of the support. It should sit level and feel firm. If a bra rides up at the back, a
              smaller band and a larger cup is often the kinder change.
            </p>
          </li>
          <li>
            <span>02</span>
            <h3>The cup</h3>
            <p>
              A good cup holds you without gaping or spilling. The same letter can feel different from Enamor to Jockey
              to Van Heusen, so the size you already love is the best clue.
            </p>
          </li>
          <li>
            <span>03</span>
            <h3>Sleep and lounge</h3>
            <p>
              Nightwear, lounge and plush pieces are often marked M, L and XL. Between sizes, choose the one you can
              breathe in, and write to us if you are unsure.
            </p>
          </li>
        </ol>
        <a className="btn btn-primary" href={ASK_SIZE} target="_blank" rel="noopener noreferrer">
          Ask about your size
        </a>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section className="section story" id="story" aria-labelledby="story-title">
      <div className="wrap story-grid">
        <div className="story-media">
          <Photo
            src="/images/story-ivory.jpg"
            alt="Editorial photograph of a woman in an ivory satin dress, standing in a bright room."
            position="center 18%"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div>
          <p className="eyebrow">Since 2019</p>
          <h2 id="story-title">A premium boutique in Maninagar.</h2>
          <p>
            Hey Ladies is a premium fashion boutique on the ground floor of Rajratna Arcade, opposite Maninagar Railway
            Station. Since 2019 the shelves have held innerwear from Jockey, Enamor, Van Heusen, Nykaa, Sherry, Trylo,
            Scan, Body Care, Juliet, Red Rose and Alies Hosiery, together with nightwear and sleepwear, hair accessories
            and cosmetics.
          </p>
          <p>
            People come from across Ahmedabad for the collection and the comfort. We deliver across India, and orders
            are welcome on WhatsApp.
          </p>
          <ul className="stats">
            <li>
              <strong>4.6</strong>
              <span>Google rating</span>
            </li>
            <li>
              <strong>28</strong>
              <span>public reviews</span>
            </li>
            <li>
              <strong>2019</strong>
              <span>boutique opened</span>
            </li>
            <li>
              <strong>India</strong>
              <span>delivery</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap review-layout">
        <div>
          <p className="eyebrow">From the neighbourhood</p>
          <h2 id="reviews-title">What customers mention</h2>
          <p className="rating-line">
            <Stars />
            <span>4.6 from 28 Google reviews</span>
          </p>
          <p className="section-note">
            The lines below are written for this page from public review themes. They are not verbatim quotes, and they
            are not attributed to a named person.
          </p>
          <a className="text-link" href="https://www.google.com/maps?cid=15712466627534263157" target="_blank" rel="noopener noreferrer">
            Read the reviews on Google
          </a>
        </div>
        <div className="review-grid">
          {reviewThemes.map((review) => (
            <blockquote className="quote-card" key={review.theme}>
              <p>{review.text}</p>
              <footer>
                Placeholder · {review.theme}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Instagram() {
  return (
    <section className="section instagram" aria-labelledby="ig-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">@heyladies_6</p>
            <h2 id="ig-title">A mood, then the real feed</h2>
          </div>
          <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <IconInstagram /> Follow on Instagram
          </a>
        </div>
        <div className="ig">
          {moodShots.map((shot) => (
            <a key={shot.src} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Hey Ladies on Instagram">
              <Photo src={shot.src} alt={shot.alt} sizes="(max-width: 800px) 33vw, 16vw" />
            </a>
          ))}
        </div>
        <p className="section-note ig-note">
          These are editorial mood photographs, not screenshots of the Instagram feed. The live edit is on @heyladies_6.
        </p>
      </div>
    </section>
  );
}

export function Visit() {
  const clock = useClock();
  return (
    <section className="section visit" id="visit" aria-labelledby="visit-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Maninagar</p>
            <h2 id="visit-title">Visit the boutique</h2>
          </div>
          <p className="section-note">Ground floor, opposite Maninagar Railway Station Road. Come in, or write first.</p>
        </div>
        <div className="visit-grid">
          <div className="panel">
            <h3>Rajratna Arcade</h3>
            <address>
              Ground floor, C/55-55/3
              <br />
              Opp. Maninagar Railway Station Road
              <br />
              Maninagar, Ahmedabad
              <br />
              Gujarat 380008
            </address>
            <p className="fine">Plus code XJX6+38 · Listed as LGBTQ+ friendly</p>
            <p>
              When you visit, you can ask for a special 10% discount on brands — as the boutique notes on its Google
              listing.
            </p>
            <div className="visit-actions">
              <a className="btn btn-primary" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
              <a
                className="btn btn-secondary"
                href={whatsappHref("Hello Hey Ladies, I would like to visit or place an order.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {PHONE_DISPLAY}
              </a>
              <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`}>
                Call the store
              </a>
            </div>
          </div>
          <div className="panel">
            <h3>Hours</h3>
            <p className="fine">India Standard Time.</p>
            <ul className="hours">
              <li className={clock && !clock.weekend ? "is-today" : undefined}>
                <span>Monday – Friday</span>
                <span>10:00 AM – 9:30 PM</span>
              </li>
              <li className={clock?.weekend ? "is-today" : undefined}>
                <span>Saturday – Sunday</span>
                <span>10:00 AM – 10:00 PM</span>
              </li>
            </ul>
            <p className="hours-status">
              {clock == null
                ? "Hours above are the weekly pattern."
                : clock.isOpen
                  ? `Open now, until ${clock.closeLabel} IST.`
                  : "Closed now. Opens at 10:00 AM IST."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "bad">("idle");

  useEffect(() => {
    if (localStorage.getItem("heyladies-note")) setStatus("ok");
  }, []);

  return (
    <section className="newsletter" aria-labelledby="news-title">
      <div className="wrap news-grid">
        <div>
          <p className="eyebrow">A quiet note</p>
          <h2 id="news-title">New edits, bridal drops, store hours.</h2>
          <p>No daily noise. The list itself begins when the online store does. Until then, your address stays in this browser.</p>
        </div>
        {status === "ok" ? (
          <p className="news-ok" role="status">
            Noted on this device. We’ll write when the list is live.
          </p>
        ) : (
          <form
            className="news-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setStatus("bad");
                return;
              }
              localStorage.setItem("heyladies-note", email);
              setStatus("ok");
            }}
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === "bad") setStatus("idle");
              }}
              required
            />
            <button type="submit" className="btn btn-primary">
              Keep me posted
            </button>
            {status === "bad" ? <p className="form-error">Enter a valid email address.</p> : null}
          </form>
        )}
      </div>
    </section>
  );
}
