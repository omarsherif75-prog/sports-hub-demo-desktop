import {
  mediaArchiveFilters,
  mediaStatusLabels,
  mediaTypeLabels,
} from "../../data/events/eventHubData.js";

function MediaCard({ item }) {
  const isClickable = item.mediaStatus === "available" && Boolean(item.route);
  const Element = isClickable ? "a" : "article";
  const elementProps = isClickable ? { href: item.route } : {};
  const statusLabel =
    item.mediaStatus === "processing"
      ? mediaStatusLabels.processing
      : mediaTypeLabels[item.kind];

  return (
    <Element className={isClickable ? "event-media-card is-clickable" : "event-media-card"} {...elementProps}>
      <span className="event-media-card__thumb" aria-hidden="true">
        {isClickable ? <span className="event-media-card__play">Play</span> : null}
      </span>
      <span className="event-media-card__body">
        <span className={`event-media-card__label event-media-card__label--${item.mediaStatus}`}>
          {statusLabel}
        </span>
        <strong>{item.title}</strong>
        <small>
          {item.dateLabel}
          {item.duration ? ` - ${item.duration}` : ""}
        </small>
      </span>
    </Element>
  );
}

function EventMediaArchive({ activeFilter, event, onFilterChange }) {
  if (event.eventStatus === "upcoming") {
    return (
      <section className="events-panel event-media-archive" id="event-media">
        <header className="events-panel__header">
          <div>
            <p>After the event</p>
            <h2>Replays & Highlights</h2>
          </div>
        </header>
        <div className="events-empty-state events-empty-state--compact" role="status">
          <strong>Event media will appear here after the event.</strong>
          <p>Replay, full-fight, and highlight slots stay hidden until footage is available or processing.</p>
        </div>
      </section>
    );
  }

  const filteredItems =
    activeFilter === "all"
      ? event.media
      : event.media.filter((item) => item.kind === activeFilter);

  return (
    <section className="events-panel event-media-archive" id="event-media">
      <header className="events-panel__header event-media-archive__header">
        <div>
          <p>Event archive</p>
          <h2>Replays & Highlights</h2>
        </div>
        <div className="event-media-archive__filters" aria-label="Media archive filters">
          {mediaArchiveFilters.map((filter) => (
            <button
              className={activeFilter === filter.id ? "events-filter-chip is-active" : "events-filter-chip"}
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              type="button"
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      {filteredItems.length ? (
        <div className="event-media-grid">
          {filteredItems.map((item) => (
            <MediaCard item={item} key={item.id} />
          ))}
        </div>
      ) : (
        <div className="events-empty-state events-empty-state--compact" role="status">
          <strong>No media in this category.</strong>
          <p>Only selected-event media is shown here.</p>
        </div>
      )}
    </section>
  );
}

export default EventMediaArchive;
