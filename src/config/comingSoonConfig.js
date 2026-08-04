import { labelsConfig } from "./labelsConfig.js";
import { routeConfig } from "./routeConfig.js";
import {
  buildAthleteSectionRoute,
  buildAthleteRoute,
  buildCoachRoute,
  buildGymRoute,
  buildGymSectionRoute,
  buildMediaRoute,
} from "../utils/routes.js";
import { athleteDirectoryItems } from "../data/athletes/athleteDirectoryItems.js";
import { gymDirectoryItems } from "../data/gyms/gymDirectoryItems.js";

const mariposaSlug = "mariposa";
const lukasBauerSlug = "lukas-bauer";
const mariposaRoute = buildGymRoute(mariposaSlug);
const lukasBauerRoute = buildAthleteRoute(lukasBauerSlug);
const homeDemoMediaRoute = buildMediaRoute("mariposa-highlight-reel", { source: "home" });
const athleteProfilePlaceholderCopy = {
  contentTypeLabel: "Athlete Profile",
  description:
    "This athlete profile is prepared for future approved Mariposa content. Athlete information, highlights, media, and connected gym details can appear here later.",
  trustNote: "Athlete information and media are published only after the right approval.",
};
const coachProfilePlaceholderCopy = {
  contentTypeLabel: "Coach Profile",
  title: "Coach Profile Coming Soon",
  description:
    "Approved coach information, roles, media, and coaching stories can appear here later.",
  trustNote: "Coach information and media are added only after approval.",
};
const mediaPagePlaceholderCopy = {
  contentTypeLabel: "Media Page",
  title: "Media Page Coming Soon",
  description:
    "Approved highlights, clips, thumbnails, and replays can appear here later as part of Mariposa's media library.",
  trustNote: "Media is published only after the right approval.",
};
const confirmedGymPageTrustNote = "Content is shown only when confirmed and approved.";

const mediaBackLinkContexts = {
  "athlete:lukas-bauer": {
    buttonLabel: "Back to Lukas Bauer",
    buttonTarget: lukasBauerRoute,
  },
  "gym:mariposa": {
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
  },
  home: {
    buttonLabel: labelsConfig.backToSportsHubHome,
    buttonTarget: routeConfig.home,
  },
};

export const comingSoonTabConfig = {
  highlights: {
    contentTypeLabel: "Media Library",
    title: "Highlights Coming Soon",
    description:
      "Mariposa's approved media library can appear here later, including training clips, sparring clips, athlete features, gym atmosphere videos, and highlight reels.",
    trustNote: "Media is published only after gym and athlete approval.",
    buttonLabel: labelsConfig.backToOverview,
    buttonTarget: "overview",
    buttonBehavior: "switchTab",
    styleVariant: "panel",
    showSponsorFooter: false,
  },
  athletes: {
    contentTypeLabel: "Athlete Profiles",
    title: "Athletes Coming Soon",
    description:
      "Approved athlete profiles connected to Mariposa can appear here with records, stories, highlights, and connected gym context.",
    trustNote: "Athlete information and media are added only after approval.",
    buttonLabel: labelsConfig.backToOverview,
    buttonTarget: "overview",
    buttonBehavior: "switchTab",
    styleVariant: "panel",
    showSponsorFooter: false,
  },
  schedule: {
    contentTypeLabel: "Weekly Schedule",
    title: "Training Schedule Coming Soon",
    description:
      "Mariposa's training schedule can appear here once approved days, times, and class types are confirmed. A future 7-day weekly calendar can show Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday.",
    trustNote: "Nothing is published without Mariposa's approval.",
    buttonLabel: labelsConfig.backToOverview,
    buttonTarget: "overview",
    buttonBehavior: "switchTab",
    styleVariant: "panel",
    showSponsorFooter: false,
  },
};

export const comingSoonPageConfig = {
  sportsHubHome: {
    route: routeConfig.home,
    contentTypeLabel: "Sports Hub",
    title: "Sports Hub Homepage Coming Soon",
    description:
      "Sports Hub is being prepared as a visibility platform for amateur athletes, gyms, events, and local sports communities. This homepage will later introduce the wider platform and connect visitors to athletes, gyms, events, media, and opportunities.",
    trustNote:
      "Visibility on Sports Hub is built around approval, trust, and controlled publishing.",
    styleVariant: "route",
    showSponsorFooter: false,
  },
  athletesDirectory: {
    route: routeConfig.athletesDirectory,
    contentTypeLabel: "Sports Hub",
    title: "Athletes Directory Coming Soon",
    description:
      "Sports Hub is building a visibility network for amateur athletes. Lukas Bauer is available as the first demo athlete profile connected to Mariposa Boxing Club.",
    trustNote:
      "Athlete visibility is built around approval, trust, and controlled publishing.",
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
    featuredDirectory: {
      eyebrow: "Featured demo athlete",
      title: "First Connected Athlete Profile",
      description:
        "The full athlete directory is coming soon, with Lukas Bauer available now as the first route-ready demo athlete.",
      items: athleteDirectoryItems,
    },
  },
  gymsDirectory: {
    route: routeConfig.gymsDirectory,
    contentTypeLabel: "Sports Hub",
    title: "Gyms & Clubs Directory Coming Soon",
    description:
      "The full Sports Hub gym directory is coming soon. For this first pitch demo, Mariposa Boxing Club is available as the founding connected gym profile.",
    trustNote:
      "Gym and club pages are published through controlled, approval-aware workflows.",
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
    featuredDirectory: {
      eyebrow: "Featured demo gym",
      title: "First Connected Gym Profile",
      description:
        "Sports Hub is starting this demo network with Mariposa as the first approval-aware gym profile.",
      items: gymDirectoryItems,
    },
  },
  eventsDirectory: {
    route: routeConfig.eventsDirectory,
    contentTypeLabel: "Sports Hub",
    title: "Events Coming Soon",
    description:
      "Sports Hub event pages will later connect amateur competitions, athletes, gyms, fight cards, approved media, and replays in one visibility platform.",
    trustNote:
      "Event information, fight cards, media, and replays will be published only after approval.",
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  eventFightCard: {
    route: routeConfig.eventFightCard,
    contentTypeLabel: "Sports Hub Events",
    title: "Fight Card Coming Soon",
    description:
      "A dedicated event fight-card view can later show every approved bout, athlete connection, division, result state, and replay link for the selected event.",
    trustNote:
      "Fight-card data remains demo-safe until event organizers, gyms, and athletes approve the details.",
    buttonLabel: "Back to Events",
    buttonTarget: routeConfig.eventsDirectory,
    preserveEventQueryBackLink: true,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  eventFeaturedAthletes: {
    route: routeConfig.eventFeaturedAthletes,
    contentTypeLabel: "Sports Hub Events",
    title: "Featured Athletes Coming Soon",
    description:
      "A fuller selected-event athlete view can later organize participating athletes, route-ready profiles, and approved profile previews in one place.",
    trustNote:
      "Only approved athlete information should become a route-ready public profile.",
    buttonLabel: "Back to Events",
    buttonTarget: routeConfig.eventsDirectory,
    preserveEventQueryBackLink: true,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  eventParticipatingGyms: {
    route: routeConfig.eventParticipatingGyms,
    contentTypeLabel: "Sports Hub Events",
    title: "Participating Gyms Coming Soon",
    description:
      "A dedicated clubs view can later show participating gyms, connected route-ready profiles, club previews, and approved event relationships.",
    trustNote:
      "Gym and club visibility stays approval-aware and avoids creating routes before profiles exist.",
    buttonLabel: "Back to Events",
    buttonTarget: routeConfig.eventsDirectory,
    preserveEventQueryBackLink: true,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  highlightsDirectory: {
    route: routeConfig.highlightsDirectory,
    contentTypeLabel: "Sports Hub",
    title: "Highlights Directory Coming Soon",
    description:
      "Sports Hub will later collect approved athlete, gym, event, and replay highlights in one searchable visibility layer.",
    trustNote:
      "Highlights stay approval-aware and connected back to their athlete, gym, or event source.",
    buttonLabel: "Explore Demo Media",
    buttonTarget: homeDemoMediaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  replaysDirectory: {
    route: routeConfig.replaysDirectory,
    contentTypeLabel: "Sports Hub",
    title: "Replay Library Coming Soon",
    description:
      "Full fight replays and longer-form media can appear here once the right athlete, gym, event, and media approvals are confirmed.",
    trustNote:
      "Sports Hub separates route-ready media from replay slots that are still pending approval.",
    buttonLabel: "View Demo Highlight Reel",
    buttonTarget: homeDemoMediaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  opportunitiesDirectory: {
    route: routeConfig.opportunitiesDirectory,
    contentTypeLabel: "Sports Hub",
    title: "Opportunities Coming Soon",
    description:
      "Future opportunity pathways can connect athlete visibility to sponsors, events, training camps, media requests, and collaborations.",
    trustNote:
      "Opportunity routing will be built around controlled contact and approval-aware profile data.",
    buttonLabel: "View Lukas Bauer Contact",
    buttonTarget: buildAthleteSectionRoute(lukasBauerSlug, "contact"),
    styleVariant: "route",
    showSponsorFooter: false,
  },
  contactRequest: {
    route: routeConfig.contactRequest,
    contentTypeLabel: "Sports Hub Contact",
    title: "Contact Requests Coming Soon",
    description:
      "Media, sponsorship, event, collaboration, and opportunity enquiries will be routed through a controlled Sports Hub contact layer, so athletes can be reached without publishing their private details.",
    trustNote:
      "Direct athlete contact details stay private until an approved contact workflow is active.",
    buttonLabel: "Back to Lukas Bauer Contact",
    buttonTarget: buildAthleteSectionRoute(lukasBauerSlug, "contact"),
    styleVariant: "route",
    showSponsorFooter: false,
  },
  contactSocialLinks: {
    route: routeConfig.contactSocialLinks,
    contentTypeLabel: "Sports Hub Contact",
    title: "Social Profiles Coming Soon",
    description:
      "Approved social profile links for Instagram, TikTok, X, YouTube, and Facebook can appear here once an athlete confirms which profiles should be public.",
    trustNote:
      "Social links stay inactive until the athlete confirms them, so no unverified profile is ever linked.",
    buttonLabel: "Back to Lukas Bauer Contact",
    buttonTarget: buildAthleteSectionRoute(lukasBauerSlug, "contact"),
    styleVariant: "route",
    showSponsorFooter: false,
  },
  joinSportsHub: {
    route: routeConfig.join,
    contentTypeLabel: "Sports Hub",
    title: "Join Sports Hub Coming Soon",
    description:
      "A guided onboarding path for athletes, gyms, coaches, sponsors, and organizations can be added after the demo profile system is complete.",
    trustNote:
      "The MVP keeps joining and account actions as placeholders until the workflow is ready.",
    buttonLabel: "Explore Athletes",
    buttonTarget: routeConfig.athletesDirectory,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  login: {
    route: routeConfig.login,
    contentTypeLabel: "Sports Hub",
    title: "Login Coming Soon",
    description:
      "Account login is reserved for a future dashboard experience where profiles, approvals, media, and opportunities can be managed safely.",
    trustNote:
      "No user account or private workflow is active in this public demo yet.",
    buttonLabel: labelsConfig.backToSportsHubHome,
    buttonTarget: routeConfig.home,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  athleteLukasBauer: {
    ...athleteProfilePlaceholderCopy,
    route: lukasBauerRoute,
    title: "Lukas Bauer Profile Coming Soon",
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  athleteMilanWeber: {
    ...athleteProfilePlaceholderCopy,
    route: buildAthleteRoute("milan-weber"),
    title: "Milan Weber Profile Coming Soon",
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  coachThomasKeller: {
    ...coachProfilePlaceholderCopy,
    route: buildCoachRoute("thomas-keller"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  coachDanielVogt: {
    ...coachProfilePlaceholderCopy,
    route: buildCoachRoute("daniel-vogt"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  coachErikSchneider: {
    ...coachProfilePlaceholderCopy,
    route: buildCoachRoute("erik-schneider"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  coachJonasWeber: {
    ...coachProfilePlaceholderCopy,
    route: buildCoachRoute("jonas-weber"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
  },
  mediaHighlightReel: {
    ...mediaPagePlaceholderCopy,
    route: buildMediaRoute("mariposa-highlight-reel"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
    backLinkContexts: mediaBackLinkContexts,
  },
  mediaTrainingClip: {
    ...mediaPagePlaceholderCopy,
    route: buildMediaRoute("training-clip"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
    backLinkContexts: mediaBackLinkContexts,
  },
  mediaGymVibe: {
    ...mediaPagePlaceholderCopy,
    route: buildMediaRoute("gym-vibe"),
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: false,
    backLinkContexts: mediaBackLinkContexts,
  },
  gymSponsors: {
    route: buildGymSectionRoute(mariposaSlug, "sponsors"),
    contentTypeLabel: "Sponsors",
    title: "Sponsors Coming Soon",
    description:
      "Approved sponsor logos and links can be added here after Mariposa and sponsor approval.",
    trustNote: "Sponsor links stay inactive until explicitly approved.",
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: true,
  },
  achievements: {
    route: buildGymSectionRoute(mariposaSlug, "achievements"),
    contentTypeLabel: "Gym Page",
    title: "Achievements Coming Soon",
    description:
      "Club results, athlete milestones, and competition success can appear here once confirmed.",
    trustNote: confirmedGymPageTrustNote,
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: true,
  },
  events: {
    route: buildGymSectionRoute(mariposaSlug, "events"),
    contentTypeLabel: "Gym Page",
    title: "Events Coming Soon",
    description:
      "Upcoming fights, gym events, seminars, and competition dates can appear here once confirmed.",
    trustNote: confirmedGymPageTrustNote,
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: true,
  },
  merchandise: {
    route: buildGymSectionRoute(mariposaSlug, "merchandise"),
    contentTypeLabel: "Gym Page",
    title: "Merchandise Coming Soon",
    description:
      "Gym apparel, product links, or approved merchandise options can appear here later.",
    trustNote: confirmedGymPageTrustNote,
    buttonLabel: labelsConfig.backToMariposa,
    buttonTarget: mariposaRoute,
    styleVariant: "route",
    showSponsorFooter: true,
  },
};

export const notFoundPageConfig = {
  contentTypeLabel: "Sports Hub",
  title: "Page Not Found",
  description: "This Sports Hub page is not available yet.",
  trustNote: "",
  buttonLabel: labelsConfig.backToMariposa,
  buttonTarget: mariposaRoute,
  styleVariant: "route",
  showSponsorFooter: false,
};
