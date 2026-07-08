import {
  buildAthleteSectionRoute,
  buildAthleteRoute,
  buildGymRoute,
  buildMediaRoute,
} from "../../utils/routes.js";
import { routeConfig } from "../../config/routeConfig.js";

const now = "2026-06-01T00:00:00.000Z";
const sourceNote = "Fictional placeholder content for Mariposa demo";
const openMediaLabel = "Open media";
const mediaPendingApprovalLabel = "Media pending approval";
const replayPendingApprovalLabel = "Replay pending approval";
const watchFullFightLabel = "Watch full fight";
const viewGymProfileLabel = "View gym profile";
const mariposaRoute = buildGymRoute("mariposa");
const lukasBauerRoute = buildAthleteRoute("lukas-bauer");
const buildLukasBauerSectionRoute = (section) =>
  buildAthleteSectionRoute("lukas-bauer", section);
const lukasBauerMediaSource = "athlete:lukas-bauer";
const buildLukasBauerMediaRoute = (slug) =>
  buildMediaRoute(slug, { source: lukasBauerMediaSource });
const lukasBauerContactRoute = buildLukasBauerSectionRoute("contact");
const lukasBauerLegacyOpportunitiesRoute = buildLukasBauerSectionRoute("opportunities");
const mariposaLocationUrl =
  "https://www.google.com/maps/search/?api=1&query=Landwehrstra%C3%9Fe%2039%20RGB%2C%2080336%20Munich";

const createAthlete = ({
  id,
  slug,
  name,
  nickname,
  weightClass,
  wins,
  losses,
  recordDisplay = `${wins}\u2013${losses}`,
  gymName = "BSV Mariposa e.V. / Mariposa Boxing Club",
  gymRoute = mariposaRoute,
  location = "Munich, Germany",
  locationUrl = mariposaLocationUrl,
  statusLabel = "Demo Athlete Profile",
  directoryBadgeLabel = "Demo Athlete",
  profileBadgeLabel = "Verified Athlete",
  shortDescription,
  initials,
  profile = {},
  displayOrder,
  isFeatured = false,
  isDirectoryFeatured = false,
}) => ({
  id,
  slug,
  name,
  nickname,
  sport: "Boxing",
  weightClass,
  wins,
  losses,
  record: `${wins}-${losses}`,
  recordDisplay,
  route: buildAthleteRoute(slug),
  gymName,
  gymRoute,
  location,
  locationUrl,
  statusLabel,
  directoryBadgeLabel,
  profileBadgeLabel,
  shortDescription,
  initials,
  profile,
  owner_type: "gym",
  owner_id: "gym_mariposa",
  section_id: "featured_athletes",
  content_status: "demo",
  approval_status: "not_required",
  admin_publish_status: "published",
  visibility_level: "preview_only",
  status_reason: "Demo athlete placeholder",
  display_order: displayOrder,
  is_featured: isFeatured,
  is_directory_featured: isDirectoryFeatured,
  source_note: sourceNote,
  internal_note: "Replace with approved athlete profile data later.",
  created_at: now,
  updated_at: now,
  created_by: "system_demo",
  updated_by: "system_demo",
  locale: "en",
  metadata: { isPlaceholder: true },
});

export const demoAthletes = [
  createAthlete({
    id: "athlete_lukas_bauer",
    slug: "lukas-bauer",
    name: "Lukas Bauer",
    nickname: "The Machine",
    weightClass: "75kg Middleweight",
    wins: 11,
    losses: 3,
    shortDescription:
      "The first Sports Hub demo athlete profile connected to Mariposa Boxing Club.",
    initials: "LB",
    profile: {
      heroImage: {
        src: "",
        altText: "Lukas Bauer athlete profile image placeholder",
        placeholderLabel: "Athlete image pending approval",
        lightboxLabel: "Lukas Bauer profile image",
        previewDescription:
          "Approved athlete photography can be added here later through Sports Hub profile assets.",
      },
      networkNote: "Part of the Sports Hub Network",
      heroFacts: [
        {
          id: "gym",
          label: "Gym",
          value: "BSV Mariposa e.V. / Mariposa Boxing Club",
          icon: "gym",
          action: {
            type: "route",
            target: mariposaRoute,
            ariaLabel: "Open Mariposa Boxing Club profile",
          },
        },
        {
          id: "location",
          label: "Location",
          value: "Munich, Germany",
          icon: "location",
          action: {
            type: "external",
            target: mariposaLocationUrl,
            ariaLabel: "Open Lukas Bauer location in Google Maps",
          },
        },
        {
          id: "weight_class",
          label: "Weight Class",
          value: "75kg Middleweight",
          icon: "trophy",
          action: {
            type: "scroll",
            target: "#athlete-hero-stats",
            ariaLabel: "Jump to athlete stat panel",
          },
        },
      ],
      heroStats: [
        {
          id: "record",
          label: "Record",
          value: "11\u20133",
          secondaryText: "Win \u2013 Loss",
          icon: "trophy",
          action: {
            type: "route",
            target: buildLukasBauerSectionRoute("fight-record"),
            ariaLabel: "Open Lukas Bauer fight record",
          },
        },
        {
          id: "weight_class",
          label: "Weight Class",
          value: "75kg",
          secondaryText: "Middleweight",
          icon: "weight",
        },
        {
          id: "gym",
          label: "Gym",
          value: "BSV Mariposa e.V.",
          secondaryText: "Mariposa Boxing Club",
          noteText: "Connected athlete",
          icon: "gym",
          action: {
            type: "route",
            target: mariposaRoute,
            ariaLabel: "Open Mariposa Boxing Club profile",
          },
        },
        {
          id: "location",
          label: "Location",
          value: "Munich, Germany",
          icon: "location",
        },
      ],
      sectionNav: [
        {
          id: "overview",
          pageKey: "overview",
          label: "Overview",
          route: lukasBauerRoute,
        },
        {
          id: "highlights",
          pageKey: "highlights",
          label: "Highlights & Media",
          route: buildLukasBauerSectionRoute("highlights"),
        },
        {
          id: "fight-record",
          pageKey: "fight-record",
          label: "Fight Record",
          route: buildLukasBauerSectionRoute("fight-record"),
        },
        {
          id: "achievements",
          pageKey: "achievements",
          label: "Achievements",
          route: buildLukasBauerSectionRoute("achievements"),
        },
        {
          id: "connected-gym",
          pageKey: "connected",
          label: "Connected to Mariposa",
          route: buildLukasBauerSectionRoute("connected"),
        },
        {
          id: "contact",
          pageKey: "contact",
          label: "Contact",
          route: lukasBauerContactRoute,
          routeAliases: [lukasBauerLegacyOpportunitiesRoute],
        },
      ],
      story: {
        id: "overview",
        title: "About / Athlete Story",
        paragraphs: [
          "Boxing is discipline. It is focus. It is the daily commitment to be better than yesterday.",
          "Lukas represents the Sports Hub demo pattern for an amateur athlete connected to Mariposa Boxing Club: clear profile context, route-ready media, and controlled visibility.",
          "Known in this demo as a composed middleweight, he steps into the ring with discipline, pressure, and a profile built for future approved highlights.",
        ],
        quote:
          "I train to improve, represent my team with pride, and stay ready for the next challenge.",
        quoteAttribution: "Lukas Bauer",
      },
      media: {
        id: "highlights",
        title: "Highlights & Media",
        actionLabel: "View all",
        actionRoute: buildLukasBauerSectionRoute("highlights"),
        summaryHint: "Full media page includes",
        summaryCategories: ["Fight Highlights", "Training Highlights", "Full Fights"],
        detailDescription:
          "Approved fight clips, training clips, highlight reels, and replays can appear here as Lukas Bauer's Sports Hub media library grows.",
        primary: {
          id: "sparring_highlight",
          title: "Demo highlight reel",
          label: "Main highlight",
          duration: "2:12",
          route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
        },
        items: [
          {
            id: "ring_entry",
            title: "Ring entry",
            duration: "1:08",
            route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
          },
          {
            id: "technical_round",
            title: "Technical round",
            duration: "0:59",
            route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
          },
          {
            id: "training_cut",
            title: "Training cut",
            duration: "1:24",
            route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
          },
        ],
        moreLabel: "+10 More",
        categories: [
          {
            id: "fight-highlights",
            title: "Fight Highlights",
            eyebrow: "Short clips and fight moments",
            description:
              "Short fight clips, event moments, and demo-safe highlight cards connected to Lukas Bauer's profile.",
            items: [
              {
                id: "fight_highlight",
                title: "Demo highlight reel",
                label: "Main highlight",
                description:
                  "Route-ready fight highlight placeholder connected to the Mariposa media page.",
                duration: "2:12",
                route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
                actionLabel: openMediaLabel,
                isFeatured: true,
              },
              {
                id: "ring_entry_full",
                title: "Ring entry",
                label: "Event moment",
                description: "Event entry footage can be attached to the athlete profile later.",
                duration: "1:08",
                route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
                actionLabel: openMediaLabel,
              },
              {
                id: "post_fight_moment",
                title: "Post-fight moment",
                label: "Demo-safe clip",
                description:
                  "A placeholder slot for an approved event moment once the media asset is confirmed.",
                statusLabel: mediaPendingApprovalLabel,
              },
            ],
          },
          {
            id: "training-highlights",
            title: "Training Highlights",
            eyebrow: "Gym work and preparation",
            description:
              "Training clips can show pads, bag work, conditioning, and technical rounds once approved.",
            items: [
              {
                id: "training_clip",
                title: "Pads and combinations",
                label: "Training",
                description: "Training media can be added after athlete and gym approval.",
                statusLabel: mediaPendingApprovalLabel,
              },
              {
                id: "technical_round_full",
                title: "Technical round",
                label: "Training review",
                description: "Technical-round clips can support scouting and visibility context.",
                duration: "0:59",
                route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
                actionLabel: openMediaLabel,
              },
              {
                id: "conditioning_cut",
                title: "Conditioning cut",
                label: "Gym clip",
                description:
                  "A demo-safe slot for conditioning or gym preparation footage after approval.",
                statusLabel: mediaPendingApprovalLabel,
              },
            ],
          },
          {
            id: "full-fights",
            title: "Full Fights",
            eyebrow: "Replay archive",
            description:
              "Full fight replays are separated from short clips and only open when the demo route or approval state is clear.",
            items: [
              {
                id: "bavarian_cup_full_replay",
                title: "Bavarian Cup vs Noah Klein",
                label: "Full fight replay",
                description:
                  "Route-ready demo replay slot; approved full-fight video can replace this placeholder later.",
                duration: "Full replay",
                route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
                replayStatus: "Demo replay route ready",
                actionLabel: watchFullFightLabel,
              },
              {
                id: "munich_open_replay_pending",
                title: "Munich Open vs Elias Martin",
                label: "Full fight",
                description:
                  "Full replay access stays pending until athlete, gym, and event approvals are confirmed.",
                replayStatus: replayPendingApprovalLabel,
                statusLabel: replayPendingApprovalLabel,
              },
              {
                id: "state_championship_replay_pending",
                title: "Bavarian State Championship vs Leon Schaefer",
                label: "Full fight",
                description:
                  "Replay visibility is intentionally held until approved media rights are available.",
                replayStatus: replayPendingApprovalLabel,
                statusLabel: replayPendingApprovalLabel,
              },
            ],
          },
        ],
      },
      fightRecord: {
        id: "fight-record",
        title: "Fight Record",
        subtitle: "Last 6",
        actionLabel: "View full record",
        actionRoute: buildLukasBauerSectionRoute("fight-record"),
        detailDescription:
          "A structured fight archive keeps results, events, and approved replay access connected to the athlete profile after the event is over.",
        replayPendingLabel: replayPendingApprovalLabel,
        rows: [
          {
            id: "fight_noah_klein",
            result: "W",
            method: "TKO",
            opponent: "Noah Klein",
            event: "Bavarian Cup",
            date: "03.05.2024",
            replay: {
              label: watchFullFightLabel,
              route: buildLukasBauerMediaRoute("mariposa-highlight-reel"),
            },
          },
          {
            id: "fight_elias_martin",
            result: "W",
            method: "UD",
            opponent: "Elias Martin",
            event: "Munich Open",
            date: "17.02.2024",
            replay: { label: replayPendingApprovalLabel },
          },
          {
            id: "fight_leon_schaefer",
            result: "L",
            method: "UD",
            opponent: "Leon Schaefer",
            event: "Bavarian State Championship",
            date: "11.11.2023",
            replay: { label: replayPendingApprovalLabel },
          },
          {
            id: "fight_maximilian_vogel",
            result: "W",
            method: "TKO",
            opponent: "Maximilian Vogel",
            event: "Mariposa Cup",
            date: "23.09.2023",
            replay: { label: replayPendingApprovalLabel },
          },
          {
            id: "fight_david_huber",
            result: "W",
            method: "UD",
            opponent: "David Huber",
            event: "Munich Open",
            date: "12.08.2023",
            replay: { label: replayPendingApprovalLabel },
          },
          {
            id: "fight_paul_richter",
            result: "L",
            method: "UD",
            opponent: "Paul Richter",
            event: "Bavarian Cup",
            date: "21.06.2023",
            replay: { label: replayPendingApprovalLabel },
          },
        ],
      },
      achievements: {
        id: "achievements",
        title: "Achievements",
        actionLabel: "View all",
        actionRoute: buildLukasBauerSectionRoute("achievements"),
        detailDescription:
          "Verified milestones can be organized into a fuller achievement archive as approved competition results are confirmed.",
        futureNote: "More approved achievements can be added here after confirmation.",
        items: [
          {
            id: "bavarian_state_2024",
            title: "Bavarian State Championship",
            year: "2024",
            medal: "Gold Medal",
            icon: "trophy",
          },
          {
            id: "munich_city_cup_2023",
            title: "Munich City Cup",
            year: "2023",
            medal: "Gold Medal",
            icon: "medal",
          },
          {
            id: "southern_germany_2023",
            title: "Southern Germany Championships",
            year: "2023",
            medal: "Silver Medal",
            icon: "shield",
          },
        ],
      },
      connectedGym: {
        id: "connected-gym",
        title: "Connected to Mariposa",
        actionLabel: viewGymProfileLabel,
        detailRoute: buildLukasBauerSectionRoute("connected"),
        description:
          "A high-performance boxing club focused on development, discipline, and community.",
        detailDescription:
          "Lukas Bauer's athlete profile connects back to Mariposa Boxing Club so visitors can understand the gym, coach/team context, media, and future event visibility around the athlete.",
        connectionAreas: [
          {
            id: "gym-profile",
            title: "Gym profile",
            description: "Mariposa's public gym page provides the source context for Lukas's profile.",
            route: mariposaRoute,
            actionLabel: viewGymProfileLabel,
          },
          {
            id: "coach-connection",
            title: "Coach connection",
            description:
              "Coach and team context can be connected once approved profile details are available.",
            statusLabel: "Demo-safe placeholder",
          },
          {
            id: "training-environment",
            title: "Team/training environment",
            description:
              "Training environment notes can show where the athlete develops and prepares.",
            statusLabel: "Pending approved content",
          },
          {
            id: "related-media",
            title: "Related media",
            description:
              "Approved Mariposa media can be tied back to Lukas's athlete visibility profile.",
            route: buildLukasBauerSectionRoute("highlights"),
            actionLabel: "View athlete media",
          },
          {
            id: "future-events",
            title: "Future events",
            description:
              "Future fights and events can connect gym visibility with athlete opportunity context.",
            statusLabel: "Events coming soon",
          },
        ],
        supporterInitials: ["TK", "DV", "ES", "JW", "LB"],
        additionalMembersLabel: "+6",
      },
      contact: {
        id: "contact",
        title: "Contact",
        actionLabel: "View contact",
        detailRoute: lukasBauerContactRoute,
        actionRoute: routeConfig.opportunitiesDirectory,
        socialFallbackRoute: routeConfig.opportunitiesDirectory,
        contactSectionLabel: "Controlled Contact Layer",
        contactTitle: "Contact through Sports Hub",
        detailDescription:
          "Contact options are shown through a controlled Sports Hub layer without exposing private athlete contact details.",
        contactCopy:
          "For media, sponsorship, event, collaboration, or opportunity inquiries, contact through Sports Hub.",
        privacyCopy:
          "Sports Hub helps protect athlete privacy by keeping direct contact details private until an approved workflow is active.",
        socialTitle: "Social Profiles",
        socialDescription:
          "Approved social profile links can appear here when they are ready to publish.",
        contactLabel: "Contact through Sports Hub",
        socials: {
          instagram: {
            label: "Instagram",
            url: "",
            enabled: false,
          },
          tiktok: {
            label: "TikTok",
            url: "",
            enabled: false,
          },
          x: {
            label: "X",
            url: "",
            enabled: false,
          },
          youtube: {
            label: "YouTube",
            url: "",
            enabled: false,
          },
          facebook: {
            label: "Facebook",
            url: "",
            enabled: false,
          },
        },
      },
    },
    displayOrder: 10,
    isFeatured: true,
    isDirectoryFeatured: true,
  }),
  createAthlete({
    id: "athlete_milan_weber",
    slug: "milan-weber",
    name: "Milan Weber",
    nickname: "The Prospect",
    weightClass: "Amateur Boxing",
    wins: 16,
    losses: 3,
    displayOrder: 20,
    isFeatured: true,
  }),
];
