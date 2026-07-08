function DetailItem({ label, children }) {
  return (
    <div className="event-detail-item">
      <span>{label}</span>
      <strong>{children}</strong>
    </div>
  );
}

function EventDetailsPanel({ event }) {
  const hasMap = Boolean(event.venue.mapUrl);
  const hasContact = event.eventStatus === "upcoming" && event.contactLink?.href;

  return (
    <aside className="events-panel event-details-panel" id="event-details">
      <header className="events-panel__header">
        <div>
          <p>Event hub</p>
          <h2>Event Details</h2>
        </div>
      </header>

      <div className="event-details-panel__list">
        <DetailItem label="Date">{event.dateTime.displayDate}</DetailItem>
        <DetailItem label="Time">{event.dateTime.displayTime}</DetailItem>
        <DetailItem label="Venue">
          {event.venue.name}, {event.venue.city}
        </DetailItem>
        {event.venue.address ? <DetailItem label="Address">{event.venue.address}</DetailItem> : null}
        <DetailItem label="Host">{event.host.name}</DetailItem>
        <DetailItem label="Clubs">{event.participatingGyms.length} participating clubs</DetailItem>
      </div>

      <div className="event-details-panel__actions">
        {hasMap ? (
          <a className="events-button events-button--dark" href={event.venue.mapUrl} rel="noreferrer" target="_blank">
            Open Map
          </a>
        ) : null}
        {hasContact ? (
          <a className="events-button events-button--outline" href={event.contactLink.href}>
            {event.contactLink.label || "Contact Host"}
          </a>
        ) : null}
      </div>
    </aside>
  );
}

export default EventDetailsPanel;
