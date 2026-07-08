import { useState } from "react";
import PageContainer from "../components/layout/PageContainer.jsx";
import GymHero from "../components/gym/GymHero.jsx";
import ProfileTabs from "../components/gym/ProfileTabs.jsx";
import OverviewContent from "../components/gym/OverviewContent.jsx";
import HighlightsTabContent from "../components/gym/tabContent/HighlightsTabContent.jsx";
import AthletesTabContent from "../components/gym/tabContent/AthletesTabContent.jsx";
import CoachesTabContent from "../components/gym/tabContent/CoachesTabContent.jsx";
import ScheduleTabContent from "../components/gym/tabContent/ScheduleTabContent.jsx";
import SponsorsTabContent from "../components/gym/tabContent/SponsorsTabContent.jsx";
import ContactTabContent from "../components/gym/tabContent/ContactTabContent.jsx";
import SponsorFooterStrip from "../components/gym/SponsorFooterStrip.jsx";
import { comingSoonTabConfig } from "../config/comingSoonConfig.js";
import { labelsConfig } from "../config/labelsConfig.js";
import { layoutConfig } from "../config/layoutConfig.js";
import { typographyConfig } from "../config/typographyConfig.js";

function GymProfilePage({
  gym,
  athletes,
  coaches,
  mediaItems,
  sponsors,
  contactLinks,
  profileConfig,
  sponsorFooterConfig,
  currentPath,
}) {
  const [activeTab, setActiveTab] = useState(profileConfig.defaultActiveTab);

  const sharedTabProps = {
    labels: labelsConfig,
    onSwitchTab: setActiveTab,
  };

  const tabContent = {
    overview: (
      <OverviewContent
        gym={gym}
        athletes={athletes}
        coaches={coaches}
        mediaItems={mediaItems}
        contactLinks={contactLinks}
        profileConfig={profileConfig}
        labels={labelsConfig}
        onSwitchTab={setActiveTab}
      />
    ),
    highlights: (
      <HighlightsTabContent
        mediaItems={mediaItems}
        config={comingSoonTabConfig.highlights}
        {...sharedTabProps}
      />
    ),
    athletes: (
      <AthletesTabContent
        athletes={athletes}
        config={comingSoonTabConfig.athletes}
        {...sharedTabProps}
      />
    ),
    coaches: (
      <CoachesTabContent
        coaches={coaches}
        description={profileConfig.tabs.coachesDescription}
        trustNote={profileConfig.tabs.coachesTrustNote}
        {...sharedTabProps}
      />
    ),
    schedule: (
      <ScheduleTabContent
        config={comingSoonTabConfig.schedule}
        {...sharedTabProps}
      />
    ),
    sponsors: (
      <SponsorsTabContent
        sponsors={sponsors}
        title={profileConfig.tabs.sponsorsTitle}
        description={profileConfig.tabs.sponsorsDescription}
        trustNote={profileConfig.tabs.sponsorsTrustNote}
        {...sharedTabProps}
      />
    ),
    contact: (
      <ContactTabContent
        contactLinks={contactLinks}
        title={profileConfig.tabs.contactTitle}
        description={profileConfig.tabs.contactDescription}
        {...sharedTabProps}
      />
    ),
  };

  return (
    <PageContainer maxWidth={layoutConfig.page.maxWidth}>
      <GymHero
        gym={gym}
        labels={labelsConfig}
        heroConfig={profileConfig.hero}
        layout={layoutConfig.hero}
        typography={typographyConfig}
        onSwitchTab={setActiveTab}
      />
      <ProfileTabs
        tabs={profileConfig.tabOrder}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      <div className="active-tab-content" id={`${activeTab}-tab`}>
        {tabContent[activeTab] || tabContent.overview}
      </div>
      <SponsorFooterStrip
        sponsors={sponsors}
        labels={labelsConfig}
        config={sponsorFooterConfig}
        currentPath={currentPath}
        activeTab={activeTab}
        onSwitchTab={setActiveTab}
      />
    </PageContainer>
  );
}

export default GymProfilePage;
