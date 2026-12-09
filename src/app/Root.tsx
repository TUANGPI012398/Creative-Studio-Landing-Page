import { Outlet, useLocation } from "react-router";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { useEffect } from "react";

export function Root() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-['Inter'] flex flex-col">
      <Navigation />
      <main className="flex-1 flex flex-col relative w-full overflow-hidden">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}