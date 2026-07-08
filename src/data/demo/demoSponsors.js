import { labelsConfig } from "../../config/labelsConfig.js";

const now = "2026-06-01T00:00:00.000Z";
const sourceNote = "Fictional placeholder content for Mariposa demo";

const createSponsor = ({ id, displayOrder }) => ({
  id,
  slug: id.replace("sponsor_", ""),
  name: "",
  placeholderText: labelsConfig.addLogoHere,
  websiteUrl: "",
  approved: false,
  linkApproved: false,
  owner_type: "gym",
  owner_id: "gym_mariposa",
  section_id: "sponsors",
  content_status: "demo",
  approval_status: "unclear",
  admin_publish_status: "published",
  visibility_level: "preview_only",
  status_reason: "Sponsor placeholder awaiting approval",
  display_order: displayOrder,
  is_featured: false,
  source_note: sourceNote,
  internal_note: "Sponsor footer visibility is controlled by page context.",
  created_at: now,
  updated_at: now,
  created_by: "system_demo",
  updated_by: "system_demo",
  locale: "en",
  metadata: { isPlaceholder: true },
});

export const demoSponsors = [
  createSponsor({ id: "sponsor_placeholder_one", displayOrder: 10 }),
  createSponsor({ id: "sponsor_placeholder_two", displayOrder: 20 }),
  createSponsor({ id: "sponsor_placeholder_three", displayOrder: 30 }),
];
