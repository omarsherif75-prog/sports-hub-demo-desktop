import SponsorLogoCard from "../cards/SponsorLogoCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";
import { filterVisibleItems } from "../../utils/contentFilters.js";

const shouldShowSponsorFooter = ({ config, currentPath, activeTab }) => {
  const pageOverride = config.pageOverrides?.[currentPath];

  if (typeof pageOverride?.visible === "boolean") {
    return pageOverride.visible;
  }

  if (activeTab && config.tabVisibility?.[activeTab] === false) {
    return false;
  }

  if (config.placements?.defaultHideOnRoutes?.includes(currentPath)) {
    return false;
  }

  if (config.placements?.gymContextRoutes?.includes(currentPath)) {
    return config.visible;
  }

  return false;
};

function SponsorFooterStrip({
  sponsors,
  labels,
  config,
  currentPath,
  activeTab,
  layoutVariant,
  onSwitchTab,
}) {
  // Sponsor footer visibility is controlled by page context.
  if (!shouldShowSponsorFooter({ config, currentPath, activeTab })) {
    return null;
  }

  const footerLayout = layoutVariant || config.layout;

  return (
    <aside className={`sponsor-footer sponsor-footer--${footerLayout}`}>
      <div className="sponsor-footer__header">
        <div>
          <h2>{config.title}</h2>
          {config.showComingSoonText ? <p>{config.comingSoonText}</p> : null}
        </div>
        {config.showViewSponsorsLink ? (
          <ActionLink
            target={onSwitchTab ? config.viewSponsorsTarget : config.viewSponsorsRoute}
            behaviorType={
              onSwitchTab
                ? routeBehaviorTypes[config.viewSponsorsBehavior] || routeBehaviorTypes.switchTab
                : routeBehaviorTypes.internalRoute
            }
            onSwitchTab={onSwitchTab}
          >
            {labels.viewSponsors}
          </ActionLink>
        ) : null}
      </div>
      <div className="sponsor-footer__grid">
        {filterVisibleItems(sponsors)
          .slice(0, config.defaultPlaceholderCount)
          .map((sponsor) => (
            <SponsorLogoCard sponsor={sponsor} labels={labels} key={sponsor.id} />
          ))}
      </div>
    </aside>
  );
}

export default SponsorFooterStrip;
