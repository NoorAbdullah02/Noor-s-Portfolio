import { Suspense, lazy } from "react";
import Navbar from "./Navbar";

const CvPreview = lazy(() => import("./CvPreview"));
const CommandMenu = lazy(() => import("./CommandMenu"));
const ChatWidget = lazy(() => import("./ChatWidget"));

// The navbar for the standalone pages, with the two overlays its buttons open.
export default function SiteNav() {
  return (
    <>
      <Navbar />
      <Suspense fallback={null}>
        <CvPreview />
        <CommandMenu />
        <ChatWidget />
      </Suspense>
    </>
  );
}
