import CoachCard from "../../cards/CoachCard.jsx";
import SectionContainer from "../../layout/SectionContainer.jsx";
import ActionLink from "../../shared/ActionLink.jsx";
import TrustNote from "../../shared/TrustNote.jsx";
import { routeBehaviorTypes } from "../../../data/schemas/routeBehaviorTypes.js";
import { filterVisibleItems } from "../../../utils/contentFilters.js";

function CoachesTabContent({ coaches, labels, description, trustNote, onSwitchTab }) {
  return (
    <SectionContainer
      title={labels.sections.coaches}
      description={description}
      variant="tab-panel"
      actions={
        <ActionLink
          target="overview"
          behaviorType={routeBehaviorTypes.switchTab}
          onSwitchTab={onSwitchTab}
        >
          {labels.backToOverview}
        </ActionLink>
      }
    >
      <TrustNote>{trustNote}</TrustNote>
      <div className="tab-card-grid tab-card-grid--coaches">
        {filterVisibleItems(coaches).map((coach) => (
          <CoachCard coach={coach} labels={labels} key={coach.id} />
        ))}
      </div>
    </SectionContainer>
  );
}

export default CoachesTabContent;
