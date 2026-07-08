import ContactLinkCard from "../../cards/ContactLinkCard.jsx";
import SectionContainer from "../../layout/SectionContainer.jsx";
import ActionLink from "../../shared/ActionLink.jsx";
import TrustNote from "../../shared/TrustNote.jsx";
import { routeBehaviorTypes } from "../../../data/schemas/routeBehaviorTypes.js";
import { filterVisibleItems } from "../../../utils/contentFilters.js";

function ContactTabContent({
  contactLinks,
  labels,
  title,
  description,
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
      <TrustNote>{labels.privateContactDetailsApprovedOnly}</TrustNote>
      <div className="tab-card-grid tab-card-grid--contact">
        {filterVisibleItems(contactLinks).map((contactLink) => (
          <ContactLinkCard
            contactLink={contactLink}
            labels={labels}
            key={contactLink.id}
          />
        ))}
      </div>
    </SectionContainer>
  );
}

export default ContactTabContent;
