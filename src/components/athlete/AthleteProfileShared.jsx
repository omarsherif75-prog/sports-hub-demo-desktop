const iconLabels = {
  camp: "TC",
  competition: "CP",
  event: "EV",
  gym: "GY",
  location: "LO",
  medal: "MD",
  shield: "SH",
  sparring: "SP",
  trophy: "RC",
  weight: "KG",
};

const socialIconLabels = {
  facebook: "f",
  instagram: "IG",
  tiktok: "TT",
  x: "X",
  youtube: "YT",
};

export const socialPlatformOrder = ["instagram", "tiktok", "x", "youtube", "facebook"];

export function ProfileIcon({ icon, className = "" }) {
  return (
    <span className={`athlete-profile__icon athlete-profile__icon--${icon} ${className}`}>
      {iconLabels[icon] || "SH"}
    </span>
  );
}

export const getSocialItems = (socials = {}) =>
  socialPlatformOrder
    .map((platform) => [platform, socials[platform]])
    .filter(([, social]) => Boolean(social));

export function SocialProfileGrid({ socials = {}, fallbackRoute = "#", variant = "default" }) {
  const socialItems = getSocialItems(socials);

  if (!socialItems.length) {
    return null;
  }

  return (
    <div className={`athlete-social-grid athlete-social-grid--${variant}`}>
      {socialItems.map(([platform, social]) => {
        const isActive = Boolean(social.enabled && social.url);
        const href = isActive ? social.url : fallbackRoute;

        return (
          <a
            className={[
              "athlete-social-link",
              `athlete-social-link--${platform}`,
              `athlete-social-link--${variant}`,
              isActive ? "is-active" : "is-muted",
            ].join(" ")}
            href={href}
            target={isActive ? "_blank" : undefined}
            rel={isActive ? "noopener noreferrer" : undefined}
            aria-label={
              isActive
                ? `Open ${social.label}`
                : `${social.label} profile coming soon`
            }
            key={platform}
          >
            <span className="athlete-social-link__icon" aria-hidden="true">
              {socialIconLabels[platform] || social.label?.slice(0, 2) || "SH"}
            </span>
            <span className="athlete-social-link__label">{social.label}</span>
            <small>{isActive ? "Open profile" : "Coming soon"}</small>
          </a>
        );
      })}
    </div>
  );
}

export function ProfileCardHeader({ title, eyebrow, actionLabel, actionHref }) {
  return (
    <div className="athlete-profile__card-header">
      <div>
        {eyebrow ? <p>{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      {actionLabel && actionHref ? (
        <a href={actionHref} className="athlete-profile__text-action">
          {actionLabel}
        </a>
      ) : null}
    </div>
  );
}

export function MediaTile({ item, variant = "default" }) {
  return (
    <a
      className={`athlete-profile__media-tile athlete-profile__media-tile--${variant}`}
      href={item.route}
    >
      <span className="athlete-profile__play-button" aria-hidden="true" />
      <span className="athlete-profile__media-label">{item.label || item.title}</span>
      <strong>{item.title}</strong>
      {item.duration ? <small>{item.duration}</small> : null}
    </a>
  );
}

export const scrollToTarget = (target) => {
  const element = target ? document.querySelector(target) : null;

  if (!element) {
    return;
  }

  element.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const getActionProps = (action) => {
  if (!action?.target) {
    return {};
  }

  if (action.type === "scroll") {
    return {
      href: action.target,
      "aria-label": action.ariaLabel,
      onClick: (event) => {
        event.preventDefault();
        scrollToTarget(action.target);
      },
    };
  }

  if (action.type === "external") {
    return {
      href: action.target,
      target: "_blank",
      rel: "noreferrer",
      "aria-label": action.ariaLabel,
    };
  }

  return {
    href: action.target,
    "aria-label": action.ariaLabel,
  };
};

export function AthleteSectionNav({ items = [], currentPath }) {
  return (
    <nav className="athlete-profile__section-nav" aria-label="Athlete profile sections">
      <div className="athlete-profile__section-nav-inner">
        {items.map((item, index) => {
          const href = item.route || `#${item.id}`;
          const itemRoutes = [href, ...(item.routeAliases || [])].filter(Boolean);
          const isActive = currentPath ? itemRoutes.includes(currentPath) : index === 0;

          return (
            <a
              className={isActive ? "is-active" : ""}
              href={href}
              aria-current={isActive ? "page" : undefined}
              key={item.id}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
