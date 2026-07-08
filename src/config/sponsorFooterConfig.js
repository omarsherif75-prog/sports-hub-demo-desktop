import {
  buildAthleteRoute,
  buildCoachRoute,
  buildGymRoute,
  buildGymSectionRoute,
  buildMediaRoute,
} from "../utils/routes.js";

const mariposaSlug = "mariposa";
const mariposaRoute = buildGymRoute(mariposaSlug);

export const sponsorFooterConfig = {
  visible: true,
  layout: "compactLogoStrip",
  routeLayout: "routeCompactLogoStrip",
  title: "Current Sponsors & Local Partners",
  defaultPlaceholderCount: 3,
  showViewSponsorsLink: true,
  showComingSoonText: true,
  comingSoonText:
    "Sponsor logos and partner links can be displayed here after approval.",
  viewSponsorsBehavior: "switchTab",
  viewSponsorsTarget: "sponsors",
  viewSponsorsRoute: buildGymSectionRoute(mariposaSlug, "sponsors"),
  placements: {
    defaultShowOnGymContext: true,
    gymContextRoutes: [
      mariposaRoute,
      buildGymSectionRoute(mariposaSlug, "achievements"),
      buildGymSectionRoute(mariposaSlug, "events"),
      buildGymSectionRoute(mariposaSlug, "merchandise"),
      buildGymSectionRoute(mariposaSlug, "highlights"),
      buildGymSectionRoute(mariposaSlug, "sponsors"),
    ],
    defaultHideOnRoutes: [
      buildAthleteRoute("lukas-bauer"),
      buildCoachRoute("thomas-keller"),
      buildMediaRoute("mariposa-highlight-reel"),
    ],
  },
  tabVisibility: {
    sponsors: false,
  },
  pageOverrides: {},
};
