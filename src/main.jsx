import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { SiteProvider } from "./context/SiteContext.jsx";
import App from "./App.jsx";
import "./styles/index.css";

const rootEl = document.getElementById("root");
const tree = (
  <React.StrictMode>
    <BrowserRouter>
      <SiteProvider>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </SiteProvider>
    </BrowserRouter>
  </React.StrictMode>
);

if (rootEl.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootEl, tree);
} else {
  ReactDOM.createRoot(rootEl).render(tree);
}
