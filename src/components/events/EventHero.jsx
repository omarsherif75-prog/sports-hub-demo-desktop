import { eventHeroImageFallback } from "../../data/events/eventHubData.js";

function EventHero({ event }) {
  const heroImage = event.heroImage || eventHeroImageFallback.src;
  const hasAvailableMedia = event.media?.some(
    (item) => item.mediaStatus === "available" && item.kind !== "results",
  );
  const heroStyle = {
    "--event-hero-image": `url(${heroImage})`,
  };
  const hostContent = event.host.route ? (
    <a href={event.host.route}>{event.host.name}</a>
  ) : (
    <span>{event.host.name}</span>
  );

  return (
    <section className="events-hero" aria-labelledby="events-hero-title" style={heroStyle}>
      <div className="events-hero__image" role="img" aria-label={eventHeroImageFallback.altText} />
      <div className="events-hero__overlay" aria-hidden="true" />
      <div className="events-hero__inner">
        <div className="events-hero__content" key={event.id}>
          <span className={`events-status-badge events-status-badge--${event.statusLabel.replace(/\s+/g, "-").toLowerCase()}`}>
            {event.statusLabel}
          </span>
          <h1 id="events-hero-title">{event.title}</h1>
          <div className="events-hero__meta" aria-label="Selected event summary">
            <span>{event.dateTime.displayDate}</span>
            <span>{event.dateTime.displayTime}</span>
            <span>
              {event.venue.name}, {event.venue.city}
            </span>
          </div>
          <p className="events-hero__host">Hosted by {hostContent}</p>
          <p className="events-hero__description">{event.description}</p>
          <div className="events-hero__actions">
            <a className="events-button events-button--primary" href="#event-fight-card">
              {event.primaryCtaLabel}
            </a>
            {hasAvailableMedia ? (
              <a className="events-button events-button--secondary" href="#event-media">
                Watch Highlights
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EventHero;
