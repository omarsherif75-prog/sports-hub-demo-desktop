import { useEffect, useState } from "react";
import SectionContainer from "../layout/SectionContainer.jsx";
import AthleteCard from "../cards/AthleteCard.jsx";
import ClubHighlightsRow from "./ClubHighlightsRow.jsx";
import CoachCard from "../cards/CoachCard.jsx";
import HighlightCard from "../cards/HighlightCard.jsx";
import ActionLink from "../shared/ActionLink.jsx";
import TrustNote from "../shared/TrustNote.jsx";
import { routeBehaviorTypes } from "../../data/schemas/routeBehaviorTypes.js";
import {
  filterFeaturedItems,
  filterVisibleItems,
  sortByDisplayOrder,
} from "../../utils/contentFilters.js";

const getBehaviorType = (behaviorType) =>
  routeBehaviorTypes[behaviorType] || behaviorType || routeBehaviorTypes.inactivePlaceholder;

const getDetailModalTitle = (item) => item.modalTitle || item.title || item.label;

const getDetailModalDescription = (item) =>
  item.modalDescription ||
  item.description ||
  "This profile detail is shown as a demo-safe placeholder until approved information is available.";

function InfoSummaryCards({ cards = [] }) {
  const visibleCards = filterVisibleItems(cards);

  if (!visibleCards.length) {
    return null;
  }

  const handleCardAction = (card) => {
    if (card.behaviorType !== "scrollToSection" || !card.targetId) {
      return;
    }

    document.getElementById(card.targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="dashboard-summary-grid">
      {visibleCards.map((card) => {
        const isActionable = card.behaviorType === "scrollToSection" && card.targetId;
        const CardElement = isActionable ? "button" : "article";

        return (
          <CardElement
            className={`dashboard-summary-card ${isActionable ? "is-actionable" : ""}`}
            key={card.id}
            type={isActionable ? "button" : undefined}
            onClick={isActionable ? () => handleCardAction(card) : undefined}
            aria-label={isActionable ? card.actionLabel || `${card.label}: ${card.value}` : undefined}
          >
            <span className="dashboard-summary-card__icon" aria-hidden="true">
              {card.iconLabel}
            </span>
            <div>
              <p>{card.label}</p>
              <strong>{card.value}</strong>
            </div>
          </CardElement>
        );
      })}
    </div>
  );
}

function AboutDashboardCard({ about }) {
  if (!about) {
    return null;
  }

  return (
    <article className="dashboard-panel dashboard-panel--about">
      <div className="dashboard-panel__body">
        <h2 className="section__title">{about.title}</h2>
        <p>{about.text}</p>
      </div>
      {about.quote ? (
        <aside className="dashboard-quote">
          <span aria-hidden="true">"</span>
          <p>{about.quote.text}</p>
          <strong>{about.quote.attribution}</strong>
        </aside>
      ) : null}
    </article>
  );
}

function DashboardSectionHeader({ title, description, action }) {
  return (
    <div className="dashboard-section-header">
      <div>
        <h2 className="section__title">{title}</h2>
        {description ? <p className="section__description">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

function CoachesDashboardPanel({ coaches, labels, description, onSwitchTab }) {
  return (
    <article className="dashboard-panel">
      <DashboardSectionHeader
        title={labels.sections.coaches}
        description={description}
        action={
          <ActionLink
            target="coaches"
            behaviorType={routeBehaviorTypes.switchTab}
            onSwitchTab={onSwitchTab}
          >
            {labels.viewCoaches}
          </ActionLink>
        }
      />
      <div className="dashboard-coach-grid">
        {filterVisibleItems(coaches).map((coach) => (
          <CoachCard coach={coach} labels={labels} variant="dashboard" key={coach.id} />
        ))}
      </div>
    </article>
  );
}

function AthletesDashboardPanel({ athletes, labels, section, onSwitchTab }) {
  return (
    <article className="dashboard-panel">
      <DashboardSectionHeader
        title={section.title}
        description={section.description}
        action={
          <ActionLink
            target="athletes"
            behaviorType={routeBehaviorTypes.switchTab}
            onSwitchTab={onSwitchTab}
          >
            {labels.viewAllAthletes}
          </ActionLink>
        }
      />
      <div className="dashboard-athlete-grid">
        {filterFeaturedItems(athletes).map((athlete) => (
          <AthleteCard
            athlete={athlete}
            labels={labels}
            variant="dashboard"
            key={athlete.id}
          />
        ))}
      </div>
    </article>
  );
}

function MediaDashboardPanel({ mediaItems, labels, section, onSwitchTab }) {
  return (
    <article className="dashboard-panel">
      <DashboardSectionHeader
        title={section.title}
        description={section.description}
        action={
          <ActionLink
            target="highlights"
            behaviorType={routeBehaviorTypes.switchTab}
            onSwitchTab={onSwitchTab}
          >
            {labels.viewAllHighlights}
          </ActionLink>
        }
      />
      <div className="dashboard-media-grid">
        {filterVisibleItems(mediaItems).map((mediaItem) => (
          <HighlightCard mediaItem={mediaItem} labels={labels} key={mediaItem.id} />
        ))}
      </div>
    </article>
  );
}

function ScheduleDashboardPanel({ schedule }) {
  const scheduleItems = filterVisibleItems(schedule?.items || []);

  if (!schedule) {
    return null;
  }

  return (
    <article
      className="dashboard-panel dashboard-panel--schedule"
      id={schedule.anchorId || undefined}
    >
      <DashboardSectionHeader title={schedule.title} />
      <div className="dashboard-schedule-grid">
        {scheduleItems.map((item) => (
          <div className="dashboard-schedule-card" key={item.id}>
            <strong>{item.label}</strong>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
      <TrustNote>{schedule.note}</TrustNote>
    </article>
  );
}

function ProfileDetailsDashboardPanel({ profileDetails }) {
  const [activeDetail, setActiveDetail] = useState(null);
  const detailItems = filterVisibleItems(profileDetails?.items || []);
  const activeDetailTitle = activeDetail ? getDetailModalTitle(activeDetail) : "";
  const activeDetailDescription = activeDetail
    ? getDetailModalDescription(activeDetail)
    : "";

  useEffect(() => {
    if (!activeDetail) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveDetail(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDetail]);

  if (!profileDetails) {
    return null;
  }

  return (
    <>
      <article className="dashboard-panel dashboard-panel--profile-details">
        <DashboardSectionHeader
          title={profileDetails.title}
          description={profileDetails.description}
        />
        <div className="dashboard-profile-detail-grid">
          {detailItems.map((item) => (
            <button
              className="dashboard-profile-detail-card dashboard-profile-detail-card--button"
              key={item.id}
              type="button"
              onClick={() => setActiveDetail(item)}
              aria-label={`Open ${getDetailModalTitle(item)} profile detail`}
            >
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </button>
          ))}
        </div>
      </article>

      {activeDetail ? (
        <div
          className="gym-hero-lightbox dashboard-detail-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dashboard-detail-lightbox-title"
        >
          <button
            className="gym-hero-lightbox__backdrop"
            type="button"
            aria-label={`Close ${activeDetailTitle} detail`}
            onClick={() => setActiveDetail(null)}
          />
          <div className="gym-hero-lightbox__panel dashboard-detail-lightbox__panel">
            <button
              className="gym-hero-lightbox__close"
              type="button"
              onClick={() => setActiveDetail(null)}
              aria-label={`Close ${activeDetailTitle} detail`}
            >
              Close
            </button>
            <div className="gym-hero-lightbox__media gym-hero-lightbox__media--profile-detail">
              <div className="gym-hero-lightbox__placeholder dashboard-detail-lightbox__content">
                {activeDetail.iconLabel ? (
                  <span className="dashboard-detail-lightbox__icon" aria-hidden="true">
                    {activeDetail.iconLabel}
                  </span>
                ) : null}
                <strong id="dashboard-detail-lightbox-title">{activeDetailTitle}</strong>
                <p>{activeDetailDescription}</p>
                <div className="dashboard-detail-lightbox__details">
                  <div>
                    <span>Profile value</span>
                    <strong>{activeDetail.value}</strong>
                  </div>
                  <div>
                    <span>Approval status</span>
                    <strong>{activeDetail.approval_status || activeDetail.content_status}</strong>
                  </div>
                </div>
                {activeDetail.note ? (
                  <p className="dashboard-detail-lightbox__note">{activeDetail.note}</p>
                ) : null}
              </div>
            </div>
            <div className="gym-hero-lightbox__caption">
              <strong>{activeDetail.label}</strong>
              <span>{activeDetail.content_status}</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function ContactDashboardPanel({ contactPreview, onSwitchTab }) {
  if (!contactPreview) {
    return null;
  }

  return (
    <article className="dashboard-panel dashboard-panel--contact">
      <DashboardSectionHeader title={contactPreview.title} />
      <div className="dashboard-contact-layout">
        <div className="dashboard-contact-detail-list">
          {filterVisibleItems(contactPreview.details).map((detail) => (
            <div className="dashboard-contact-detail" key={detail.id}>
              <span>{detail.label}</span>
              <strong>{detail.value}</strong>
            </div>
          ))}
        </div>
        <div className="dashboard-contact-actions">
          {sortByDisplayOrder(contactPreview.buttons).map((button) => (
            <ActionLink
              className={`dashboard-button dashboard-button--${button.variant || "secondary"}`}
              disabled={!button.isActive}
              target={button.target}
              behaviorType={getBehaviorType(button.behaviorType)}
              onSwitchTab={onSwitchTab}
              key={button.id}
            >
              {button.label}
            </ActionLink>
          ))}
        </div>
      </div>
      <TrustNote>{contactPreview.trustNote}</TrustNote>
    </article>
  );
}

function OverviewContent({
  gym,
  athletes,
  coaches,
  mediaItems,
  contactLinks,
  profileConfig,
  labels,
  onSwitchTab,
}) {
  const dashboard = gym.profileDashboard || {};
  const sectionDescriptions = profileConfig.overview.sectionDescriptions;

  return (
    <div className={`profile-dashboard profile-dashboard--${dashboard.layoutVariant}`}>
      <SectionContainer variant="dashboard-summary-row">
        <InfoSummaryCards cards={dashboard.infoSummaryCards} />
      </SectionContainer>

      <SectionContainer variant="dashboard-three-column">
        <div className="dashboard-three-column">
          <AboutDashboardCard about={dashboard.about || gym.overview} />
          <CoachesDashboardPanel
            coaches={coaches}
            labels={labels}
            description={sectionDescriptions.coaches}
            onSwitchTab={onSwitchTab}
          />
          <AthletesDashboardPanel
            athletes={athletes}
            labels={labels}
            section={dashboard.athletes}
            onSwitchTab={onSwitchTab}
          />
        </div>
      </SectionContainer>

      <SectionContainer variant="dashboard-two-column">
        <div className="dashboard-two-column dashboard-two-column--media-schedule">
          <MediaDashboardPanel
            mediaItems={mediaItems}
            labels={labels}
            section={dashboard.media}
            onSwitchTab={onSwitchTab}
          />
          <ScheduleDashboardPanel schedule={dashboard.schedulePreview} />
        </div>
      </SectionContainer>

      <SectionContainer variant="dashboard-two-column">
        <div className="dashboard-two-column dashboard-two-column--details-contact">
          <ProfileDetailsDashboardPanel profileDetails={dashboard.profileDetails} />
          <ContactDashboardPanel
            contactPreview={dashboard.contactPreview}
            contactLinks={contactLinks}
            onSwitchTab={onSwitchTab}
          />
        </div>
      </SectionContainer>

      <SectionContainer
        title={labels.sections.clubHighlights}
        variant="dashboard-route-cards"
      >
        <ClubHighlightsRow items={profileConfig.clubHighlights} labels={labels} />
      </SectionContainer>
    </div>
  );
}

export default OverviewContent;
