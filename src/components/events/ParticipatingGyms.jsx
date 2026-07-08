const previewCount = 6;

function GymPreview({ gym }) {
  const Element = gym.route ? "a" : "article";
  const elementProps = gym.route ? { href: gym.route } : {};

  return (
    <Element className="events-gym-card" {...elementProps}>
      <span className="events-gym-card__mark" aria-hidden="true">
        {gym.initials}
      </span>
      <span>
        <strong>{gym.name}</strong>
        <small>{gym.city}</small>
      </span>
      <em>{gym.route ? "Open gym profile" : "Club preview"}</em>
    </Element>
  );
}

function ParticipatingGyms({
  gyms,
  isExpanded,
  onToggleExpanded,
  participatingGymsRoute,
}) {
  const hasMoreGyms = gyms.length > previewCount;
  const visibleGyms = isExpanded ? gyms : gyms.slice(0, previewCount);

  return (
    <section className="events-panel" id="event-participating-gyms">
      <header className="events-panel__header">
        <div>
          <p>Connected clubs</p>
          <h2>Participating Gyms</h2>
        </div>
        <div className="events-panel__actions">
          {hasMoreGyms ? (
            <button className="events-text-button" onClick={onToggleExpanded} type="button">
              {isExpanded ? "Show Less" : "Show All"}
            </button>
          ) : null}
          <a
            aria-label="Explore participating gyms for the selected event"
            className="events-section-action"
            href={participatingGymsRoute}
          >
            Explore participating gyms
          </a>
        </div>
      </header>

      <div className="events-gym-grid">
        {visibleGyms.map((gym) => (
          <GymPreview gym={gym} key={gym.id} />
        ))}
      </div>
    </section>
  );
}

export default ParticipatingGyms;
