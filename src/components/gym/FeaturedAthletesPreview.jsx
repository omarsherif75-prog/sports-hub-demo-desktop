import AthleteCard from "../cards/AthleteCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";
import { filterFeaturedItems } from "../../utils/contentFilters.js";

function FeaturedAthletesPreview({ athletes, labels, onSwitchTab }) {
  return (
    <div className="preview-panel preview-panel--athletes">
      <div className="preview-panel__header">
        <div>
          <h3>{labels.sections.featuredAthletes}</h3>
          <p>Two demo athletes show the future profile pattern.</p>
        </div>
        <ActionLink
          target="athletes"
          behaviorType={routeBehaviorTypes.switchTab}
          onSwitchTab={onSwitchTab}
        >
          {labels.viewAllAthletes}
        </ActionLink>
      </div>
      <div className="athlete-list">
        {filterFeaturedItems(athletes).map((athlete) => (
          <AthleteCard
            athlete={athlete}
            labels={labels}
            variant="preview"
            key={athlete.id}
          />
        ))}
      </div>
    </div>
  );
}

export default FeaturedAthletesPreview;
