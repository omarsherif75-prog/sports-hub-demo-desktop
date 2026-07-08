const previewCount = 4;

function AthletePreview({ athlete }) {
  const Element = athlete.route ? "a" : "article";
  const elementProps = athlete.route ? { href: athlete.route } : {};

  return (
    <Element className="events-athlete-card" {...elementProps}>
      <span className="events-athlete-card__avatar" aria-hidden="true">
        {athlete.initials}
      </span>
      <span className="events-athlete-card__body">
        <span>{athlete.weightClass}</span>
        <strong>{athlete.name}</strong>
        <small>{athlete.gym}</small>
        <em>{athlete.route ? "View profile" : "Profile preview"}</em>
      </span>
      <span className="events-athlete-card__record">{athlete.record}</span>
    </Element>
  );
}

function FeaturedAthletes({
  athletes,
  featuredAthletesRoute,
  isExpanded,
  onToggleExpanded,
}) {
  const hasMoreAthletes = athletes.length > previewCount;
  const visibleAthletes = isExpanded ? athletes : athletes.slice(0, previewCount);

  return (
    <section className="events-panel" id="event-featured-athletes">
      <header className="events-panel__header">
        <div>
          <p>Selected athletes</p>
          <h2>Featured Athletes</h2>
        </div>
        <div className="events-panel__actions">
          {hasMoreAthletes ? (
            <button className="events-text-button" onClick={onToggleExpanded} type="button">
              {isExpanded ? "Show Less" : "Show All"}
            </button>
          ) : null}
          <a
            aria-label="Explore featured athletes for the selected event"
            className="events-section-action"
            href={featuredAthletesRoute}
          >
            Explore featured athletes
          </a>
        </div>
      </header>

      <div className="events-athlete-grid">
        {visibleAthletes.map((athlete) => (
          <AthletePreview athlete={athlete} key={athlete.id} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedAthletes;
