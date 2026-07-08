import BaseCard from "./BaseCard.jsx";

function HighlightCard({ mediaItem, labels }) {
  return (
    <BaseCard
      as="a"
      href={mediaItem.route}
      className={`highlight-card highlight-card--${mediaItem.slot}`}
    >
      <div className="highlight-card__media" aria-hidden="true">
        <span>{labels.placeholders.media}</span>
      </div>
      <div className="highlight-card__content">
        <span className="card-kicker">{mediaItem.publicLabel}</span>
        <h3 className="card-title">{mediaItem.title}</h3>
      </div>
    </BaseCard>
  );
}

export default HighlightCard;
