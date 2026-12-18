import { useCallback, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import MenuPage from "@/pages/MenuPage";
import About from "@/pages/About";
import Reservations from "@/pages/Reservations";
import Contact from "@/pages/Contact";

const VALID_PATHS = ["/", "/menu", "/about", "/reservations", "/contact"];

function currentPath() {
  const p = window.location.pathname.replace(/\/+$/, "") || "/";
  return VALID_PATHS.includes(p) ? p : "/";
}

export default function App() {
  const [path, setPath] = useState(currentPath);

  const navigate = useCallback((to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState(null, "", to);
    }
    setPath(to);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:text-cream focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar currentPath={path} onNavigate={navigate} />
      <main id="main" className="flex-1">
        {path === "/" && <Home onNavigate={navigate} />}
        {path === "/menu" && <MenuPage />}
        {path === "/about" && <About onNavigate={navigate} />}
        {path === "/reservations" && <Reservations />}
        {path === "/contact" && <Contact />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
