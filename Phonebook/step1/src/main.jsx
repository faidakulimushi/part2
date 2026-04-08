import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// I deleted the index.css line from here!

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);