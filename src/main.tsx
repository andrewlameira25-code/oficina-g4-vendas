import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SuplementosSalesPage } from "./pages/SuplementosSalesPage";
import { EmbaixadorSalesPage } from "./pages/EmbaixadorSalesPage";
import { Projeto60DiasPage } from "./pages/Projeto60DiasPage";
import { EntradaG4Page } from "./pages/EntradaG4Page";
import "./index.css";

const normalizedPath = window.location.pathname.toLowerCase().replace(/\/+$/, "");
const isSuplementosPage = normalizedPath === "/suplementos";
const isEmbaixadorPage = normalizedPath === "/embaixador";
const isProjeto60DiasPage =
  normalizedPath === "/projeto60dias" || normalizedPath === "/combo60dias";
const isEntradaG4Page =
  normalizedPath === "/entrada" || normalizedPath === "/entradag4";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isSuplementosPage ? (
      <SuplementosSalesPage />
    ) : isEmbaixadorPage ? (
      <EmbaixadorSalesPage />
    ) : isProjeto60DiasPage ? (
      <Projeto60DiasPage />
    ) : isEntradaG4Page ? (
      <EntradaG4Page />
    ) : (
      <App />
    )}
  </StrictMode>
);
