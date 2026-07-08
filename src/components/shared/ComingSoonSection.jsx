import ActionLink from "./ActionLink.jsx";
import TrustNote from "./TrustNote.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";

function ComingSoonSection({ config, onSwitchTab }) {
  return (
    <div className={`coming-soon coming-soon--${config.styleVariant}`}>
      {config.contentTypeLabel ? (
        <p className="coming-soon__label">{config.contentTypeLabel}</p>
      ) : null}
      <h1 className="coming-soon__title">{config.title}</h1>
      <p className="coming-soon__description">{config.description}</p>
      <TrustNote>{config.trustNote}</TrustNote>
      {config.buttonLabel && config.buttonTarget ? (
        <ActionLink
          target={config.buttonTarget}
          behaviorType={config.buttonBehavior || routeBehaviorTypes.internalRoute}
          onSwitchTab={onSwitchTab}
        >
          {config.buttonLabel}
        </ActionLink>
      ) : null}
    </div>
  );
}

export default ComingSoonSection;
