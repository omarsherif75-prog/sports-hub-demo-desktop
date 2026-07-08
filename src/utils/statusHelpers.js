import {
  adminPublishStatuses,
  approvalStatuses,
  contentStatuses,
  visibilityLevels,
} from "../data/schemas/contentStatus.js";

export const isPublishedOrPreviewVisible = (item = {}) =>
  item.admin_publish_status === adminPublishStatuses.published &&
  [visibilityLevels.previewOnly, visibilityLevels.public].includes(
    item.visibility_level,
  ) &&
  item.content_status !== contentStatuses.hidden;

export const isPlaceholderOrDemo = (item = {}) =>
  item.content_status === contentStatuses.demo ||
  item.approval_status === approvalStatuses.unclear ||
  item.metadata?.isPlaceholder === true;

export const shouldActivateLink = (item = {}) =>
  Boolean(item.url || item.websiteUrl || item.email || item.phone || item.route) &&
  item.approval_status !== approvalStatuses.rejected &&
  item.linkApproved !== false &&
  item.visibility_level !== visibilityLevels.hidden;
