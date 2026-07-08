import { eventHeroImageFallback } from "../../data/events/eventHubData.js";

function EventCard({ event, isSelected, onSelect }) {
  const cardImage = event.coverImage || event.heroImage || eventHeroImageFallback.src;
  const cardStyle = {
    "--event-card-image": `url(${cardImage})`,
  };

  return (
    <button
      aria-pressed={isSelected}
      className={isSelected ? "event-card is-selected" : "event-card"}
      onClick={() => onSelect(event.id)}
      style={cardStyle}
      type="button"
    >
      <span className="event-card__media" aria-hidden="true" />
      <span className="event-card__body">
        <span className="event-card__topline">
          <span className={`events-status-badge events-status-badge--${event.statusLabel.replace(/\s+/g, "-").toLowerCase()}`}>
            {event.statusLabel}
          </span>
          <span>{event.dateTime.cardDate}</span>
          {isSelected ? <span className="event-card__selected">Selected</span> : null}
        </span>
        <strong>{event.title}</strong>
        <span className="event-card__location">{event.locationLabel}</span>
      </span>
    </button>
  );
}

export default EventCard;
