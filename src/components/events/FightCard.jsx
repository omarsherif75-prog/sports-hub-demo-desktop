import { boutStatusLabels } from "../../data/events/eventHubData.js";

const visibleBoutCount = 4;

function Fighter({ athlete }) {
  const name = athlete.route ? (
    <a className="fight-card__fighter-link" href={athlete.route}>
      {athlete.name}
    </a>
  ) : (
    <span>{athlete.name}</span>
  );
  const gym = athlete.gymRoute ? (
    <a className="fight-card__gym-link" href={athlete.gymRoute}>
      {athlete.gym}
    </a>
  ) : (
    <small>{athlete.gym}</small>
  );

  return (
    <span className="fight-card__fighter">
      <strong>{name}</strong>
      {gym}
    </span>
  );
}

function FightCard({ event, fullFightCardRoute, isExpanded, onToggleExpanded }) {
  const hasMoreBouts = event.fightCard.length > visibleBoutCount;
  const visibleBouts = isExpanded
    ? event.fightCard
    : event.fightCard.slice(0, visibleBoutCount);

  return (
    <section className="events-panel fight-card-panel" id="event-fight-card">
      <header className="events-panel__header">
        <div>
          <p>Selected event</p>
          <h2>Fight Card</h2>
        </div>
        <div className="events-panel__actions">
          <span>{event.fightCard.length} bouts</span>
          <a
            aria-label={`View full fight card for ${event.title}`}
            className="events-section-action"
            href={fullFightCardRoute}
          >
            View full fight card
          </a>
        </div>
      </header>

      <div className="fight-card" role="table" aria-label={`${event.title} fight card`}>
        <div className="fight-card__row fight-card__row--head" role="row">
          <span role="columnheader">Bout</span>
          <span role="columnheader">Matchup</span>
          <span role="columnheader">Weight</span>
          <span role="columnheader">Division</span>
          <span role="columnheader">Status</span>
        </div>

        {visibleBouts.map((bout) => (
          <div className="fight-card__row" key={bout.id} role="row">
            <span className="fight-card__number" role="cell">
              {bout.boutNumber}
            </span>
            <span className="fight-card__matchup" role="cell">
              <Fighter athlete={bout.athleteA} />
              <span className="fight-card__versus">vs</span>
              <Fighter athlete={bout.athleteB} />
            </span>
            <span role="cell">{bout.weightClass}</span>
            <span role="cell">{bout.division}</span>
            <span className="fight-card__status-cell" role="cell">
              <strong className={`fight-card__status fight-card__status--${bout.boutStatus}`}>
                {boutStatusLabels[bout.boutStatus]}
              </strong>
              {event.eventStatus === "past" && bout.result ? <small>{bout.result}</small> : null}
            </span>
          </div>
        ))}
      </div>

      {hasMoreBouts ? (
        <button
          className="events-button events-button--outline fight-card__toggle"
          onClick={onToggleExpanded}
          type="button"
        >
          {isExpanded ? "Show Condensed Card" : "Show All Bouts"}
        </button>
      ) : null}
    </section>
  );
}

export default FightCard;
