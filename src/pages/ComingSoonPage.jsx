import PageContainer from "../components/layout/PageContainer.jsx";
import SectionContainer from "../components/layout/SectionContainer.jsx";
import FeaturedDirectoryGrid from "../components/directory/FeaturedDirectoryGrid.jsx";
import ComingSoonSection from "../components/shared/ComingSoonSection.jsx";
import SponsorFooterStrip from "../components/gym/SponsorFooterStrip.jsx";
import { labelsConfig } from "../config/labelsConfig.js";
import { layoutConfig } from "../config/layoutConfig.js";

const normalizeSourceContext = (sourceContext) => {
  if (!sourceContext) {
    return "";
  }

  try {
    return decodeURIComponent(sourceContext).trim();
  } catch {
    return sourceContext.trim();
  }
};

const getContextualPageConfig = (pageConfig, sourceContext) => {
  const normalizedSourceContext = normalizeSourceContext(sourceContext);
  const backLinkContext = normalizedSourceContext
    ? pageConfig.backLinkContexts?.[normalizedSourceContext]
    : null;

  if (!backLinkContext) {
    return pageConfig;
  }

  return {
    ...pageConfig,
    buttonLabel: backLinkContext.buttonLabel || pageConfig.buttonLabel,
    buttonTarget: backLinkContext.buttonTarget || pageConfig.buttonTarget,
    buttonBehavior: backLinkContext.buttonBehavior || pageConfig.buttonBehavior,
  };
};

const appendEventContext = (target, eventContext) => {
  if (
    !target ||
    !eventContext ||
    target.startsWith("#") ||
    target.startsWith("http") ||
    target.startsWith("mailto:") ||
    target.startsWith("tel:")
  ) {
    return target;
  }

  const [pathAndSearch, hash] = target.split("#");
  const separator = pathAndSearch.includes("?") ? "&" : "?";
  const eventSearch = `event=${encodeURIComponent(eventContext)}`;

  return `${pathAndSearch}${separator}${eventSearch}${hash ? `#${hash}` : ""}`;
};

function ComingSoonPage({
  eventContext,
  pageConfig,
  sponsors,
  sponsorFooterConfig,
  currentPath,
  sourceContext,
}) {
  const sourceResolvedPageConfig = getContextualPageConfig(pageConfig, sourceContext);
  const resolvedPageConfig =
    sourceResolvedPageConfig.preserveEventQueryBackLink && eventContext
      ? {
          ...sourceResolvedPageConfig,
          buttonTarget: appendEventContext(sourceResolvedPageConfig.buttonTarget, eventContext),
        }
      : sourceResolvedPageConfig;

  return (
    <PageContainer maxWidth={layoutConfig.page.maxWidth}>
      <SectionContainer variant="route-placeholder">
        <div
          className={`route-coming-soon-shell ${
            resolvedPageConfig.featuredDirectory ? "route-coming-soon-shell--with-featured" : ""
          }`}
        >
          <ComingSoonSection config={resolvedPageConfig} />
          <FeaturedDirectoryGrid config={resolvedPageConfig.featuredDirectory} />
        </div>
      </SectionContainer>
      {resolvedPageConfig.showSponsorFooter ? (
        <SponsorFooterStrip
          sponsors={sponsors}
          labels={labelsConfig}
          config={sponsorFooterConfig}
          currentPath={currentPath}
          layoutVariant={sponsorFooterConfig.routeLayout}
        />
      ) : null}
    </PageContainer>
  );
}

export default ComingSoonPage;
