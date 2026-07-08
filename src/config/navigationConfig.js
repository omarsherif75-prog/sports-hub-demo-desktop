import { routeConfig } from "./routeConfig.js";

export const navigationConfig = {
  primaryNavItems: [
    {
      id: "athletes",
      label: "Athletes",
      route: routeConfig.athletesDirectory,
      activeWhen: [routeConfig.athletesDirectory],
      displayOrder: 10,
      visible: true,
    },
    {
      id: "gyms",
      label: "Gyms/Clubs",
      route: routeConfig.gymsDirectory,
      activeWhen: [routeConfig.gymsDirectory],
      displayOrder: 20,
      visible: true,
    },
    {
      id: "events",
      label: "Events",
      route: routeConfig.eventsDirectory,
      activeWhen: [routeConfig.eventsDirectory],
      displayOrder: 30,
      visible: true,
    },
    {
      id: "highlights",
      label: "Highlights",
      route: routeConfig.highlightsDirectory,
      activeWhen: [routeConfig.highlightsDirectory, routeConfig.mediaBase],
      displayOrder: 40,
      visible: false,
    },
    {
      id: "opportunities",
      label: "Opportunities",
      route: routeConfig.opportunitiesDirectory,
      activeWhen: [routeConfig.opportunitiesDirectory],
      displayOrder: 50,
      visible: false,
    },
  ],
  utilityItems: [
    {
      id: "search",
      label: "Search",
      route: routeConfig.athletesDirectory,
      displayOrder: 10,
      visible: false,
    },
    {
      id: "login",
      label: "Log In",
      route: routeConfig.login,
      displayOrder: 20,
      visible: false,
    },
    {
      id: "join",
      label: "Join Sports Hub",
      route: routeConfig.join,
      displayOrder: 30,
      visible: false,
      variant: "primary",
    },
  ],
};
