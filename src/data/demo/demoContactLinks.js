import { labelsConfig } from "../../config/labelsConfig.js";
import { routeBehaviorTypes } from "../schemas/routeBehaviorTypes.js";

const now = "2026-06-01T00:00:00.000Z";
const sourceNote = "Fictional placeholder content for Mariposa demo";

const createContactLink = ({ id, label, type, placeholderLabel, displayOrder }) => ({
  id,
  slug: id.replace("contact_", ""),
  label,
  type,
  value: "",
  url: "",
  behaviorType: routeBehaviorTypes.inactivePlaceholder,
  placeholderLabel,
  isActive: false,
  owner_type: "gym",
  owner_id: "gym_mariposa",
  section_id: "contact_links",
  content_status: "demo",
  approval_status: "unclear",
  admin_publish_status: "published",
  visibility_level: "preview_only",
  status_reason: "Inactive Version 1 contact placeholder",
  display_order: displayOrder,
  is_featured: false,
  source_note: sourceNote,
  internal_note: "All contact links should remain inactive placeholders in Version 1.",
  created_at: now,
  updated_at: now,
  created_by: "system_demo",
  updated_by: "system_demo",
  locale: "en",
  metadata: { isPlaceholder: true },
});

export const demoContactLinks = [
  createContactLink({
    id: "contact_instagram",
    label: "Instagram",
    type: "social",
    placeholderLabel: labelsConfig.addLink,
    displayOrder: 10,
  }),
  createContactLink({
    id: "contact_tiktok",
    label: "TikTok",
    type: "social",
    placeholderLabel: labelsConfig.addLink,
    displayOrder: 20,
  }),
  createContactLink({
    id: "contact_email",
    label: "Email",
    type: "email",
    placeholderLabel: labelsConfig.addEmail,
    displayOrder: 30,
  }),
  createContactLink({
    id: "contact_phone",
    label: "Phone",
    type: "phone",
    placeholderLabel: labelsConfig.addNumber,
    displayOrder: 40,
  }),
  createContactLink({
    id: "contact_official_website",
    label: "Official Website",
    type: "website",
    placeholderLabel: labelsConfig.addLink,
    displayOrder: 50,
  }),
  createContactLink({
    id: "contact_google_maps",
    label: "Google Maps",
    type: "maps",
    placeholderLabel: labelsConfig.addLink,
    displayOrder: 60,
  }),
];
