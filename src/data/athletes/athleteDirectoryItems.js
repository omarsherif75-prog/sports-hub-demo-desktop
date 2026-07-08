import { demoAthletes } from "../demo/demoAthletes.js";

const buildAthleteDirectoryItem = (athlete) => ({
  id: `athlete_directory_${athlete.slug}`,
  name: athlete.name,
  profileLine: athlete.nickname
    ? `"${athlete.nickname}" · ${athlete.statusLabel}`
    : athlete.statusLabel,
  typeLabel: `${athlete.sport} · ${athlete.weightClass}`,
  location: athlete.location,
  route: athlete.route,
  actionLabel: "View athlete profile",
  shortDescription:
    athlete.shortDescription ||
    `${athlete.name} is a demo athlete profile connected to ${athlete.gymName}.`,
  logo: {
    src: "",
    altText: `${athlete.name} profile placeholder`,
    placeholderLabel: athlete.initials || athlete.name.charAt(0),
    content_status: athlete.content_status,
    approval_status: athlete.approval_status,
    visibility_level: athlete.visibility_level,
  },
  badges: [
    {
      id: `${athlete.id}_directory_badge`,
      label: athlete.directoryBadgeLabel || "Featured Athlete",
      tone: "demo",
      content_status: athlete.content_status,
      approval_status: athlete.approval_status,
      admin_publish_status: athlete.admin_publish_status,
      visibility_level: athlete.visibility_level,
      display_order: 10,
      is_featured: true,
    },
  ],
  details: [
    { id: `${athlete.id}_gym`, label: "Gym", value: athlete.gymName },
    { id: `${athlete.id}_location`, label: "Location", value: athlete.location },
    { id: `${athlete.id}_record`, label: "Record", value: athlete.recordDisplay || athlete.record },
  ],
  content_status: athlete.content_status,
  approval_status: athlete.approval_status,
  admin_publish_status: athlete.admin_publish_status,
  visibility_level: athlete.visibility_level,
  display_order: athlete.display_order,
  is_featured: athlete.is_directory_featured,
  source_note: athlete.source_note,
  internal_note:
    "Future athletes can be added by extending demo athlete data and marking them directory featured.",
});

export const athleteDirectoryItems = demoAthletes
  .filter((athlete) => athlete.is_directory_featured)
  .map(buildAthleteDirectoryItem);
