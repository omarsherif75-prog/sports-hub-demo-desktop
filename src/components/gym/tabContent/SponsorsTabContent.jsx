import SponsorLogoCard from "../../cards/SponsorLogoCard.jsx";
import SectionContainer from "../../layout/SectionContainer.jsx";
import ActionLink from "../../shared/ActionLink.jsx";
import TrustNote from "../../shared/TrustNote.jsx";
import { routeBehaviorTypes } from "../../../data/schemas/routeBehaviorTypes.js";
import { filterVisibleItems } from "../../../utils/contentFilters.js";

function SponsorsTabContent({
  sponsors,
  labels,
  title,
  description,
  trustNote,
  onSwitchTab,
}) {
  return (
    <SectionContainer
      title={title}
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
      <div className="tab-card-grid tab-card-grid--sponsors">
        {filterVisibleItems(sponsors).map((sponsor) => (
          <SponsorLogoCard sponsor={sponsor} labels={labels} key={sponsor.id} />
        ))}
      </div>
    </SectionContainer>
  );
}

export default SponsorsTabContent;
