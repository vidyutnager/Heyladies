export const PHONE_DISPLAY = "+91 63588 14568";
export const PHONE_TEL = "+916358814568";
export const WHATSAPP_NUMBER = "916358814568";
export const MAPS_URL = "https://www.google.com/maps?cid=15712466627534263157";
export const INSTAGRAM_URL = "https://www.instagram.com/heyladies_6/";

export const categories = [
  {
    id: "bras",
    name: "Bras",
    line: "Smooth, seamfree, soft cup",
    image: "/images/lace-neckline.jpg",
    position: "center 18%",
  },
  {
    id: "panties",
    name: "Panties",
    line: "Cotton comfort, from ₹199",
    image: "/images/blush-fold.jpg",
    position: "center",
  },
  {
    id: "shapewear",
    name: "Shapewear",
    line: "Light, smoothing layers",
    image: "/images/rose-satin.jpg",
    position: "65% 40%",
  },
  {
    id: "nightwear",
    name: "Nightwear",
    line: "Satin sets and sleep dresses",
    image: "/images/pajama-flatlay.jpg",
    position: "center",
  },
  {
    id: "loungewear",
    name: "Loungewear",
    line: "Soft knits for slow mornings",
    image: "/images/knit-stack.jpg",
    position: "center",
  },
  {
    id: "bridal",
    name: "Bridal",
    line: "Trousseau and honeymoon",
    image: "/images/bridal-gown.jpg",
    position: "center 42%",
  },
  {
    id: "plush",
    name: "Plush sets",
    line: "Soft textures, kept pretty",
    image: "/images/plush.jpg",
    position: "center",
  },
  {
    id: "hair",
    name: "Hair",
    line: "Pins and a little shine",
    image: "/images/pearls.jpg",
    position: "center",
  },
  {
    id: "cosmetics",
    name: "Cosmetics",
    line: "Colour, quietly done",
    image: "/images/lipsticks.jpg",
    position: "center",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: CategoryId;
  image: string;
  position: string;
  blurb: string;
  rails: Array<"best" | "new" | "bridal">;
  sizes: string[];
};

const BRA = ["32B", "34B", "34C", "36B", "36C", "38C"];
const APPAREL = ["M", "L", "XL"];
const ONE = ["One size"];

/** Sample catalogue only. Names and prices are placeholders, not live stock. */
export const products: Product[] = [
  {
    id: "enamor-smooth-bra",
    name: "Smooth Everyday Bra",
    brand: "Enamor",
    price: 799,
    category: "bras",
    image: "/images/lace-neckline.jpg",
    position: "center 22%",
    blurb: "A sample of the smooth everyday bras this house is known for.",
    rails: ["best"],
    sizes: BRA,
  },
  {
    id: "vh-seamfree-bra",
    name: "Seamfree T-shirt Bra",
    brand: "Van Heusen",
    price: 1099,
    category: "bras",
    image: "/images/rose-satin.jpg",
    position: "40% 45%",
    blurb: "A sample seamfree style, the kind that sits quietly under clothes.",
    rails: ["best"],
    sizes: BRA,
  },
  {
    id: "nykaa-soft-bra",
    name: "Soft Cup Bra",
    brand: "Nykaa",
    price: 649,
    category: "bras",
    image: "/images/lace-veil.jpg",
    position: "center",
    blurb: "A sample soft-cup bra. Ask which Nykaa styles are in the drawer today.",
    rails: ["new"],
    sizes: BRA,
  },
  {
    id: "sherry-shape-slip",
    name: "Light Shape Slip",
    brand: "Sherry",
    price: 899,
    category: "shapewear",
    image: "/images/white-mesh.jpg",
    position: "center",
    blurb: "A sample light shape layer. A feeling of the category, not a fit promise.",
    rails: ["best"],
    sizes: APPAREL,
  },
  {
    id: "jockey-cotton-brief",
    name: "Cotton Comfort Brief",
    brand: "Jockey",
    price: 349,
    category: "panties",
    image: "/images/blush-fold.jpg",
    position: "center",
    blurb: "A sample of the cotton comfort briefs customers come back for.",
    rails: ["best"],
    sizes: APPAREL,
  },
  {
    id: "alies-cotton-brief",
    name: "Cotton Brief",
    brand: "Alies Hosiery",
    price: 199,
    category: "panties",
    image: "/images/lace-flowers.jpg",
    position: "center",
    blurb: "A sample at the from-₹199 price called out in the boutique.",
    rails: [],
    sizes: APPAREL,
  },
  {
    id: "juliet-satin-set",
    name: "Satin Cami & Short Set",
    brand: "Juliet",
    price: 1499,
    category: "nightwear",
    image: "/images/pink-silk.jpg",
    position: "center",
    blurb: "A sample satin set for sleep. Colourways change with the shelf.",
    rails: ["best"],
    sizes: APPAREL,
  },
  {
    id: "redrose-floral-set",
    name: "Floral Sleep Set",
    brand: "Red Rose",
    price: 1299,
    category: "nightwear",
    image: "/images/pajama-flatlay.jpg",
    position: "center",
    blurb: "A sample floral sleep set, in the spirit of the nightwear on the rails.",
    rails: ["new"],
    sizes: APPAREL,
  },
  {
    id: "house-ivory-robe",
    name: "Ivory Wrap Robe",
    brand: "Hey Ladies",
    price: 1899,
    category: "bridal",
    image: "/images/hero-robe.jpg",
    position: "68% 28%",
    blurb: "A sample bridal robe. Lace and length depend on what is in store.",
    rails: ["best", "bridal"],
    sizes: APPAREL,
  },
  {
    id: "house-satin-slip",
    name: "Honeymoon Satin Slip",
    brand: "Hey Ladies",
    price: 2199,
    category: "bridal",
    image: "/images/satin-hanger.jpg",
    position: "center",
    blurb: "A sample satin slip for the trousseau edit.",
    rails: ["new", "bridal"],
    sizes: APPAREL,
  },
  {
    id: "house-lace-wrap",
    name: "Lace Wrap",
    brand: "Hey Ladies",
    price: 2499,
    category: "bridal",
    image: "/images/lace-hand.jpg",
    position: "center",
    blurb: "A sample lace layer for weddings and the days after.",
    rails: ["bridal"],
    sizes: APPAREL,
  },
  {
    id: "bodycare-knit-set",
    name: "Cloud Knit Set",
    brand: "Body Care",
    price: 1599,
    category: "loungewear",
    image: "/images/knit-stack.jpg",
    position: "center",
    blurb: "A sample lounge set. The photograph is knitwear, standing in for the category.",
    rails: ["new"],
    sizes: APPAREL,
  },
  {
    id: "house-plush-set",
    name: "Plush Teddy Set",
    brand: "Hey Ladies",
    price: 1199,
    category: "plush",
    image: "/images/plush.jpg",
    position: "center",
    blurb: "A sample plush set. The photograph shows the texture, not a specific style.",
    rails: ["new"],
    sizes: APPAREL,
  },
  {
    id: "house-pearl-pins",
    name: "Pearl Hair Pins",
    brand: "Hey Ladies",
    price: 449,
    category: "hair",
    image: "/images/pearls.jpg",
    position: "center",
    blurb: "A sample of the small hair pieces kept by the counter.",
    rails: [],
    sizes: ONE,
  },
  {
    id: "house-blush-tint",
    name: "Blush Lip Tint",
    brand: "Hey Ladies",
    price: 399,
    category: "cosmetics",
    image: "/images/lipsticks.jpg",
    position: "center",
    blurb: "A sample lip tint. Shades in store will differ.",
    rails: [],
    sizes: ONE,
  },
];

export const brands = [
  "Jockey",
  "Enamor",
  "Van Heusen",
  "Nykaa",
  "Sherry",
  "Trylo",
  "Scan",
  "Body Care",
  "Juliet",
  "Red Rose",
  "Alies Hosiery",
];

export const reviewThemes = [
  {
    text: "A wide collection — accessories, night dresses and the rest of it.",
    theme: "Collection, including accessories and nightwear",
  },
  {
    text: "Good quality, and comfortable intimate wear.",
    theme: "Quality and comfort",
  },
  {
    text: "One of the best premium stores in Maninagar.",
    theme: "A premium store in the neighbourhood",
  },
];

export const moodShots = [
  { src: "/images/pink-silk.jpg", alt: "Folds of pink silk." },
  { src: "/images/lace-hand.jpg", alt: "A hand resting on embroidered white lace." },
  { src: "/images/pajama-flatlay.jpg", alt: "A blush satin camisole and floral shorts laid with flowers." },
  { src: "/images/pearls.jpg", alt: "Pearl pins and a crystal strand in window light." },
  { src: "/images/plush.jpg", alt: "Blush plush fabric gathered into a soft knot." },
  { src: "/images/lipsticks.jpg", alt: "Lip colours arranged on a blush ground." },
];

export const policies: Record<string, { title: string; paragraphs: string[] }> = {
  shipping: {
    title: "Shipping",
    paragraphs: [
      "A full shipping policy will be published before online checkout opens.",
      "The boutique delivers across India. Message the store on WhatsApp and they will confirm how an order can reach you.",
    ],
  },
  returns: {
    title: "Returns",
    paragraphs: [
      "A returns policy will be published before online checkout opens.",
      "Please ask the store about exchanges before you buy. This preview does not state a returns rule.",
    ],
  },
  privacy: {
    title: "Privacy",
    paragraphs: [
      "A privacy policy will be published with the online store.",
      "This preview keeps your bag, wishlist and newsletter note only in this browser. Nothing you type here is sent to a server.",
    ],
  },
  terms: {
    title: "Terms",
    paragraphs: [
      "Terms of sale will be published before online checkout opens.",
      "Pieces and prices on this page are samples for the layout. They are not an offer to sell.",
    ],
  },
};

export function inr(amount: number) {
  const formatted = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);
  return `₹${formatted}`;
}

export function whatsappHref(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function productById(id: string) {
  return products.find((product) => product.id === id);
}

export function categoryName(id: string) {
  return categories.find((category) => category.id === id)?.name ?? id;
}

export function storeClock(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );
  const weekday = parts.weekday ?? "Mon";
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const weekend = weekday === "Sat" || weekday === "Sun";
  const open = 10 * 60;
  const close = weekend ? 22 * 60 : 21 * 60 + 30;
  return {
    isOpen: minutes >= open && minutes < close,
    weekend,
    closeLabel: weekend ? "10:00 PM" : "9:30 PM",
    weekday,
  };
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Hey Ladies",
  description:
    "Premium fashion boutique in Maninagar, Ahmedabad, for ladies innerwear, nightwear, hair accessories and cosmetics.",
  telephone: PHONE_TEL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ground floor, Rajratna Arcade, C/55-55/3, opp. Maninagar Railway Station Road",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380008",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "28",
    bestRating: "5",
  },
  hasMap: MAPS_URL,
  sameAs: [INSTAGRAM_URL],
};
