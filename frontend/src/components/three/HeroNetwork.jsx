import { lazy } from "react";
import Safe3D from "./Safe3D";

const NetworkScene = lazy(() => import("./NetworkScene"));

// Decoration behind a page heading. Phones and reduced-motion visitors don't download it.
export default function HeroNetwork() {
  return (
    <Safe3D>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,transparent_15%,#000_85%)]">
        <NetworkScene />
      </div>
    </Safe3D>
  );
}
