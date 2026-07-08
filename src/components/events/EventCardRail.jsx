import EventCard from "./EventCard.jsx";

function EventCardRail({ events, onClearFilters, onSelectEvent, selectedEventId }) {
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
    <div className="event-card-rail" aria-label="Select an event">
      {events.map((event) => (
        <EventCard
          event={event}
          isSelected={selectedEventId === event.id}
          key={event.id}
          onSelect={onSelectEvent}
        />
      ))}
    </div>
  );
}

export default EventCardRail;
