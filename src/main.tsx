import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// import { BrowserRouter } from "react-router-dom";
import Header from "./components/modules/Header.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="relative min-h-screen">
      <Header />

      <div className="absolute circle-gradient -z-10 top-10 left-5"></div>

      <div className="relative p-10">
        <App />
      </div>

      <div className="absolute circle-gradient -z-10 bottom-10 right-5"></div>
    </div>
  </StrictMode>

);
