import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SuplementosSalesPage } from "./pages/SuplementosSalesPage";
import { EmbaixadorSalesPage } from "./pages/EmbaixadorSalesPage";
import { Projeto60DiasPage } from "./pages/Projeto60DiasPage";
import "./index.css";

const normalizedPath = window.location.pathname.toLowerCase().replace(/\/+$/, "");
const isSuplementosPage = normalizedPath === "/suplementos";
const isEmbaixadorPage = normalizedPath === "/embaixador";
const isProjeto60DiasPage =
  normalizedPath === "/projeto60dias" || normalizedPath === "/combo60dias";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isSuplementosPage ? (
      <SuplementosSalesPage />
    ) : isEmbaixadorPage ? (
      <EmbaixadorSalesPage />
    ) : isProjeto60DiasPage ? (
      <Projeto60DiasPage />
    ) : (
      <App />
    )}
  </StrictMode>
);
