import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import "./styles.css";
import { getRouter } from "./router";

const router = getRouter();

// Warm the other public pages while the browser is idle so tab switches are instant.
const warmRoutes = () => {
  const paths = ["/about", "/speaking", "/books", "/podcast", "/contact"];
  paths.forEach((to) => void router.preloadRoute({ to } as never).catch(() => {}));
};
const idle = (window as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
window.addEventListener("load", () => (idle ? idle(warmRoutes) : setTimeout(warmRoutes, 1500)));

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root")!;

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
