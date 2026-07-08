import { useEffect, useState } from "react";
import {
  AthleteSectionNav,
  getActionProps,
  MediaTile,
  ProfileCardHeader,
  ProfileIcon,
  SocialProfileGrid,
} from "../components/athlete/AthleteProfileShared.jsx";
import PageContainer from "../components/layout/PageContainer.jsx";
import { labelsConfig } from "../config/labelsConfig.js";
import { layoutConfig } from "../config/layoutConfig.js";
import { routeConfig } from "../config/routeConfig.js";
import { buildGymRoute } from "../utils/routes.js";

function HeroFact({ fact }) {
  const actionProps = getActionProps(fact.action);
  const isActionable = Boolean(actionProps.href);
  const Element = isActionable ? "a" : "div";

  return (
    <Element
      className={`athlete-profile__hero-fact ${
        isActionable ? "athlete-profile__hero-fact--actionable" : ""
      }`}
      {...actionProps}
    >
      <ProfileIcon icon={fact.icon} />
      <span>{fact.value}</span>
    </Element>
  );
}

function HeroStatCard({ stat }) {
  const actionProps = getActionProps(stat.action);
  const isActionable = Boolean(actionProps.href);
  const Element = isActionable ? "a" : "article";

  return (
    <Element
      className={[
        "athlete-profile__hero-stat",
        `athlete-profile__hero-stat--${stat.id}`,
        isActionable ? "athlete-profile__hero-stat--actionable" : "",
      ].join(" ")}
      {...actionProps}
    >
      <ProfileIcon icon={stat.icon} />
      <div className="athlete-profile__hero-stat-copy">
        <span className="athlete-profile__hero-stat-label">{stat.label}</span>
        <strong className="athlete-profile__hero-stat-value">{stat.value}</strong>
        {stat.secondaryText || stat.supportingText ? (
          <p className="athlete-profile__hero-stat-secondary">
            {stat.secondaryText || stat.supportingText}
          </p>
        ) : null}
        {stat.noteText ? (
          <p className="athlete-profile__hero-stat-note">{stat.noteText}</p>
        ) : null}
      </div>
    </Element>
  );
}

function AthleteProfilePage({ athlete, connectedGym, currentPath }) {
  const [activeImagePreview, setActiveImagePreview] = useState(null);
  const profile = athlete.profile || {};
  const heroStats = (profile.heroStats || []).slice(0, 4);
  const heroImage = profile.heroImage || {};
  const connectedGymRoute = connectedGym?.slug
    ? buildGymRoute(connectedGym.slug)
    : routeConfig.gymsDirectory;
  const gymRoute = athlete.gymRoute || connectedGymRoute;
  const connectedGymName = connectedGym?.name || "Mariposa Boxing Club";
  const connectedGymLocation = [connectedGym?.city, connectedGym?.country]
    .filter(Boolean)
    .join(", ");
  const story = profile.story || {};
  const media = profile.media || {};
  const fightRecord = profile.fightRecord || {};
  const achievements = profile.achievements || {};
  const connectedGymProfile = profile.connectedGym || {};
  const contact = profile.contact || profile.opportunities || {};
  const activeImageLabel =
    activeImagePreview?.lightboxLabel ||
    activeImagePreview?.altText ||
    `${athlete.name} profile image`;
  const activeImageDescription =
    activeImagePreview?.previewDescription ||
    "Approved athlete profile imagery can be added here later through Sports Hub profile assets.";

  useEffect(() => {
    if (!activeImagePreview) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImagePreview(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImagePreview]);

  return (
    <PageContainer maxWidth={layoutConfig.page.maxWidth}>
      <article className="athlete-profile athlete-profile--public">
        <section className="athlete-profile__hero-band" aria-labelledby="athlete-profile-title">
          <div className="athlete-profile__hero-inner">
            <button
              className="athlete-profile__portrait-card athlete-profile__portrait-card--button"
              type="button"
              aria-label={`Open ${athlete.name} profile image preview`}
              onClick={() => setActiveImagePreview(heroImage)}
            >
              {heroImage.src ? (
                <img
                  src={heroImage.src}
                  alt={heroImage.altText || `${athlete.name} profile image`}
                />
              ) : (
                <div className="athlete-profile__portrait-placeholder">
                  <span>{athlete.initials || athlete.name.charAt(0)}</span>
                  <p>{heroImage.placeholderLabel || labelsConfig.athleteImagePendingApproval}</p>
                </div>
              )}
            </button>

            <div className="athlete-profile__identity">
              <div className="athlete-profile__verification-row">
                <span>{athlete.profileBadgeLabel || labelsConfig.verifiedAthlete}</span>
                <span className="athlete-profile__verified-dot" aria-hidden="true" />
              </div>
              <h1 id="athlete-profile-title">{athlete.name}</h1>
              {athlete.nickname ? (
                <p className="athlete-profile__nickname">"{athlete.nickname}"</p>
              ) : null}
              <p className="athlete-profile__sport">{athlete.sport}</p>

              <div className="athlete-profile__hero-facts" aria-label="Athlete details">
                {(profile.heroFacts || []).map((fact) => (
                  <HeroFact fact={fact} key={fact.id} />
                ))}
              </div>

              <div className="athlete-profile__hero-actions">
                <a
                  className="athlete-profile__button athlete-profile__button--primary"
                  href={contact.detailRoute || contact.actionRoute || "#contact"}
                >
                  {contact.contactLabel || labelsConfig.contactThroughSportsHub}
                </a>
                <a className="athlete-profile__button athlete-profile__button--secondary" href={gymRoute}>
                  {labelsConfig.viewGymProfile}
                </a>
              </div>

              {profile.networkNote ? (
                <p className="athlete-profile__network-note">
                  <span aria-hidden="true" />
                  {profile.networkNote}
                </p>
              ) : null}
            </div>

            <aside
              className="athlete-profile__hero-stat-panel"
              id="athlete-hero-stats"
              aria-label="Athlete profile stats"
            >
              {heroStats.map((stat) => (
                <HeroStatCard stat={stat} key={stat.id} />
              ))}
            </aside>
          </div>
        </section>

        <AthleteSectionNav
          items={profile.sectionNav}
          currentPath={currentPath || athlete.route}
        />

        <div className="athlete-profile__dashboard-grid">
          <section className="athlete-profile__panel athlete-profile__panel--story" id={story.id}>
            <ProfileCardHeader title={story.title} />
            <div className="athlete-profile__story-copy">
              {(story.paragraphs || []).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {story.quote ? (
              <blockquote className="athlete-profile__quote">
                <p>{story.quote}</p>
                {story.quoteAttribution ? <cite>{story.quoteAttribution}</cite> : null}
              </blockquote>
            ) : null}
          </section>

          <section className="athlete-profile__panel athlete-profile__panel--media" id={media.id}>
            <ProfileCardHeader
              title={media.title}
              actionLabel={media.actionLabel}
              actionHref={media.actionRoute || media.primary?.route}
            />
            {media.primary ? <MediaTile item={media.primary} variant="primary" /> : null}
            {media.summaryCategories?.length ? (
              <div className="athlete-profile__media-summary">
                {media.summaryHint ? <span>{media.summaryHint}</span> : null}
                <div>
                  {media.summaryCategories.map((category) => (
                    <strong key={category}>{category}</strong>
                  ))}
                </div>
              </div>
            ) : null}
            <div className="athlete-profile__media-grid">
              {(media.items || []).map((item) => (
                <MediaTile item={item} key={item.id} />
              ))}
              {media.moreLabel ? (
                <div className="athlete-profile__media-more">
                  <strong>{media.moreLabel}</strong>
                </div>
              ) : null}
            </div>
          </section>

          <section
            className="athlete-profile__panel athlete-profile__panel--record"
            id={fightRecord.id}
          >
            <ProfileCardHeader
              title={fightRecord.title}
              eyebrow={fightRecord.subtitle}
              actionLabel={fightRecord.actionLabel}
              actionHref={fightRecord.actionRoute || "#fight-record"}
            />
            <div className="athlete-profile__record-table" role="table">
              <div className="athlete-profile__record-row athlete-profile__record-row--header" role="row">
                {labelsConfig.fightRecordColumns.map((column) => (
                  <span role="columnheader" key={column}>
                    {column}
                  </span>
                ))}
              </div>
              {(fightRecord.rows || []).map((row) => (
                <div className="athlete-profile__record-row" role="row" key={row.id}>
                  <span
                    className={`athlete-profile__result athlete-profile__result--${row.result.toLowerCase()}`}
                    role="cell"
                  >
                    {row.result}
                  </span>
                  <span role="cell">{row.method}</span>
                  <span role="cell">{row.opponent}</span>
                  <span role="cell">{row.event}</span>
                  <span role="cell">{row.date}</span>
                </div>
              ))}
            </div>
          </section>

          <section
            className="athlete-profile__panel athlete-profile__panel--achievements"
            id={achievements.id}
          >
            <ProfileCardHeader
              title={achievements.title}
              actionLabel={achievements.actionLabel}
              actionHref={achievements.actionRoute || "#achievements"}
            />
            <div className="athlete-profile__achievement-grid">
              {(achievements.items || []).map((item) => (
                <article className="athlete-profile__achievement-card" key={item.id}>
                  <ProfileIcon icon={item.icon} />
                  <div className="athlete-profile__achievement-copy">
                    <h3>{item.title}</h3>
                    <div className="athlete-profile__achievement-meta">
                      <span>{item.year}</span>
                      <strong>{item.medal}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            className="athlete-profile__panel athlete-profile__panel--connected"
            id={connectedGymProfile.id}
          >
            <ProfileCardHeader
              title={connectedGymProfile.title}
              actionLabel={connectedGymProfile.actionLabel}
              actionHref={gymRoute}
            />
            <a className="athlete-profile__gym-card" href={gymRoute}>
              <div className="athlete-profile__gym-logo" aria-hidden="true">
                MB
              </div>
              <div>
                <h3>{connectedGymName}</h3>
                {connectedGymLocation ? <p>{connectedGymLocation}</p> : null}
                <span>{connectedGymProfile.description}</span>
              </div>
            </a>
            <div className="athlete-profile__connection-stack" aria-label="Connected Mariposa network">
              {(connectedGymProfile.supporterInitials || []).map((initials) => (
                <span key={initials}>{initials}</span>
              ))}
              {connectedGymProfile.additionalMembersLabel ? (
                <strong>{connectedGymProfile.additionalMembersLabel}</strong>
              ) : null}
            </div>
          </section>

          <section
            className="athlete-profile__panel athlete-profile__panel--contact"
            id={contact.id}
          >
            <ProfileCardHeader
              title={contact.title}
              actionLabel={contact.actionLabel}
              actionHref={contact.detailRoute || contact.actionRoute}
            />
            <div className="athlete-profile__contact-callout">
              <div>
                <h3>{contact.contactTitle || contact.contactLabel || labelsConfig.contactThroughSportsHub}</h3>
                {contact.contactCopy ? <p>{contact.contactCopy}</p> : null}
                {contact.privacyCopy ? <span>{contact.privacyCopy}</span> : null}
              </div>
              <a
                className="athlete-profile__button athlete-profile__button--primary"
                href={contact.actionRoute || "#contact"}
                id="contact-through-sports-hub"
              >
                {contact.contactLabel || labelsConfig.contactThroughSportsHub}
              </a>
            </div>
            <SocialProfileGrid
              socials={contact.socials}
              fallbackRoute={contact.socialFallbackRoute || contact.actionRoute}
              variant="compact"
            />
          </section>
        </div>
        {activeImagePreview ? (
          <div
            className="gym-hero-lightbox athlete-profile-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="athlete-image-lightbox-title"
          >
            <button
              className="gym-hero-lightbox__backdrop"
              type="button"
              aria-label="Close athlete profile image preview"
              onClick={() => setActiveImagePreview(null)}
            />
            <div className="gym-hero-lightbox__panel">
              <button
              className="gym-hero-lightbox__close"
              type="button"
              onClick={() => setActiveImagePreview(null)}
              aria-label="Close athlete profile image preview"
            >
                {labelsConfig.close}
              </button>
              <div className="gym-hero-lightbox__media gym-hero-lightbox__media--logo athlete-profile-lightbox__media">
                {activeImagePreview.src ? (
                  <img
                    src={activeImagePreview.src}
                    alt={activeImagePreview.altText || activeImageLabel}
                  />
                ) : (
                  <div className="gym-hero-lightbox__placeholder athlete-profile-lightbox__placeholder">
                    <span>{athlete.content_status}</span>
                    <div className="athlete-profile-lightbox__initials" aria-hidden="true">
                      {athlete.initials || athlete.name.charAt(0)}
                    </div>
                    <strong>{activeImageLabel}</strong>
                    <p>{activeImageDescription}</p>
                  </div>
                )}
              </div>
              <div className="gym-hero-lightbox__caption">
                <strong id="athlete-image-lightbox-title">{activeImageLabel}</strong>
                <span>{athlete.approval_status || athlete.content_status}</span>
              </div>
            </div>
          </div>
        ) : null}
      </article>
    </PageContainer>
  );
}

export default AthleteProfilePage;
