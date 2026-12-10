import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import LicensesApp from "./LicensesApp";
import "../home.css";
import "../legal.css";

// Rendered into the HTML at build time by scripts/build-pages.mjs and
// hydrated here; the dev server's empty root is rendered from scratch.
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <LicensesApp />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
