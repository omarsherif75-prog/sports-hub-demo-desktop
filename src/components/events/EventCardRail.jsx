import { useEffect, useRef, useState } from "react";
import EventCard from "./EventCard.jsx";

function EventCardRail({ events, onClearFilters, onSelectEvent, selectedEventId }) {
  const railRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    hasOverflow: false,
    canScrollBackward: false,
    canScrollForward: false,
  });

  useEffect(() => {
    const rail = railRef.current;

    if (!rail) {
      return undefined;
    }

    const updateScrollState = () => {
      const maxScrollLeft = rail.scrollWidth - rail.clientWidth;

      setScrollState({
        hasOverflow: maxScrollLeft > 1,
        canScrollBackward: rail.scrollLeft > 1,
        canScrollForward: rail.scrollLeft < maxScrollLeft - 1,
      });
    };

    updateScrollState();
    rail.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateScrollState);

    if (resizeObserver) {
      resizeObserver.observe(rail);
    }

    return () => {
      rail.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);

      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [events.length]);

  const scrollRail = (direction) => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    rail.scrollBy({
      left: rail.clientWidth * 0.78 * direction,
      behavior: "smooth",
    });
  };

  if (!events.length) {
    return (
      <div className="events-empty-state" role="status">
        <strong>No events match those filters.</strong>
        <p>Try a different search term or location to bring event cards back into view.</p>
        <button className="events-button events-button--dark" onClick={onClearFilters} type="button">
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <div
      className={
        scrollState.hasOverflow
          ? "event-card-rail-shell has-overflow"
          : "event-card-rail-shell"
      }
    >
      {scrollState.hasOverflow ? (
        <div className="event-card-rail__controls" aria-label="Event rail controls">
          <button
            aria-label="Scroll events left"
            disabled={!scrollState.canScrollBackward}
            onClick={() => scrollRail(-1)}
            type="button"
          >
            {"<"}
          </button>
          <button
            aria-label="Scroll events right"
            disabled={!scrollState.canScrollForward}
            onClick={() => scrollRail(1)}
            type="button"
          >
            {">"}
          </button>
        </div>
      ) : null}
      <div className="event-card-rail" aria-label="Select an event" ref={railRef}>
        {events.map((event) => (
          <EventCard
            event={event}
            isSelected={selectedEventId === event.id}
            key={event.id}
            onSelect={onSelectEvent}
          />
        ))}
      </div>
    </div>
  );
}

export default EventCardRail;
