import { useEffect, useMemo, useState } from "react";
import EventCardRail from "../components/events/EventCardRail.jsx";
import EventDetailsPanel from "../components/events/EventDetailsPanel.jsx";
import EventFilters from "../components/events/EventFilters.jsx";
import EventHero from "../components/events/EventHero.jsx";
import EventMediaArchive from "../components/events/EventMediaArchive.jsx";
import EventSectionNav from "../components/events/EventSectionNav.jsx";
import EventSupportStrip from "../components/events/EventSupportStrip.jsx";
import FeaturedAthletes from "../components/events/FeaturedAthletes.jsx";
import FightCard from "../components/events/FightCard.jsx";
import ParticipatingGyms from "../components/events/ParticipatingGyms.jsx";
import VenueCard from "../components/events/VenueCard.jsx";
import { routeConfig } from "../config/routeConfig.js";
import { eventSupportStrip, sportsHubEvents } from "../data/events/eventHubData.js";

const normalizeSearchText = (value) => value.trim().toLowerCase();
const defaultSelectedEventId = sportsHubEvents[0]?.id || "";

const getEventTime = (event) => Date.parse(event.dateTime.iso);

const compareEventsForDisplay = (eventA, eventB) => {
  if (eventA.eventStatus !== eventB.eventStatus) {
    return eventA.eventStatus === "upcoming" ? -1 : 1;
  }

  if (eventA.eventStatus === "upcoming") {
    return getEventTime(eventA) - getEventTime(eventB);
  }

  return getEventTime(eventB) - getEventTime(eventA);
};

const getSelectedEventIdFromSearch = (search) => {
  const selectedEventSlug = new URLSearchParams(search).get("event");

  if (!selectedEventSlug) {
    return "";
  }

  return (
    sportsHubEvents.find(
      (event) => event.slug === selectedEventSlug || event.id === selectedEventSlug,
    )?.id || ""
  );
};

const buildSelectedEventRoute = (route, event) =>
  `${route}?event=${encodeURIComponent(event.slug || event.id)}`;

const buildEventSearchText = (event) =>
  [
    event.title,
    event.city,
    event.locationLabel,
    event.venue.name,
    event.venue.address,
    event.host.name,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

function EventsEmptyHero({ onClearFilters }) {
  return (
    <section className="events-hero events-hero--empty" aria-labelledby="events-empty-title">
      <div className="events-hero__overlay" aria-hidden="true" />
      <div className="events-hero__inner">
        <div className="events-hero__content">
          <span className="events-status-badge">Sports Hub Events</span>
          <h1 id="events-empty-title">No matching event selected</h1>
          <p className="events-hero__description">
            Adjust the explorer filters to select an event and update the fight card, details,
            clubs, athletes, venue, and media archive together.
          </p>
          <div className="events-hero__actions">
            <button className="events-button events-button--primary" onClick={onClearFilters} type="button">
              Clear filters
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function EventsPage({ currentSearch = "" }) {
  const querySelectedEventId = useMemo(
    () => getSelectedEventIdFromSearch(currentSearch),
    [currentSearch],
  );
  const [activeStatusTab, setActiveStatusTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [selectedEventId, setSelectedEventId] = useState(
    querySelectedEventId || defaultSelectedEventId,
  );
  const [isFightCardExpanded, setIsFightCardExpanded] = useState(false);
  const [areAthletesExpanded, setAreAthletesExpanded] = useState(false);
  const [areGymsExpanded, setAreGymsExpanded] = useState(false);
  const [activeMediaFilter, setActiveMediaFilter] = useState("all");

  const eventCounts = useMemo(
    () =>
      sportsHubEvents.reduce(
        (counts, event) => ({
          ...counts,
          all: counts.all + 1,
          [event.eventStatus]: (counts[event.eventStatus] || 0) + 1,
        }),
        { all: 0 },
      ),
    [],
  );

  const locationOptions = useMemo(
    () =>
      Array.from(new Set(sportsHubEvents.map((event) => event.city).filter(Boolean))).sort(
        (a, b) => a.localeCompare(b),
      ),
    [],
  );

  const visibleEvents = useMemo(() => {
    const query = normalizeSearchText(searchQuery);

    return sportsHubEvents
      .filter((event) => {
        const matchesStatus = activeStatusTab === "all" || event.eventStatus === activeStatusTab;
        const matchesLocation = locationFilter === "all" || event.city === locationFilter;
        const matchesSearch = !query || buildEventSearchText(event).includes(query);

        return matchesStatus && matchesLocation && matchesSearch;
      })
      .sort(compareEventsForDisplay);
  }, [activeStatusTab, locationFilter, searchQuery]);

  useEffect(() => {
    if (querySelectedEventId) {
      setSelectedEventId(querySelectedEventId);
    }
  }, [querySelectedEventId]);

  useEffect(() => {
    if (!visibleEvents.length) {
      if (selectedEventId) {
        setSelectedEventId("");
      }

      return;
    }

    if (!visibleEvents.some((event) => event.id === selectedEventId)) {
      setSelectedEventId(visibleEvents[0].id);
    }
  }, [selectedEventId, visibleEvents]);

  useEffect(() => {
    setIsFightCardExpanded(false);
    setAreAthletesExpanded(false);
    setAreGymsExpanded(false);
    setActiveMediaFilter("all");
  }, [selectedEventId]);

  const selectedEvent = selectedEventId
    ? sportsHubEvents.find((event) => event.id === selectedEventId) || null
    : null;

  const clearFilters = () => {
    setSearchQuery("");
    setLocationFilter("all");
  };

  return (
    <article className="events-page">
      <section className="events-explorer" aria-labelledby="events-explorer-title">
        <div className="events-explorer__header">
          <div>
            <p>Event explorer</p>
            <h2 id="events-explorer-title">Select an event home</h2>
          </div>
          <span>Boxing-first demo data</span>
        </div>
        <EventFilters
          activeStatusTab={activeStatusTab}
          eventCounts={eventCounts}
          locationFilter={locationFilter}
          locationOptions={locationOptions}
          onLocationChange={setLocationFilter}
          onSearchChange={setSearchQuery}
          onStatusTabChange={setActiveStatusTab}
          searchQuery={searchQuery}
        />
        <EventCardRail
          events={visibleEvents}
          onClearFilters={clearFilters}
          onSelectEvent={setSelectedEventId}
          selectedEventId={selectedEventId}
        />
      </section>

      {selectedEvent ? (
        <EventHero event={selectedEvent} />
      ) : (
        <EventsEmptyHero onClearFilters={clearFilters} />
      )}

      {selectedEvent ? (
        <div className="events-selected" key={selectedEvent.id}>
          <div className="events-selected__top">
            <EventSectionNav />
            <FightCard
              event={selectedEvent}
              fullFightCardRoute={buildSelectedEventRoute(routeConfig.eventFightCard, selectedEvent)}
              isExpanded={isFightCardExpanded}
              onToggleExpanded={() => setIsFightCardExpanded((current) => !current)}
            />
            <EventDetailsPanel event={selectedEvent} />
          </div>

          <div className="events-selected__supporting">
            <FeaturedAthletes
              athletes={selectedEvent.featuredAthletes}
              featuredAthletesRoute={buildSelectedEventRoute(
                routeConfig.eventFeaturedAthletes,
                selectedEvent,
              )}
              isExpanded={areAthletesExpanded}
              onToggleExpanded={() => setAreAthletesExpanded((current) => !current)}
            />
            <ParticipatingGyms
              gyms={selectedEvent.participatingGyms}
              participatingGymsRoute={buildSelectedEventRoute(
                routeConfig.eventParticipatingGyms,
                selectedEvent,
              )}
              isExpanded={areGymsExpanded}
              onToggleExpanded={() => setAreGymsExpanded((current) => !current)}
            />
            <VenueCard venue={selectedEvent.venue} />
          </div>

          <EventMediaArchive
            activeFilter={activeMediaFilter}
            event={selectedEvent}
            onFilterChange={setActiveMediaFilter}
          />
        </div>
      ) : null}

      <EventSupportStrip strip={eventSupportStrip} />
    </article>
  );
}

export default EventsPage;
