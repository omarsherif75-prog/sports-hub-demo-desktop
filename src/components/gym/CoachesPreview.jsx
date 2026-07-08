import CoachCard from "../cards/CoachCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";
import { filterVisibleItems } from "../../utils/contentFilters.js";

function CoachesPreview({ coaches, labels, description, onSwitchTab }) {
  return (
    <div className="coaches-preview">
      <div className="section__header">
        <div>
          <h2 className="section__title">{labels.sections.coaches}</h2>
          <p className="section__description">{description}</p>
        </div>
        <ActionLink
          target="coaches"
          behaviorType={routeBehaviorTypes.switchTab}
          onSwitchTab={onSwitchTab}
        >
          {labels.viewCoaches}
        </ActionLink>
      </div>
      <div className="coach-grid">
        {filterVisibleItems(coaches).map((coach) => (
          <CoachCard coach={coach} labels={labels} variant="preview" key={coach.id} />
        ))}
      </div>
    </div>
  );
}

export default CoachesPreview;
