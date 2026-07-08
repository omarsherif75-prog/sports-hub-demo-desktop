import { isPublishedOrPreviewVisible } from "./statusHelpers.js";

export const sortByDisplayOrder = (items = []) =>
  [...items].sort(
    (a, b) => (a.display_order ?? a.displayOrder ?? 0) - (b.display_order ?? b.displayOrder ?? 0),
  );

export const filterVisibleItems = (items = []) =>
  sortByDisplayOrder(items).filter(isPublishedOrPreviewVisible);

export const filterFeaturedItems = (items = []) =>
  filterVisibleItems(items).filter((item) => Boolean(item.is_featured));
