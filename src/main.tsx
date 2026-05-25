import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import "./index.css";

import App from "./App.tsx";

import { FavoritosProvider } from "./contexts/FavoritosContext";

createRoot(
  document.getElementById("root")!
).render(
  <StrictMode>
    <FavoritosProvider>
      <App />
    </FavoritosProvider>
  </StrictMode>
);
