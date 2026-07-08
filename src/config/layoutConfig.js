export const layoutConfig = {
  header: {
    position: "static",
    background: "#ffffff",
    border: "1px solid #dedede",
    shadow: "none",
    zIndex: 20,
  },
  page: {
    maxWidth: "var(--platform-canvas-max-width)",
    gutter: "var(--page-gutter)",
  },
  sections: {
    paddingBlock: "clamp(0.95rem, 2vw, 1.65rem)",
    gap: "clamp(0.55rem, 1.4vw, 0.9rem)",
    spacingOverrides: {
      hero: {
        paddingBlock: "clamp(2.5rem, 6vw, 5rem)",
      },
      overview: {
        paddingBlock: "clamp(0.95rem, 2vw, 1.35rem)",
      },
      previews: {
        paddingBlock: "clamp(0.85rem, 1.8vw, 1.35rem)",
      },
      coaches: {
        paddingBlock: "clamp(0.75rem, 1.6vw, 1.2rem)",
      },
      clubHighlights: {
        paddingBlock: "clamp(0.7rem, 1.4vw, 1rem)",
      },
      sponsorFooter: {
        paddingBlock: "1.2rem",
        marginTop: "0.65rem",
      },
      routePlaceholder: {
        paddingBlock: "clamp(0.85rem, 1.8vw, 1.25rem)",
        minHeight: "260px",
      },
    },
  },
  cards: {
    gap: "1rem",
    padding: "1rem",
    minHeight: "120px",
    variants: {
      compact: {
        padding: "0.875rem",
      },
      feature: {
        padding: "1.25rem",
      },
    },
  },
  hero: {
    height: "360px",
    minHeight: "360px",
    fullBleed: true,
    innerMaxWidth: "var(--platform-canvas-max-width)",
    marginTop: "0",
    borderRadius: "0",
    logoSize: "154px",
    layoutVariant: "profileMediaHero",
    overlayOpacity: 0.72,
    locationIcon: "pin",
    titleMaxWidth: "600px",
    copyMaxWidth: "600px",
    titleSize: "clamp(2.45rem, 3vw, 3.2rem)",
    contentPadding: "clamp(1.15rem, 2vw, 1.65rem)",
    contentGap: "clamp(1.15rem, 2.2vw, 1.8rem)",
    desktopColumns: "minmax(210px, 230px) minmax(0, 1fr) minmax(292px, 330px)",
    logoCard: {
      background: "rgba(10, 9, 9, 0.68)",
      border: "1px solid rgba(255, 255, 255, 0.18)",
      shadow: "0 22px 70px rgba(0, 0, 0, 0.42)",
      accentColor: "rgba(215, 25, 32, 0.78)",
      backdropBlur: "18px",
      width: "220px",
      minHeight: "228px",
      padding: "0.82rem",
    },
    mediaGallery: {
      width: "326px",
      minHeight: "270px",
      gap: "0.55rem",
      thumbnailMinHeight: "82px",
    },
    actions: {
      gap: "0.7rem",
      buttonMinWidth: "138px",
    },
  },
  tabs: {
    style: "underline",
    gap: "1.25rem",
    sticky: false,
    activeUnderlineColor: "brandRed",
  },
  desktopLayoutVariants: {
    gymProfile: "heroWithRightLogo",
    highlightsAthletesPreview: "twoColumnMediaAndProfiles",
    coachPreview: "fourColumnGrid",
    clubHighlights: "threeColumnRouteCards",
  },
  mobileLayoutVariants: {
    mobileHeroLogoStyle: "overlapProfileBadge",
    mobileTabStyle: "horizontalScroll",
    mobileAthleteLayout: "stackedCards",
    mobileCoachLayout: "stackedCards",
    mobileSponsorLayout: "horizontalScroll",
    mobileContactLayout: "stackedRows",
  },
  componentOverrides: {},
  itemOverrides: {},
};
