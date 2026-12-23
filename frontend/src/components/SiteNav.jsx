import { Suspense, lazy } from "react";
import Navbar from "./Navbar";

const CvPreview = lazy(() => import("./CvPreview"));
const CommandMenu = lazy(() => import("./CommandMenu"));

// The navbar for the standalone pages, with the two overlays its buttons open.
export default function SiteNav() {
  return (
    <>
      <Navbar />
      <Suspense fallback={null}>
        <CvPreview />
        <CommandMenu />
      </Suspense>
    </>
  );
}
