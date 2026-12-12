import { LazyMotion, MotionConfig } from "motion/react";
import { lazy, Suspense } from "react";
import { Navbar } from "./sections/Navbar";
import { FloatingWhatsApp } from "./sections/FloatingWhatsApp";
import Home from "./pages/Home";
import { spring } from "./lib/motion";

const Privacy = lazy(() => import("./pages/Privacy"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const WhyMalaysia = lazy(() => import("./pages/WhyMalaysia"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Footer = lazy(() => import("./sections/Footer"));

// Animation features load async, so they never block the first paint.
const loadFeatures = () => import("./lib/motion-features").then((m) => m.default);

export const normalizePath = (p: string) => p.replace(/\/+$/, "") || "/";

export default function App({ path }: { path: string }) {
  const onHome = path === "/";
  const routes: Record<string, React.ReactNode> = {
    "/about": <About />,
    "/services": <Services />,
    "/why-malaysia": <WhyMalaysia />,
    "/privacy": <Privacy />,
  };
  const page = onHome ? <Home /> : (routes[path] ?? <NotFound />);

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={spring}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar onHome={onHome} path={path} />
        <main id="main" tabIndex={-1} className="outline-none">
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>{page}</Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onHome={onHome} />
        </Suspense>
        <FloatingWhatsApp />
      </MotionConfig>
    </LazyMotion>
  );
}
