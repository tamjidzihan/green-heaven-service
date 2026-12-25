import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { BackToTop } from "../common/BackToTop";
import { PageLoader } from "../common/PageLoader";
import { usePageAssetsLoaded } from "../../hooks/usePageAssetsLoaded";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function Layout() {
  const location = useLocation();
  const loadPhase = usePageAssetsLoaded(location.pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const stageClass =
    loadPhase === "loading"
      ? "page-stage page-stage--loading"
      : loadPhase === "revealing"
        ? "page-stage page-stage--revealing"
        : "page-stage";

  return (
    <>
      <PageLoader phase={loadPhase} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <div className={stageClass}>
        <main id="main-content">
          <div className="route-transition" key={location.pathname}>
            <Outlet />
          </div>
        </main>
        <SiteFooter />
      </div>
      <BackToTop />
    </>
  );
}
