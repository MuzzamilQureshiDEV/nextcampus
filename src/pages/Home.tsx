import { lazy, Suspense } from "react";
import { Hero } from "../sections/Hero";
import { Stats } from "../sections/Stats";

// Everything below the stats strip is code-split into one chunk that loads right after first paint.
const BelowFold = lazy(() => import("./BelowFold"));

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Suspense fallback={<div className="min-h-[200vh]" aria-hidden="true" />}>
        <BelowFold />
      </Suspense>
    </>
  );
}
