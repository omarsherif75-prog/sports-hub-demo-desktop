import { buildGymRoute } from "../../utils/routes.js";

export const gymDirectoryItems = [
  {
    id: "gym_directory_mariposa",
    name: "Mariposa Boxing Club",
    profileLine: "Founding Demo Gym · Munich, Germany",
    typeLabel: "Boxing Gym",
    location: "Munich, Germany",
    route: buildGymRoute("mariposa"),
    actionLabel: "View gym profile",
    shortDescription:
      "The first Sports Hub founding gym demo, showing how gyms, athletes, coaches, media, sponsors, and contact points can connect in one approval-aware profile.",
    logo: {
      src: "",
      altText: "Mariposa Boxing Club logo placeholder",
      placeholderLabel: "Add logo here",
      content_status: "demo",
      approval_status: "pending",
      visibility_level: "preview_only",
    },
    badges: [
      {
        id: "founding_demo_gym",
        label: "Founding Demo Gym",
        tone: "founding",
        content_status: "demo",
        approval_status: "not_required",
        admin_publish_status: "published",
        visibility_level: "preview_only",
        display_order: 10,
        is_featured: true,
      },
    ],
    content_status: "demo",
    approval_status: "not_required",
    admin_publish_status: "published",
    visibility_level: "preview_only",
    display_order: 10,
    is_featured: true,
    source_note: "Featured demo gym for the Sports Hub x Mariposa pitch flow.",
    internal_note: "Future gyms can be added to this directory data without changing page markup.",
  },
];
