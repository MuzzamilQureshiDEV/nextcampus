import { useEffect } from "react";
import { PressButton } from "../components/ui/PressButton";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found | NextCampus";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <section className="grid min-h-[80vh] place-items-center bg-white px-4 pt-24 text-center">
      <div>
        <p className="text-sm font-extrabold tracking-[0.16em] text-teal-dark uppercase">404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-navy">This page took a wrong turn</h1>
        <p className="mt-3">The page you're looking for doesn't exist or has moved.</p>
        <PressButton href="/" size="lg" className="mt-8">
          Back to home
        </PressButton>
      </div>
    </section>
  );
}
