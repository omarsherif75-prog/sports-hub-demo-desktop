import BaseCard from "./BaseCard.jsx";
import { sortByDisplayOrder } from "../../utils/contentFilters.js";

function CoachCard({ coach, labels, variant = "default" }) {
  const initials = coach.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <BaseCard as="a" href={coach.route} className={`coach-card coach-card--${variant}`}>
      <div className="coach-card__avatar" aria-hidden="true">
        {initials}
      </div>
      <div>
        <h3 className="card-title">{coach.name}</h3>
        <p className="card-meta">{coach.role}</p>
      </div>
      {coach.tags?.length ? (
        <div className="profile-tag-row">
          {sortByDisplayOrder(coach.tags).map((tag) => (
            <span className="profile-tag" key={tag.id}>
              {tag.label}
            </span>
          ))}
        </div>
      ) : null}
      <span className="card-link-label">{labels.viewProfile}</span>
    </BaseCard>
  );
}

export default CoachCard;
