import { routeConfig } from "../../config/routeConfig.js";
import { sportsHubEvents } from "../events/eventHubData.js";

const getEventTime = (event) => Date.parse(event.dateTime.iso);

const compareEventsForHomepage = (eventA, eventB) => {
  if (eventA.eventStatus !== eventB.eventStatus) {
    return eventA.eventStatus === "upcoming" ? -1 : 1;
  }

  if (eventA.eventStatus === "upcoming") {
    return getEventTime(eventA) - getEventTime(eventB);
  }

  return getEventTime(eventB) - getEventTime(eventA);
};

const createInitials = (title) =>
  title
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

export const demoEvents = sportsHubEvents.slice().sort(compareEventsForHomepage).slice(0, 4).map((event) => ({
  id: event.id,
  month: event.dateTime.month,
  day: event.dateTime.day,
  dateLabel: event.dateTime.shortDate,
  initials: createInitials(event.title),
  title: event.title,
  location: event.locationLabel,
  city: event.city,
  status: event.statusLabel,
  statusKey: event.statusLabel.replace(/\s+/g, "-").toLowerCase(),
  route: `${routeConfig.eventsDirectory}?event=${encodeURIComponent(event.slug || event.id)}`,
}));
