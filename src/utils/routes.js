import { routeConfig } from "../config/routeConfig.js";

const cleanSlug = (slug = "") => String(slug).replace(/^\/+|\/+$/g, "");

export const withSearchParams = (route, params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, value);
    }
  });

  const searchString = searchParams.toString();

  if (!searchString) {
    return route;
  }

  return `${route}${route.includes("?") ? "&" : "?"}${searchString}`;
};

export const buildGymRoute = (slug) =>
  `${routeConfig.gymProfileBase}/${cleanSlug(slug)}`;

export const buildGymSectionRoute = (slug, section) => {
  const cleanedSection = cleanSlug(section);

  if (!cleanedSection) {
    return buildGymRoute(slug);
  }

  return `${buildGymRoute(slug)}/${cleanedSection}`;
};

export const buildAthleteRoute = (slug) =>
  `${routeConfig.athleteProfileBase}/${cleanSlug(slug)}`;

export const buildAthleteSectionRoute = (slug, section) => {
  const cleanedSection = cleanSlug(section);

  if (!cleanedSection) {
    return buildAthleteRoute(slug);
  }

  return `${buildAthleteRoute(slug)}/${cleanedSection}`;
};

export const buildCoachRoute = (slug) =>
  `${routeConfig.coachProfileBase}/${cleanSlug(slug)}`;

export const buildMediaRoute = (slug, searchParams) =>
  withSearchParams(`${routeConfig.mediaBase}/${cleanSlug(slug)}`, searchParams);

export const getRoute = (routeKey, fallback = routeConfig.home) =>
  routeConfig[routeKey] || fallback;
