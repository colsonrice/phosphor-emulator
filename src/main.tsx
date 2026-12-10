import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import HomeApp from "./HomeApp";
import "./home.css";

// scripts/build-pages.mjs renders this page into the HTML at build time, so
// a production page arrives with its content and is hydrated. The dev server
// serves an empty root, which is rendered from scratch.
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <HomeApp />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
