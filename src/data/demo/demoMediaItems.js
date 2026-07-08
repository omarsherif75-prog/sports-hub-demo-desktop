import { buildMediaRoute } from "../../utils/routes.js";

const now = "2026-06-01T00:00:00.000Z";
const sourceNote = "Fictional placeholder content for Mariposa demo";
const mariposaMediaSource = "gym:mariposa";
const buildMariposaMediaRoute = (slug) =>
  buildMediaRoute(slug, { source: mariposaMediaSource });

const createMediaItem = ({
  id,
  slug,
  title,
  slot,
  publicLabel,
  displayOrder,
  isFeatured,
}) => ({
  id,
  slug,
  title,
  slot,
  publicLabel,
  mediaType: "video_placeholder",
  route: buildMariposaMediaRoute(slug),
  owner_type: "gym",
  owner_id: "gym_mariposa",
  section_id: "media_highlights",
  content_status: "demo",
  approval_status: "not_required",
  admin_publish_status: "published",
  visibility_level: "preview_only",
  status_reason: "Demo media placeholder",
  display_order: displayOrder,
  is_featured: isFeatured,
  source_note: sourceNote,
  internal_note: "Replace with approved media asset later.",
  created_at: now,
  updated_at: now,
  created_by: "system_demo",
  updated_by: "system_demo",
  locale: "en",
  metadata: { isPlaceholder: true },
});

export const demoMediaItems = [
  createMediaItem({
    id: "media_mariposa_highlight_reel",
    slug: "mariposa-highlight-reel",
    title: "Mariposa Highlight Reel",
    slot: "mainHighlight",
    publicLabel: "Featured Reel",
    displayOrder: 10,
    isFeatured: true,
  }),
  createMediaItem({
    id: "media_training_clip",
    slug: "training-clip",
    title: "Training Clip",
    slot: "sideTop",
    publicLabel: "Training",
    displayOrder: 20,
    isFeatured: false,
  }),
  createMediaItem({
    id: "media_gym_vibe",
    slug: "gym-vibe",
    title: "Gym Vibe",
    slot: "sideBottom",
    publicLabel: "Club Atmosphere",
    displayOrder: 30,
    isFeatured: false,
  }),
];
