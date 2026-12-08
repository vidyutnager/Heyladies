"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { products } from "./data";

export type Drawer = "cart" | "wishlist" | "search" | "account" | "menu" | null;
export type CartLine = { id: string; size: string; qty: number };

type StoreValue = {
  cart: CartLine[];
  wishlist: string[];
  drawer: Drawer;
  policy: string | null;
  productId: string | null;
  category: string;
  search: string;
  count: number;
  openDrawer: (drawer: Drawer) => void;
  closeDrawer: () => void;
  closeAll: () => void;
  setCategory: (id: string) => void;
  shopCategory: (id: string) => void;
  setSearch: (query: string) => void;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  addToCart: (id: string, size: string) => void;
  setQty: (id: string, size: string, qty: number) => void;
  removeLine: (id: string, size: string) => void;
  toggleWish: (id: string) => void;
  openPolicy: (id: string) => void;
};

const KEY = "heyladies-store";
const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [policy, setPolicy] = useState<string | null>(null);
  const [productId, setProductId] = useState<string | null>(null);
  const [category, setCategoryState] = useState("all");
  const [search, setSearch] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw) as { cart?: CartLine[]; wishlist?: string[] };
        if (Array.isArray(data.cart)) {
          setCart(
            data.cart.filter(
              (line) =>
                products.some((product) => product.id === line.id) &&
                typeof line.size === "string" &&
                typeof line.qty === "number" &&
                line.qty > 0 &&
                line.qty <= 8,
            ),
          );
        }
        if (Array.isArray(data.wishlist)) {
          setWishlist(data.wishlist.filter((id) => products.some((product) => product.id === id)));
        }
      }
    } catch {
      /* Ignore unreadable storage. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
  }, [cart, wishlist, ready]);

  useEffect(() => {
    const locked = drawer !== null || policy !== null || productId !== null;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer, policy, productId]);

  const closeAll = useCallback(() => {
    setDrawer(null);
    setPolicy(null);
    setProductId(null);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  const openDrawer = useCallback((next: Drawer) => {
    setProductId(null);
    setPolicy(null);
    setDrawer(next);
  }, []);

  const closeDrawer = useCallback(() => setDrawer(null), []);

  const setCategory = useCallback((id: string) => setCategoryState(id), []);

  const shopCategory = useCallback((id: string) => {
    setCategoryState(id);
    setDrawer(null);
    setProductId(null);
    setPolicy(null);
    requestAnimationFrame(() => {
      document.getElementById("edit")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const openProduct = useCallback((id: string) => {
    setDrawer(null);
    setPolicy(null);
    setProductId(id);
  }, []);

  const closeProduct = useCallback(() => setProductId(null), []);

  const addToCart = useCallback((id: string, size: string) => {
    setCart((current) => {
      const index = current.findIndex((line) => line.id === id && line.size === size);
      if (index >= 0) {
        const next = current.slice();
        next[index] = { ...next[index], qty: Math.min(8, next[index].qty + 1) };
        return next;
      }
      return [...current, { id, size, qty: 1 }];
    });
    setProductId(null);
    setPolicy(null);
    setDrawer("cart");
  }, []);

  const setQty = useCallback((id: string, size: string, qty: number) => {
    setCart((current) => {
      if (qty <= 0) return current.filter((line) => !(line.id === id && line.size === size));
      return current.map((line) =>
        line.id === id && line.size === size ? { ...line, qty: Math.min(8, qty) } : line,
      );
    });
  }, []);

  const removeLine = useCallback((id: string, size: string) => {
    setCart((current) => current.filter((line) => !(line.id === id && line.size === size)));
  }, []);

  const toggleWish = useCallback((id: string) => {
    setWishlist((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }, []);

  const openPolicy = useCallback((id: string) => {
    setDrawer(null);
    setProductId(null);
    setPolicy(id);
  }, []);

  const count = cart.reduce((total, line) => total + line.qty, 0);

  const value = useMemo<StoreValue>(
    () => ({
      cart,
      wishlist,
      drawer,
      policy,
      productId,
      category,
      search,
      count,
      openDrawer,
      closeDrawer,
      closeAll,
      setCategory,
      shopCategory,
      setSearch,
      openProduct,
      closeProduct,
      addToCart,
      setQty,
      removeLine,
      toggleWish,
      openPolicy,
    }),
    [
      cart,
      wishlist,
      drawer,
      policy,
      productId,
      category,
      search,
      count,
      openDrawer,
      closeDrawer,
      closeAll,
      setCategory,
      shopCategory,
      openProduct,
      closeProduct,
      addToCart,
      setQty,
      removeLine,
      toggleWish,
      openPolicy,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}
