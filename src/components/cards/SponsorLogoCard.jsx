import BaseCard from "./BaseCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";
import { shouldActivateLink } from "../../utils/statusHelpers.js";

function SponsorLogoCard({ sponsor, labels }) {
  const isActive = sponsor.approved && sponsor.linkApproved && shouldActivateLink(sponsor);

  return (
    <BaseCard className="sponsor-card">
      <div className="sponsor-card__logo">{sponsor.name || sponsor.placeholderText}</div>
      <ActionLink
        target={sponsor.websiteUrl}
        behaviorType={isActive ? routeBehaviorTypes.externalLink : routeBehaviorTypes.inactivePlaceholder}
        disabled={!isActive}
        className="sponsor-card__link"
      >
        {isActive ? labels.addLink : labels.placeholders.inactiveLink}
      </ActionLink>
    </BaseCard>
  );
}

export default SponsorLogoCard;
