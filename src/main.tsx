import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AdviceProvider } from "./context/AdviceContext.ts";
import { SkeletonTheme } from "react-loading-skeleton";

createRoot(document.getElementById("root")!).render(
  <AdviceProvider>
    <SkeletonTheme baseColor="#202733" highlightColor="#4F5D74">
      <StrictMode>
        <App />
      </StrictMode>
    </SkeletonTheme>
  </AdviceProvider>,
);
