import BaseCard from "./BaseCard.jsx";

function ClubHighlightCard({ item, labels }) {
  return (
    <BaseCard as="a" href={item.route} className="club-highlight-card">
      <span className="club-highlight-card__index">{item.display_order / 10}</span>
      <h3 className="card-title">{item.title}</h3>
      <p>{item.description}</p>
      <span className="card-link-label">{labels.openPage}</span>
    </BaseCard>
  );
}

export default ClubHighlightCard;
