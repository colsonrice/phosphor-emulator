import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/// Facts every generated page shares. One place, so a change of App Store
/// id or domain is one edit and not a search across two hundred files.

export const site = {
  origin: "https://phosphoremulator.com",
  name: "Phosphor Emulator",
  shortName: "Phosphor",
  publisher: "SquatchCraft LLC",
  publisherUrl: "https://www.squatchcraft.com/",
  appId: "6759676286",
  appStoreUrl: "https://apps.apple.com/us/app/phosphor-emulator/id6759676286",
  socialImage: "/assets/og/phosphor-card.jpg",
  icon: "/assets/phosphor/app-icon-96.webp",
  /// The date the editorial pages were last reviewed against the shipping
  /// app. A page may carry its own `updated`; this is the floor.
  updated: "2026-12-10",
};

/// Header navigation and footer columns live in navigation.json so the React
/// home page (which cannot import this module) reads the same lists. Every
/// generated page links to every page named in the footer, which is what
/// lets a crawler reach the whole site from any entry point.
const navigation = JSON.parse(readFileSync(resolve(import.meta.dirname, "navigation.json"), "utf8"));

export const nav = navigation.nav;
export const footer = navigation.footer.map((column) => ({
  heading: column.heading,
  links: column.links.map((link) => [link.href, link.label]),
}));
