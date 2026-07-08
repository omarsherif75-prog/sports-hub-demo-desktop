import { useEffect, useState } from "react";
import PlaceholderBlock from "../shared/PlaceholderBlock.jsx";
import StatusBadge from "../shared/StatusBadge.jsx";
import {
  getLinkPropsForBehavior,
  resolveClickBehavior,
} from "../../utils/clickBehavior.js";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";

const sortByDisplayOrder = (items = []) =>
  [...items].sort(
    (a, b) => (a.display_order ?? a.displayOrder ?? 0) - (b.display_order ?? b.displayOrder ?? 0),
  );

const isCtaDisabled = (cta) => {
  const needsApprovedTarget = Boolean(cta.requiresApprovedTarget);
  const hasTarget = Boolean(cta.target);
  const approvedTarget = !needsApprovedTarget || cta.approval_status === "approved";

  return (
    Boolean(cta.disabled) ||
    (cta.behaviorType === routeBehaviorTypes.externalLink && !hasTarget) ||
    (needsApprovedTarget && (!hasTarget || !approvedTarget))
  );
};

function HeroCta({ cta, onSwitchTab }) {
  const disabled = isCtaDisabled(cta);
  const behaviorType = disabled ? routeBehaviorTypes.inactivePlaceholder : cta.behaviorType;
  const target = disabled ? undefined : cta.target;
  const linkProps = getLinkPropsForBehavior({ behaviorType, target, disabled });
  const clickProps = disabled
    ? {}
    : resolveClickBehavior({ behaviorType, target, onSwitchTab });
  const { className: behaviorClassName = "", ...safeLinkProps } = linkProps;
  const variant = cta.variant || "secondary";

  return (
    <a
      className={`gym-hero__cta gym-hero__cta--${variant} ${behaviorClassName}`}
      title={disabled ? cta.disabledReason : undefined}
      aria-label={disabled && cta.disabledReason ? `${cta.label}: ${cta.disabledReason}` : cta.label}
      {...safeLinkProps}
      {...clickProps}
    >
      <span>{cta.label}</span>
    </a>
  );
}

function GymHero({ gym, labels, heroConfig, layout, typography, onSwitchTab }) {
  const [activeMediaItem, setActiveMediaItem] = useState(null);
  const heroData = gym.hero || {};
  const desktopHeroVariant =
    heroData.desktopHeroVariant || heroConfig.desktopHeroVariant || layout.layoutVariant;
  const background = heroData.background || { src: gym.heroBackground };
  const logoCard = heroData.logoCard || {};
  const logoSrc = logoCard.src || gym.logo;
  const badges = sortByDisplayOrder(heroData.badges);
  const ctas = sortByDisplayOrder(heroData.ctas);
  const galleryMaxItems = heroConfig.mediaGallery?.maxItems ?? 6;
  const mediaGalleryItems = sortByDisplayOrder(heroData.mediaGallery).slice(0, galleryMaxItems);
  const hasBackgroundImage = Boolean(background.src);
  const locationUrl =
    heroData.location?.mapsUrl ||
    heroData.location?.url ||
    gym.mapsUrl ||
    gym.locationUrl;
  const logoPreviewItem = {
    id: logoCard.id || `${gym.id || gym.slug || "gym"}_logo_preview`,
    label: logoCard.lightboxLabel || `${gym.name} logo`,
    src: logoSrc,
    altText: logoCard.altText || `${gym.name} logo`,
    content_status: logoCard.content_status || gym.content_status || "demo",
    approval_status: logoCard.approval_status || "pending",
    previewType: "logo",
    placeholderLabel: logoCard.placeholderLabel || labels.addLogoHere,
    previewDescription:
      logoCard.previewDescription ||
      "Approved gym logo artwork can be added here later through Sports Hub profile assets.",
  };
  const activePreviewType = activeMediaItem?.previewType || "media";
  const activePreviewDescription =
    activeMediaItem?.previewDescription ||
    "Approved media can be added here later through Sports Hub profile assets.";

  useEffect(() => {
    if (!activeMediaItem) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveMediaItem(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMediaItem]);

  const backgroundVariables = hasBackgroundImage
    ? {
        "--hero-background-image": `url(${background.src})`,
        "--hero-background-position": background.focalPoint || "center center",
      }
    : {};

  return (
    <section
      className={[
        "gym-hero",
        `gym-hero--${heroConfig.backgroundVariant}`,
        `gym-hero--${desktopHeroVariant}`,
        layout.fullBleed ? "gym-hero--fullBleed" : "",
        hasBackgroundImage ? "gym-hero--has-background-image" : "gym-hero--placeholder-background",
      ].join(" ")}
      style={{
        ...backgroundVariables,
        "--hero-min-height": layout.minHeight,
        "--hero-inner-max-width": layout.innerMaxWidth,
        "--hero-margin-top": layout.marginTop,
        "--hero-border-radius": layout.borderRadius,
        "--hero-logo-size": layout.logoSize,
        "--hero-copy-max-width": layout.copyMaxWidth,
        "--hero-title-size": layout.titleSize || typography.sizes.heroTitle,
        "--hero-title-line-height": typography.lineHeights.heroTitle,
        "--hero-title-max-width": layout.titleMaxWidth,
        "--hero-grid-columns": layout.desktopColumns,
        "--hero-content-padding": layout.contentPadding,
        "--hero-content-gap": layout.contentGap,
        "--hero-logo-card-background": layout.logoCard.background,
        "--hero-logo-card-border": layout.logoCard.border,
        "--hero-logo-card-shadow": layout.logoCard.shadow,
        "--hero-logo-card-accent": layout.logoCard.accentColor,
        "--hero-logo-card-blur": layout.logoCard.backdropBlur,
        "--hero-logo-card-width": layout.logoCard.width,
        "--hero-logo-card-min-height": layout.logoCard.minHeight,
        "--hero-logo-card-padding": layout.logoCard.padding,
        "--hero-media-gallery-width": layout.mediaGallery?.width,
        "--hero-media-gallery-min-height": layout.mediaGallery?.minHeight,
        "--hero-media-gallery-gap": layout.mediaGallery?.gap,
        "--hero-media-gallery-columns": heroConfig.mediaGallery?.columns,
        "--hero-media-thumb-min-height": layout.mediaGallery?.thumbnailMinHeight,
        "--hero-actions-gap": layout.actions?.gap,
        "--hero-action-min-width": layout.actions?.buttonMinWidth,
      }}
    >
      <div className="gym-hero__overlay" aria-hidden="true" />
      <div className="gym-hero__content">
        <button
          className="gym-hero__logo-card gym-hero__logo-card--button"
          type="button"
          aria-label={`Open ${gym.name} logo preview`}
          onClick={() => setActiveMediaItem(logoPreviewItem)}
        >
          <div className="gym-hero__logo-frame">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={logoCard.altText || `${gym.name} logo`}
                className="gym-hero__logo"
              />
            ) : (
              <PlaceholderBlock
                label={logoCard.placeholderLabel || labels.addLogoHere}
                className="gym-hero__logo-placeholder"
              />
            )}
          </div>
          <p>{logoCard.caption || gym.sport}</p>
        </button>

        <div className="gym-hero__copy">
          {heroConfig.showStatusBadge && badges.length === 0 ? (
            <StatusBadge status={gym.content_status}>{gym.content_status}</StatusBadge>
          ) : null}
          <h1 className="gym-hero__title">{gym.name}</h1>
          <p className="gym-hero__subtitle">{heroData.profileLine || gym.subtitle}</p>
          {heroConfig.showLocation ? (
            locationUrl ? (
              <a
                className="gym-hero__location gym-hero__location--link"
                href={locationUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${gym.name} location in Google Maps`}
              >
                <span aria-hidden="true">{heroConfig.locationIconLabel}</span>
                {gym.locationText}
              </a>
            ) : (
              <p className="gym-hero__location">
                <span aria-hidden="true">{heroConfig.locationIconLabel}</span>
                {gym.locationText}
              </p>
            )
          ) : null}
          {badges.length > 0 ? (
            <div className="gym-hero__badge-row" aria-label="Profile badges">
              {badges.map((badge) => (
                <span
                  className={`gym-hero__chip gym-hero__chip--${badge.tone || badge.content_status}`}
                  key={badge.id}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          ) : null}
          {heroData.description ? (
            <p className="gym-hero__description">{heroData.description}</p>
          ) : null}
          {ctas.length > 0 ? (
            <div className="gym-hero__actions" aria-label="Gym profile actions">
              {ctas.map((cta) => (
                <HeroCta cta={cta} key={cta.id} onSwitchTab={onSwitchTab} />
              ))}
            </div>
          ) : null}
        </div>

        {mediaGalleryItems.length > 0 ? (
          <aside
            className="gym-hero__media-gallery"
            aria-label={heroConfig.mediaGallery?.ariaLabel}
          >
            {mediaGalleryItems.map((item) => (
              <article className="gym-hero__media-card" key={item.id}>
                <button
                  className="gym-hero__media-button"
                  type="button"
                  onClick={() => setActiveMediaItem(item)}
                  aria-label={`Open ${item.label} media preview`}
                >
                  {item.src ? (
                    <img src={item.src} alt={item.altText || item.label} />
                  ) : (
                    <div className="gym-hero__media-placeholder">
                      <span className="gym-hero__media-status">{item.content_status}</span>
                      <strong>{item.label}</strong>
                    </div>
                  )}
                </button>
              </article>
            ))}
          </aside>
        ) : null}
      </div>
      {activeMediaItem ? (
        <div
          className="gym-hero-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-media-lightbox-title"
        >
          <button
            className="gym-hero-lightbox__backdrop"
            type="button"
            aria-label={`Close ${activePreviewType} preview`}
            onClick={() => setActiveMediaItem(null)}
          />
          <div className="gym-hero-lightbox__panel">
            <button
              className="gym-hero-lightbox__close"
              type="button"
              onClick={() => setActiveMediaItem(null)}
              aria-label={`Close ${activePreviewType} preview`}
            >
              Close
            </button>
            <div
              className={`gym-hero-lightbox__media gym-hero-lightbox__media--${activePreviewType}`}
            >
              {activeMediaItem.src ? (
                <img
                  src={activeMediaItem.src}
                  alt={activeMediaItem.altText || activeMediaItem.label}
                />
              ) : (
                <div className="gym-hero-lightbox__placeholder">
                  <span>{activeMediaItem.content_status}</span>
                  {activePreviewType === "logo" ? (
                    <PlaceholderBlock
                      label={activeMediaItem.placeholderLabel || labels.addLogoHere}
                      className="gym-hero-lightbox__logo-placeholder"
                    />
                  ) : null}
                  <strong>{activeMediaItem.label}</strong>
                  <p>{activePreviewDescription}</p>
                </div>
              )}
            </div>
            <div className="gym-hero-lightbox__caption">
              <strong id="hero-media-lightbox-title">{activeMediaItem.label}</strong>
              <span>{activeMediaItem.approval_status || activeMediaItem.content_status}</span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default GymHero;
