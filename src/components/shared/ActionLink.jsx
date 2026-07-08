import {
  getLinkPropsForBehavior,
  resolveClickBehavior,
} from "../../utils/clickBehavior.js";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";

function ActionLink({
  children,
  target,
  behaviorType = routeBehaviorTypes.internalRoute,
  disabled = false,
  onSwitchTab,
  className = "",
}) {
  const linkProps = getLinkPropsForBehavior({ behaviorType, target, disabled });
  const clickProps = resolveClickBehavior({ behaviorType, target, onSwitchTab });
  const { className: behaviorClassName = "", ...safeLinkProps } = linkProps;

  return (
    <a
      className={`action-link ${className} ${behaviorClassName}`}
      {...safeLinkProps}
      {...clickProps}
    >
      <span>{children}</span>
    </a>
  );
}

export default ActionLink;
