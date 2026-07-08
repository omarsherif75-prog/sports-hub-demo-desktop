function VenueCard({ venue }) {
  return (
    <section className="events-panel venue-card" id="event-venue">
      <header className="events-panel__header">
        <div>
          <p>Venue info</p>
          <h2>Venue</h2>
        </div>
      </header>

      <div className="venue-card__media">
        {venue.image ? <img src={venue.image} alt={`${venue.name} venue`} /> : <span>Venue media pending</span>}
      </div>
      <div className="venue-card__body">
        <strong>{venue.name}</strong>
        <span>
          {venue.city}, {venue.country}
        </span>
        {venue.address ? <p>{venue.address}</p> : null}
        {venue.mapUrl ? (
          <a className="events-button events-button--dark" href={venue.mapUrl} rel="noreferrer" target="_blank">
            Open Map
          </a>
        ) : null}
      </div>
    </section>
  );
}

export default VenueCard;
