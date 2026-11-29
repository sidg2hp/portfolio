/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { PortfolioHome } from "./components/PortfolioHome";
import "./studio.css";
import "./creative.css";

const Desktop = lazy(() =>
  import("./components/Desktop").then((module) => ({
    default: module.Desktop,
  })),
);

export default function App() {
  const [desktop, setDesktop] = useState(
    () => window.location.hash === "#desktop",
  );
  useEffect(() => {
    const update = () => setDesktop(window.location.hash === "#desktop");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      {desktop ? (
        <Suspense
          fallback={<div className="studio-loading">Opening workspace…</div>}
        >
          <Desktop />
          <a className="studio-return" href="#top">
            Back to portfolio
          </a>
        </Suspense>
      ) : (
        <PortfolioHome
          onOpenDesktop={() => {
            window.location.hash = "desktop";
            window.scrollTo(0, 0);
          }}
        />
      )}
    </MotionConfig>
  );
}
