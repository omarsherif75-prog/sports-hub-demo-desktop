import { labelsConfig } from "./labelsConfig.js";
import { buildGymRoute, buildGymSectionRoute } from "../utils/routes.js";

const mariposaSlug = "mariposa";
const mariposaRoute = buildGymRoute(mariposaSlug);

export const gymProfileConfig = {
  defaultActiveTab: "overview",
  tabOrder: labelsConfig.profileTabs,
  hero: {
    desktopHeroVariant: "profileMediaHero",
    backgroundVariant: "darkPremiumBoxing",
    overlayVariant: "profileMediaScrim",
    titlePlacement: "center",
    logoPlacement: "left",
    showLocation: true,
    showStatusBadge: false,
    locationIconLabel: "LOC",
    mediaGallery: {
      maxItems: 6,
      columns: 2,
      rows: 3,
      ariaLabel: "Gym media preview gallery",
    },
  },
  overview: {
    layoutVariant: "premiumProfileDashboard",
    sectionOrder: [
      "infoSummary",
      "mainDashboard",
      "mediaSchedule",
      "detailsContact",
      "clubHighlights",
    ],
    sectionLayoutVariants: {
      infoSummary: "dashboard-summary-row",
      mainDashboard: "dashboard-three-column",
      mediaSchedule: "dashboard-two-column",
      detailsContact: "dashboard-two-column",
      clubHighlights: "dashboard-route-cards",
    },
    sectionDescriptions: {
      coaches:
        "The coaching team guiding every Mariposa athlete toward their goals.",
    },
  },
  tabs: {
    coachesDescription:
      "The coaching team guiding every Mariposa athlete toward their goals.",
    coachesTrustNote: "Coach information and media are added only after approval.",
    sponsorsTitle: "Sponsors & Local Partners",
    sponsorsDescription:
      "Current sponsors and local partners can appear with approved logos and links.",
    sponsorsTrustNote:
      "Sponsor logos and links are only used once approved by Mariposa and the sponsor/local partner.",
    contactTitle: "Contact Mariposa",
    contactDescription:
      "Approved contact and social links can appear here when Mariposa is ready to publish them.",
  },
  clubHighlights: [
    {
      id: "achievements",
      title: "Achievements",
      description:
        "Club results, athlete milestones, and competition success can appear here.",
      route: buildGymSectionRoute(mariposaSlug, "achievements"),
      display_order: 10,
      behaviorType: "internalRoute",
    },
    {
      id: "events",
      title: "Upcoming Events",
      description:
        "Upcoming fights, gym events, seminars, or competition dates can be added here.",
      route: buildGymSectionRoute(mariposaSlug, "events"),
      display_order: 20,
      behaviorType: "internalRoute",
    },
    {
      id: "merchandise",
      title: "Merchandise",
      description:
        "Gym apparel or product links can be displayed here once approved.",
      route: buildGymSectionRoute(mariposaSlug, "merchandise"),
      display_order: 30,
      behaviorType: "internalRoute",
    },
  ],
};
