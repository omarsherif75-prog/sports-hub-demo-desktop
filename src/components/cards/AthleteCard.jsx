import BaseCard from "./BaseCard.jsx";

function AthleteCard({ athlete, labels, variant = "default" }) {
  const initials = athlete.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <BaseCard as="a" href={athlete.route} className={`athlete-card athlete-card--${variant}`}>
      <div className="athlete-card__avatar" aria-hidden="true">
        {initials}
      </div>
      <div className="profile-card__topline">
        <span>{athlete.sport}</span>
        <span>{athlete.content_status}</span>
      </div>
      <div>
        <h3 className="card-title">{athlete.name}</h3>
        <span className="card-link-label">{labels.viewProfile}</span>
      </div>
      <div className="record-badges" aria-label={`${athlete.name} record`}>
        <span className="record-badge record-badge--wins">{athlete.wins}</span>
        <span className="record-badge record-badge--losses">{athlete.losses}</span>
      </div>
    </BaseCard>
  );
}

export default AthleteCard;
