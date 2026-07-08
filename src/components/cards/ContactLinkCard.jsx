import BaseCard from "./BaseCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";

function ContactLinkCard({ contactLink, labels }) {
  return (
    <BaseCard className="contact-card">
      <div>
        <h3 className="card-title">{contactLink.label}</h3>
        <p className="card-meta">{contactLink.type}</p>
      </div>
      <ActionLink
        target={contactLink.url || contactLink.value}
        behaviorType={contactLink.behaviorType}
        disabled={!contactLink.isActive}
      >
        {contactLink.placeholderLabel || labels.placeholders.inactiveLink}
      </ActionLink>
    </BaseCard>
  );
}

export default ContactLinkCard;
