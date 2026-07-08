import { useEffect, useMemo, useState } from "react";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import HomePage from "./pages/HomePage.jsx";
import GymProfilePage from "./pages/GymProfilePage.jsx";
import AthleteProfilePage from "./pages/AthleteProfilePage.jsx";
import AthleteDetailPage from "./pages/AthleteDetailPage.jsx";
import ComingSoonPage from "./pages/ComingSoonPage.jsx";
import EventsPage from "./pages/EventsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { brandConfig } from "./config/brandConfig.js";
import { navigationConfig } from "./config/navigationConfig.js";
import { comingSoonPageConfig } from "./config/comingSoonConfig.js";
import { sponsorFooterConfig } from "./config/sponsorFooterConfig.js";
import { gymProfileConfig } from "./config/gymProfileConfig.js";
import { routeConfig } from "./config/routeConfig.js";
import { mariposaDemoData } from "./data/gyms/mariposaDemoData.js";
import { demoAthletes } from "./data/demo/demoAthletes.js";
import { demoCoaches } from "./data/demo/demoCoaches.js";
import { demoContactLinks } from "./data/demo/demoContactLinks.js";
import { demoMediaItems } from "./data/demo/demoMediaItems.js";
import { demoSponsors } from "./data/demo/demoSponsors.js";
import { buildGymRoute } from "./utils/routes.js";

const normalizePathname = (pathname) => pathname.replace(/\/+$/, "") || "/";
const getBrowserLocation = () => ({
  pathname: normalizePathname(window.location.pathname),
  search: window.location.search,
});

const isModifiedClick = (event) =>
  event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0;

const scrollAfterNavigation = (hash) => {
  requestAnimationFrame(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    const target = document.getElementById(decodeURIComponent(hash.slice(1)));

    if (target) {
      target.scrollIntoView({ block: "start" });
    }
  });
};

const comingSoonRoutes = new Map(
  Object.entries(comingSoonPageConfig).map(([, pageConfig]) => [
    pageConfig.route,
    pageConfig,
  ]),
);

function App() {
  const [location, setLocation] = useState(getBrowserLocation);
  const currentPath = location.pathname;
  const sourceContext = useMemo(
    () => new URLSearchParams(location.search).get("source"),
    [location.search],
  );
  const eventContext = useMemo(
    () => new URLSearchParams(location.search).get("event"),
    [location.search],
  );
  const mariposaRoute = buildGymRoute(mariposaDemoData.slug);
  const lukasBauer = demoAthletes.find((athlete) => athlete.slug === "lukas-bauer");
  const lukasBauerSection = lukasBauer?.profile?.sectionNav?.find((item) => {
    const sectionRoutes = [item.route, ...(item.routeAliases || [])].filter(Boolean);

    return sectionRoutes.includes(currentPath) && item.pageKey !== "overview";
  });
  const pageConfig = comingSoonRoutes.get(currentPath);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(getBrowserLocation());
    };

    const handleInternalLinkClick = (event) => {
      if (event.defaultPrevented || isModifiedClick(event)) {
        return;
      }

      const anchor = event.target.closest?.("a[href]");

      if (!anchor) {
        return;
      }

      const rawHref = anchor.getAttribute("href");

      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const nextUrl = new URL(anchor.href);

      if (nextUrl.origin !== window.location.origin) {
        return;
      }

      const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const nextPath = `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;

      if (nextPath === currentUrl) {
        return;
      }

      event.preventDefault();
      window.history.pushState({}, "", nextPath);
      setLocation(getBrowserLocation());
      scrollAfterNavigation(nextUrl.hash);
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("click", handleInternalLinkClick);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("click", handleInternalLinkClick);
    };
  }, []);

  return (
    <>
      <SiteHeader
        brand={brandConfig}
        navigationItems={navigationConfig.primaryNavItems}
        utilityItems={navigationConfig.utilityItems}
        currentPath={currentPath}
        homeRoute={brandConfig.brandRoute || routeConfig.home}
      />
      <main>
        {currentPath === routeConfig.home ? (
          <HomePage brand={brandConfig} />
        ) : currentPath === routeConfig.eventsDirectory ? (
          <EventsPage currentSearch={location.search} />
        ) : currentPath === mariposaRoute ? (
          <GymProfilePage
            gym={mariposaDemoData}
            athletes={demoAthletes}
            coaches={demoCoaches}
            mediaItems={demoMediaItems}
            sponsors={demoSponsors}
            contactLinks={demoContactLinks}
            profileConfig={gymProfileConfig}
            sponsorFooterConfig={sponsorFooterConfig}
            currentPath={mariposaRoute}
          />
        ) : currentPath === lukasBauer?.route ? (
          <AthleteProfilePage
            athlete={lukasBauer}
            connectedGym={mariposaDemoData}
            currentPath={currentPath}
          />
        ) : lukasBauerSection ? (
          <AthleteDetailPage
            athlete={lukasBauer}
            connectedGym={mariposaDemoData}
            currentPath={currentPath}
            section={lukasBauerSection}
          />
        ) : pageConfig ? (
          <ComingSoonPage
            eventContext={eventContext}
            pageConfig={pageConfig}
            sponsors={demoSponsors}
            sponsorFooterConfig={sponsorFooterConfig}
            currentPath={currentPath}
            sourceContext={sourceContext}
          />
        ) : (
          <NotFoundPage />
        )}
      </main>
    </>
  );
}

export default App;
