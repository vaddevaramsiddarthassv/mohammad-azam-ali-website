import { useEffect, Component } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Archive from "@/pages/Archive";
import Gallery from "@/pages/Gallery";
import Media from "@/pages/Media";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-void text-slate-300 p-8 text-center">
          <div>
            <p className="font-display text-2xl text-gold mb-3">Something went wrong</p>
            <p className="text-sm">Please refresh the page. {this.state.error.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const TITLES = {
  "/archive": "Evidence Archive | MAA – Mohammad Azam Ali",
  "/gallery": "Photo Gallery | MAA – Mohammad Azam Ali",
  "/media": "Media Coverage | MAA – Mohammad Azam Ali",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    document.title = TITLES[pathname] || "MAA – Mohammad Azam Ali | Educate · Empower · Inspire";
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/media" element={<Media />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <Toaster theme="dark" position="bottom-center" richColors />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
