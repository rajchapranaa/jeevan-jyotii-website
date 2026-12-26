import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { SiteProvider } from "./context/SiteContext.jsx";
import App from "./App.jsx";

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <SiteProvider>
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </SiteProvider>
      </StaticRouter>
    </React.StrictMode>,
  );
}
