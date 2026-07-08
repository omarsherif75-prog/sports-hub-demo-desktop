import { eventHeroImageFallback } from "../../data/events/eventHubData.js";

function EventCard({ event, isSelected, onSelect }) {
  const cardImage = event.coverImage || event.heroImage || eventHeroImageFallback.src;
  const cardStyle = {
    "--event-card-image": `url(${cardImage})`,
  };
  const statusClassName = event.statusLabel.replace(/\s+/g, "-").toLowerCase();

  return (
    <button
      aria-pressed={isSelected}
      className={isSelected ? "event-card is-selected" : "event-card"}
      onClick={() => onSelect(event.id)}
      style={cardStyle}
      type="button"
    >
      <span className="event-card__media">
        <span className={`events-status-badge events-status-badge--${statusClassName}`}>
          {event.statusLabel}
        </span>
        {isSelected ? <span className="event-card__selected">Selected</span> : null}
      </span>
      <span className="event-card__body">
        <strong>{event.title}</strong>
        <span className="event-card__date">{event.dateTime.cardDate}</span>
        <span className="event-card__location">{event.locationLabel}</span>
      </span>
    </button>
  );
}

export default EventCard;
