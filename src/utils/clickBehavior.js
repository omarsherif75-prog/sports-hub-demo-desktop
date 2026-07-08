import { routeBehaviorTypes } from "../data/schemas/routeBehaviorTypes.js";

export const getLinkPropsForBehavior = ({ behaviorType, target, disabled }) => {
  if (disabled || behaviorType === routeBehaviorTypes.inactivePlaceholder) {
    return {
      href: undefined,
      role: "link",
      "aria-disabled": true,
      tabIndex: -1,
      className: "is-disabled",
    };
  }

  if (behaviorType === routeBehaviorTypes.externalLink) {
    return {
      href: target,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }

  if (behaviorType === routeBehaviorTypes.openEmail) {
    return { href: target ? `mailto:${target}` : undefined };
  }

  if (behaviorType === routeBehaviorTypes.callPhone) {
    return { href: target ? `tel:${target}` : undefined };
  }

  if (behaviorType === routeBehaviorTypes.switchTab) {
    return { href: `#${target}` };
  }

  return { href: target };
};

export const resolveClickBehavior = ({ behaviorType, target, onSwitchTab }) => {
  if (behaviorType === routeBehaviorTypes.switchTab) {
    return {
      onClick: (event) => {
        event.preventDefault();
        onSwitchTab?.(target);
      },
    };
  }

  return {};
};
