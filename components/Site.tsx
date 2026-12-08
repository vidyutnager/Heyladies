"use client";

import { Announcement, Footer, Header, Overlays } from "./chrome";
import {
  Bestsellers,
  Brands,
  Bridal,
  Categories,
  Edit,
  Fit,
  Hero,
  Instagram,
  NewArrivals,
  Newsletter,
  QuoteBand,
  Reviews,
  Story,
  Visit,
} from "./sections";

export function Site() {
  return (
    <div id="top">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Announcement />
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Categories />
        <Bestsellers />
        <QuoteBand />
        <Edit />
        <Bridal />
        <NewArrivals />
        <Brands />
        <Fit />
        <Story />
        <Reviews />
        <Instagram />
        <Visit />
        <Newsletter />
      </main>
      <Footer />
      <Overlays />
    </div>
  );
}
