import {
  buildAthleteRoute,
  buildGymRoute,
} from "../utils/routes.js";
import { demoEvents } from "../data/demo/demoEvents.js";
import { trendingAthletes } from "../data/athletes/trendingAthletes.js";
import { labelsConfig } from "./labelsConfig.js";
import { routeConfig } from "./routeConfig.js";

const lukasBauerRoute = buildAthleteRoute("lukas-bauer");
const mariposaRoute = buildGymRoute("mariposa");

export const homePageConfig = {
  hero: {
    eyebrow: "SPORTS HUB VISIBILITY PLATFORM",
    headline: "THE HOME FOR AMATEUR ATHLETES.",
    subheadline: "YOUR STORY DESERVES TO BE SEEN.",
    description:
      "Sports Hub connects amateur athletes, gyms, coaches, events, and opportunities in one powerful visibility platform.",
    // Preferred hero image: wide landscape, dark clear space on the left for text, meaningful boxing action on the right.
    heroImage: new URL("../assets/home/sports-hub-amateur-boxing-event-hero.png", import.meta.url).href,
    heroImageAlt: "Amateur boxing event with two athletes fighting in a ring under arena lights",
    heroBackgroundPosition: "72% center",
    heroOverlayBackground:
      "linear-gradient(90deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.44) 36%, rgba(0, 0, 0, 0.12) 62%, rgba(0, 0, 0, 0.08) 78%, rgba(0, 0, 0, 0.24) 100%), linear-gradient(180deg, rgba(0, 0, 0, 0.02) 0%, rgba(3, 5, 5, 0.1) 72%, rgba(3, 5, 5, 0.56) 100%)",
    primaryCta: {
      label: "Explore Demo",
      route: "#featured-demo",
    },
    secondaryCta: {
      label: "Explore Platform",
      route: "#explore-platform",
    },
    trustPoints: [
      {
        id: "verified-profiles",
        iconLabel: "VP",
        title: "Verified Profiles",
        description: "Trusted athlete, gym, and coach information.",
      },
      {
        id: "global-visibility",
        iconLabel: "GV",
        title: "Global Visibility",
        description: "Get discovered by scouts, promoters, brands, and supporters.",
      },
      {
        id: "real-opportunities",
        iconLabel: "RO",
        title: "Real Opportunities",
        description: "Connect with events, training camps, sponsors, and future pathways.",
      },
    ],
  },
  quickExplore: {
    id: "explore-platform",
    title: "Explore Quickly",
    items: [
      {
        id: "athletes",
        iconLabel: "AT",
        title: "Athletes",
        description: "Discover amateur athlete profiles.",
        route: routeConfig.athletesDirectory,
      },
      {
        id: "gyms",
        iconLabel: "GY",
        title: "Gyms/Clubs",
        description: "Find connected gyms and clubs.",
        route: routeConfig.gymsDirectory,
      },
      {
        id: "events",
        iconLabel: "EV",
        title: "Events",
        description: "Follow upcoming fights and demos.",
        route: routeConfig.eventsDirectory,
      },
      {
        id: "highlights",
        iconLabel: "HL",
        title: "Highlights",
        description: "Watch approved moments.",
        route: routeConfig.highlightsDirectory,
      },
      {
        id: "replays",
        iconLabel: "RP",
        title: "Replays",
        description: "Open replay-ready media.",
        route: routeConfig.replaysDirectory,
      },
      {
        id: "opportunities",
        iconLabel: "OP",
        title: "Opportunities",
        description: "Connect visibility to pathways.",
        route: routeConfig.opportunitiesDirectory,
      },
    ],
  },
  featured: {
    id: "featured-demo",
    trendingAthletes: {
      title: "Trending Athletes",
      action: { label: "View all", route: routeConfig.athletesDirectory },
      items: trendingAthletes,
    },
    topGyms: {
      title: "Top Gyms",
      action: { label: "View all", route: routeConfig.gymsDirectory },
      items: [
        {
          id: "mariposa",
          name: "Mariposa Boxing Club",
          profileLabel: "Connected gym profile",
          location: "Munich, Germany",
          description:
            "Athletes, coaches, media, sponsors, and contact points in one profile.",
          route: mariposaRoute,
          initials: "MB",
          actionLabel: labelsConfig.viewGymProfile,
          isClickable: true,
        },
        {
          id: "second-demo-gym",
          name: "Second Demo Gym",
          profileLabel: "Gym profile slot",
          location: "Demo-safe placeholder",
          description:
            "A future gym can showcase athletes, coaches, media, and events here.",
          route: routeConfig.gymsDirectory,
          initials: "DG",
          actionLabel: "Coming Soon",
          isClickable: true,
        },
        {
          id: "third-demo-gym",
          name: "Third Demo Gym",
          profileLabel: "Gym profile slot",
          location: "Demo-safe placeholder",
          description:
            "A future connected gym can build visibility for its athletes and community.",
          route: routeConfig.gymsDirectory,
          initials: "DG",
          actionLabel: "Coming Soon",
          isClickable: true,
        },
      ],
    },
    upcomingEvents: {
      title: "Events",
      action: { label: "View all", route: routeConfig.eventsDirectory },
      items: demoEvents,
    },
  },
  ecosystem: {
    eyebrow: "MVP-safe platform direction",
    title: "Built for the amateur sports ecosystem",
    description:
      "Sports Hub starts with structured, approval-aware profiles and grows into a connected network for visibility, media, and opportunity pathways.",
    items: [
      { id: "boxing-first", iconLabel: "BX", title: "Boxing-first launch", description: "A focused combat-sports demo foundation." },
      { id: "pilot-gym", iconLabel: "PG", title: "Pilot gym demo", description: "Mariposa shows how one gym profile can connect the network." },
      { id: "athlete-profiles", iconLabel: "AP", title: "Athlete profiles", description: "Structured visibility archives for amateur athletes." },
      { id: "gym-profiles", iconLabel: "GP", title: "Gym profiles", description: "Team, coach, media, sponsor, and contact context in one place." },
      { id: "highlights-replays", iconLabel: "HR", title: "Highlights & replays", description: "Media routes that respect approval and source context." },
      { id: "opportunity-pathways", iconLabel: "OP", title: "Opportunity pathways", description: "Future routes for events, sponsors, camps, and collaborations." },
    ],
  },
  howItWorks: {
    eyebrow: "How Sports Hub works",
    title: "Turn profile context into visibility",
    steps: [
      {
        id: "create-profile",
        number: "01",
        title: "Create Your Profile",
        description: "Join as an athlete, gym, coach, or organization with controlled profile data.",
      },
      {
        id: "build-presence",
        number: "02",
        title: "Build Your Presence",
        description: "Add achievements, media, fight context, and the story behind the work.",
      },
      {
        id: "get-discovered",
        number: "03",
        title: "Get Discovered",
        description: "Connect with the people looking for credible amateur sports talent.",
      },
      {
        id: "turn-visibility",
        number: "04",
        title: "Turn Visibility Into Opportunities",
        description: "Route interest toward events, training, sponsors, and future pathways.",
      },
    ],
  },
  finalCta: {
    title: "Build the visibility layer amateur sport has been missing.",
    description:
      "Start with the demo profiles, then follow the platform as athlete, gym, media, and opportunity routes come online.",
    primaryCta: { label: "View Lukas Bauer", route: lukasBauerRoute },
    secondaryCta: { label: "View Mariposa", route: mariposaRoute },
  },
  footer: {
    newsletterTitle: "Stay in the loop",
    newsletterDescription:
      "Get product updates, demo milestones, and opportunity pathway notes.",
    newsletterPlaceholder: "Enter your email",
    groups: [
      {
        id: "platform",
        title: "Platform",
        links: [
          { label: "Athletes", route: routeConfig.athletesDirectory },
          { label: "Gyms", route: routeConfig.gymsDirectory },
          { label: "Events", route: routeConfig.eventsDirectory },
          { label: "Highlights", route: routeConfig.highlightsDirectory },
          { label: "Opportunities", route: routeConfig.opportunitiesDirectory },
        ],
      },
      {
        id: "company",
        title: "Company",
        links: [
          { label: "About", route: routeConfig.home },
          { label: "Careers", route: routeConfig.join },
          { label: "Contact", route: routeConfig.join },
        ],
      },
      {
        id: "support",
        title: "Support",
        links: [
          { label: "Help Center", route: routeConfig.join },
          { label: "Privacy Policy", route: routeConfig.login },
          { label: "Terms of Service", route: routeConfig.login },
        ],
      },
    ],
    socialLinks: [
      { id: "instagram", label: "IG" },
      { id: "youtube", label: "YT" },
      { id: "facebook", label: "FB" },
      { id: "x", label: "X" },
      { id: "tiktok", label: "TT" },
    ],
  },
};
