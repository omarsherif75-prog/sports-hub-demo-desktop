import {
  AthleteSectionNav,
  ProfileIcon,
  SocialProfileGrid,
} from "../components/athlete/AthleteProfileShared.jsx";
import PageContainer from "../components/layout/PageContainer.jsx";
import { labelsConfig } from "../config/labelsConfig.js";
import { layoutConfig } from "../config/layoutConfig.js";

const getConnectedGymLocation = (connectedGym, athlete) =>
  [connectedGym?.city, connectedGym?.country].filter(Boolean).join(", ") ||
  athlete.location;

function AthleteDetailHeader({ athlete, currentSection, connectedGym }) {
  const connectedGymLocation = getConnectedGymLocation(connectedGym, athlete);

  return (
    <section className="athlete-detail__header-band" aria-labelledby="athlete-detail-title">
      <div className="athlete-detail__header-inner">
        <div className="athlete-detail__breadcrumb" aria-label="Athlete breadcrumb">
          <a href={athlete.route}>{athlete.name}</a>
          <span aria-hidden="true">/</span>
          <span>{currentSection.label}</span>
        </div>
        <div className="athlete-detail__title-row">
          <div>
            <p className="athlete-detail__eyebrow">{athlete.profileBadgeLabel}</p>
            <h1 id="athlete-detail-title">{currentSection.label}</h1>
            <p className="athlete-detail__summary">
              {athlete.nickname ? `"${athlete.nickname}" · ` : ""}
              {athlete.sport} · {athlete.weightClass}
            </p>
          </div>
          <div className="athlete-detail__header-actions">
            <a className="athlete-profile__button athlete-profile__button--primary" href={athlete.route}>
              {labelsConfig.backToOverview}
            </a>
            <a
              className="athlete-profile__button athlete-profile__button--secondary"
              href={athlete.gymRoute}
            >
              {labelsConfig.viewGymProfile}
            </a>
          </div>
        </div>
        <div className="athlete-detail__meta-row">
          <span>{athlete.gymName}</span>
          <span>{connectedGymLocation}</span>
          <span>{labelsConfig.recordPrefix} {athlete.recordDisplay}</span>
        </div>
      </div>
    </section>
  );
}

function AthleteDetailShell({ athlete, currentPath, currentSection, connectedGym, children }) {
  return (
    <PageContainer maxWidth={layoutConfig.page.maxWidth}>
      <article className="athlete-detail">
        <AthleteDetailHeader
          athlete={athlete}
          currentSection={currentSection}
          connectedGym={connectedGym}
        />
        <AthleteSectionNav
          items={athlete.profile?.sectionNav}
          currentPath={currentPath}
        />
        {children}
      </article>
    </PageContainer>
  );
}

function DetailLead({ title, description }) {
  return (
    <header className="athlete-detail__lead">
      <p className="athlete-detail__section-label">{labelsConfig.athleteProfile}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}

function AthleteMediaCard({ item, isPrimary = false }) {
  const isRouteReady = Boolean(item.route);
  const Element = isRouteReady ? "a" : "article";
  const elementProps = isRouteReady ? { href: item.route } : {};
  const actionLabel = isRouteReady
    ? item.actionLabel || labelsConfig.openMedia
    : item.statusLabel || labelsConfig.mediaPendingApproval;

  return (
    <Element
      className={[
        "athlete-detail__media-card",
        isPrimary ? "athlete-detail__media-card--primary" : "",
        isRouteReady ? "" : "athlete-detail__media-card--pending",
      ]
        .filter(Boolean)
        .join(" ")}
      {...elementProps}
    >
      {isRouteReady ? (
        <span className="athlete-profile__play-button" aria-hidden="true" />
      ) : (
        <span className="athlete-detail__media-status-mark" aria-hidden="true">
          PA
        </span>
      )}
      <div>
        <span className="athlete-detail__kicker">{item.label}</span>
        <h3>{item.title}</h3>
        {item.description ? <p>{item.description}</p> : null}
        {item.replayStatus ? (
          <span className="athlete-detail__media-replay-status">{item.replayStatus}</span>
        ) : null}
      </div>
      {item.duration ? <small>{item.duration}</small> : null}
      <strong>{actionLabel}</strong>
    </Element>
  );
}

function MediaCategorySection({ category }) {
  const items = category.items || [];

  if (!items.length) {
    return null;
  }

  return (
    <section
      className="athlete-detail__media-section"
      aria-labelledby={`athlete-media-${category.id}`}
    >
      <header className="athlete-detail__media-section-header">
        <div>
          {category.eyebrow ? (
            <p className="athlete-detail__section-label">{category.eyebrow}</p>
          ) : null}
          <h3 id={`athlete-media-${category.id}`}>{category.title}</h3>
          {category.description ? <p>{category.description}</p> : null}
        </div>
      </header>
      <div className="athlete-detail__media-grid athlete-detail__media-grid--category">
        {items.map((item) => (
          <AthleteMediaCard item={item} isPrimary={item.isFeatured} key={item.id} />
        ))}
      </div>
    </section>
  );
}

function HighlightsPage({ profile }) {
  const media = profile.media || {};
  const mediaCategories = media.categories || [];
  const libraryItems =
    media.libraryItems || [media.primary, ...(media.items || [])].filter(Boolean);
  const [primaryItem, ...secondaryItems] = libraryItems;

  return (
    <div className="athlete-detail__content">
      <DetailLead title={media.title} description={media.detailDescription} />
      {mediaCategories.length ? (
        <div className="athlete-detail__media-sections">
          {mediaCategories.map((category) => (
            <MediaCategorySection category={category} key={category.id} />
          ))}
        </div>
      ) : (
        <div className="athlete-detail__media-layout">
          {primaryItem ? <AthleteMediaCard item={primaryItem} isPrimary /> : null}
          <div className="athlete-detail__media-grid">
            {secondaryItems.map((item) => (
              <AthleteMediaCard item={item} key={item.id} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FightRecordPage({ profile }) {
  const fightRecord = profile.fightRecord || {};

  return (
    <div className="athlete-detail__content">
      <DetailLead title={fightRecord.title} description={fightRecord.detailDescription} />
      <div className="athlete-detail__table-wrap">
        <table className="athlete-detail__record-table">
          <thead>
            <tr>
              {labelsConfig.fightRecordColumns.map((column) => (
                <th key={column}>{column}</th>
              ))}
              <th>{labelsConfig.fightRecordReplayColumn}</th>
            </tr>
          </thead>
          <tbody>
            {(fightRecord.rows || []).map((row) => (
              <tr key={row.id}>
                <td>
                  <span
                    className={`athlete-profile__result athlete-profile__result--${row.result.toLowerCase()}`}
                  >
                    {row.result}
                  </span>
                </td>
                <td>{row.method}</td>
                <td>{row.opponent}</td>
                <td>{row.event}</td>
                <td>{row.date}</td>
                <td>
                  {row.replay?.route ? (
                    <a className="athlete-detail__action-link" href={row.replay.route}>
                      {row.replay.label || "Watch full fight"}
                    </a>
                  ) : (
                    <span className="athlete-detail__pending">
                      {row.replay?.label || fightRecord.replayPendingLabel}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AchievementsPage({ profile }) {
  const achievements = profile.achievements || {};

  return (
    <div className="athlete-detail__content">
      <DetailLead title={achievements.title} description={achievements.detailDescription} />
      <div className="athlete-detail__achievement-list">
        {(achievements.items || []).map((item) => (
          <article className="athlete-detail__achievement-card" key={item.id}>
            <ProfileIcon icon={item.icon} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.year}</p>
              <strong>{item.medal}</strong>
            </div>
          </article>
        ))}
      </div>
      {achievements.futureNote ? (
        <div className="athlete-detail__placeholder-note">{achievements.futureNote}</div>
      ) : null}
    </div>
  );
}

function ConnectedPage({ athlete, connectedGym, profile }) {
  const connectedGymProfile = profile.connectedGym || {};
  const connectedGymLocation = getConnectedGymLocation(connectedGym, athlete);

  return (
    <div className="athlete-detail__content">
      <DetailLead
        title={connectedGymProfile.title}
        description={connectedGymProfile.detailDescription}
      />
      <a className="athlete-detail__gym-feature" href={athlete.gymRoute}>
        <div className="athlete-profile__gym-logo" aria-hidden="true">
          MB
        </div>
        <div>
          <span className="athlete-detail__kicker">{labelsConfig.connectedGym}</span>
          <h3>{connectedGym?.name || "Mariposa Boxing Club"}</h3>
          <p>{connectedGymLocation}</p>
          <strong>{connectedGymProfile.actionLabel || labelsConfig.viewGymProfile}</strong>
        </div>
      </a>
      <div className="athlete-detail__area-grid">
        {(connectedGymProfile.connectionAreas || []).map((area) => {
          const Element = area.route ? "a" : "article";

          return (
            <Element className="athlete-detail__area-card" href={area.route} key={area.id}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <span>{area.actionLabel || area.statusLabel}</span>
            </Element>
          );
        })}
      </div>
    </div>
  );
}

function ContactPage({ profile }) {
  const contact = profile.contact || profile.opportunities || {};

  return (
    <div className="athlete-detail__content">
      <DetailLead title={contact.title} description={contact.detailDescription} />
      <section
        className="athlete-detail__contact-panel"
        id="contact-through-sports-hub"
        aria-labelledby="athlete-contact-through-sports-hub"
      >
        <div>
          <p className="athlete-detail__section-label">
            {contact.contactSectionLabel || labelsConfig.controlledContactLayer}
          </p>
          <h2 id="athlete-contact-through-sports-hub">
            {contact.contactTitle || contact.contactLabel || labelsConfig.contactThroughSportsHub}
          </h2>
          {contact.contactCopy ? <p>{contact.contactCopy}</p> : null}
          {contact.privacyCopy ? <span>{contact.privacyCopy}</span> : null}
        </div>
        <a
          className="athlete-profile__button athlete-profile__button--primary"
          href={contact.actionRoute || "#contact-through-sports-hub"}
        >
          {contact.contactLabel || labelsConfig.contactThroughSportsHub}
        </a>
      </section>
      <section
        className="athlete-detail__social-panel"
        aria-labelledby="athlete-social-profiles"
      >
        <header className="athlete-detail__social-header">
          <p className="athlete-detail__section-label">{contact.socialTitle || "Social Profiles"}</p>
          <h2 id="athlete-social-profiles">{contact.socialTitle || "Social Profiles"}</h2>
          {contact.socialDescription ? <p>{contact.socialDescription}</p> : null}
        </header>
        <SocialProfileGrid
          socials={contact.socials}
          fallbackRoute={contact.socialFallbackRoute || contact.actionRoute}
        />
      </section>
    </div>
  );
}

function AthleteDetailPage({ athlete, connectedGym, currentPath, section }) {
  const profile = athlete.profile || {};

  return (
    <AthleteDetailShell
      athlete={athlete}
      currentPath={currentPath}
      currentSection={section}
      connectedGym={connectedGym}
    >
      {section.pageKey === "highlights" ? <HighlightsPage profile={profile} /> : null}
      {section.pageKey === "fight-record" ? <FightRecordPage profile={profile} /> : null}
      {section.pageKey === "achievements" ? <AchievementsPage profile={profile} /> : null}
      {section.pageKey === "connected" ? (
        <ConnectedPage athlete={athlete} connectedGym={connectedGym} profile={profile} />
      ) : null}
      {section.pageKey === "contact" ? <ContactPage profile={profile} /> : null}
    </AthleteDetailShell>
  );
}

export default AthleteDetailPage;
