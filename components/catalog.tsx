"use client";

import Image from "next/image";
import type { Product } from "@/lib/data";
import { inr } from "@/lib/data";
import { useStore } from "@/lib/store";
import { IconBag, IconHeart } from "./icons";

function withBasePath(src: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!basePath || !src.startsWith("/") || src.startsWith("//")) return src;
  if (src === basePath || src.startsWith(`${basePath}/`)) return src;
  return `${basePath}${src}`;
}

export function Photo({
  src,
  alt,
  priority = false,
  position = "center",
  sizes,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  position?: string;
  sizes: string;
}) {
  return (
    <span className="photo">
      <Image src={withBasePath(src)} alt={alt} fill priority={priority} sizes={sizes} style={{ objectPosition: position }} />
    </span>
  );
}

export function Stars({ value = 4.6 }: { value?: number }) {
  const width = `${(value / 5) * 100}%`;
  return (
    <span className="stars" aria-hidden="true">
      <span className="stars-base">★★★★★</span>
      <span className="stars-fill" style={{ width }}>
        ★★★★★
      </span>
    </span>
  );
}

export function Logo({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <span className={variant === "footer" ? "logo on-dark" : "logo"}>
      <svg className="logo-mark" viewBox="0 0 48 64" aria-hidden="true">
        <path d="M7 20c5.5-9 28.5-9 34 0" />
        <path d="M13.5 20c1.2-5.2 5.6-8.2 10.5-8.2S33.3 14.8 34.5 20" />
        <circle cx="24" cy="23.2" r="3.1" />
        <path d="M24 26.6c-.6 4.4-4 6.6-8 8.6-3.6 1.8-5.4 5-4.8 9.4.7 5 3.6 8 5.2 13.2" />
        <path d="M24 26.6c.7 5.2 5.2 7.4 8.4 11.6 2.2 2.8 2 7.2-1 11" />
        <path d="M15.2 58.2c7.2 5.6 18.4 6.4 28.2 1.6" />
      </svg>
      <span className="logo-text">
        <span className="logo-word">Hey Ladies</span>
        <span className="logo-tag">Design meets desires</span>
      </span>
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { openProduct, addToCart, toggleWish, wishlist } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <article className="card">
      <div className="card-media">
        <button
          type="button"
          className="card-open"
          onClick={() => openProduct(product.id)}
          aria-label={`View sample: ${product.brand} ${product.name}`}
        >
          <Photo
            src={product.image}
            alt=""
            position={product.position}
            sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 280px"
          />
        </button>
        <span className="sample-pill">Sample</span>
        <div className="card-actions">
          <button type="button" className="add-btn" onClick={() => addToCart(product.id, product.sizes[0])}>
            <IconBag size={16} />
            Add
          </button>
          <button
            type="button"
            className={wished ? "wish-btn on" : "wish-btn"}
            aria-pressed={wished}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
            onClick={() => toggleWish(product.id)}
          >
            <IconHeart filled={wished} size={16} />
          </button>
        </div>
      </div>
      <div className="card-body">
        <p className="card-brand">{product.brand}</p>
        <h3 className="card-name">
          <button type="button" onClick={() => openProduct(product.id)}>
            {product.name}
          </button>
        </h3>
        <p className="card-price">{inr(product.price)}</p>
      </div>
    </article>
  );
}
