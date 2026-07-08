import { homePageConfig } from "../config/homePageConfig.js";

function HomeMark({ label = "SH", className = "" }) {
  return <span className={`home-mark ${className}`}>{label}</span>;
}

function HomeCta({ cta, variant = "primary" }) {
  if (!cta?.route) {
    return null;
  }

  return (
    <a className={`home-button home-button--${variant}`} href={cta.route}>
      {cta.label}
    </a>
  );
}

function HeroSection({ hero }) {
  const heroImageStyle = {
    "--home-hero-image": `url(${hero.heroImage})`,
    "--home-hero-position": hero.heroBackgroundPosition || "right center",
    "--home-hero-overlay": hero.heroOverlayBackground,
  };

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div
        className="home-hero__image"
        role="img"
        aria-label={hero.heroImageAlt}
        style={heroImageStyle}
      />
      <div className="home-hero__shade" aria-hidden="true" />
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          {hero.eyebrow ? <p className="home-eyebrow">{hero.eyebrow}</p> : null}
          <h1 id="home-hero-title">{hero.headline}</h1>
          <strong>{hero.subheadline}</strong>
          <p>{hero.description}</p>
          <div className="home-hero__actions">
            <HomeCta cta={hero.primaryCta} />
            <HomeCta cta={hero.secondaryCta} variant="secondary" />
          </div>
        </div>
        <div className="home-hero__trust-row" aria-label="Sports Hub value points">
          {hero.trustPoints.map((point) => (
            <article className="home-trust-card" key={point.id}>
              <HomeMark label={point.iconLabel} />
              <div>
                <h2>{point.title}</h2>
                <p>{point.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickExplore({ section }) {
  return (
    <section
      className="home-section home-section--quick"
      id={section.id}
      aria-labelledby="home-quick-title"
    >
      <div className="home-quick-panel">
        <h2 id="home-quick-title">{section.title}</h2>
        <div className="home-quick-grid">
          {section.items.map((item) => (
            <a className="home-quick-card" href={item.route} key={item.id}>
              <HomeMark label={item.iconLabel} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function PanelHeader({ title, action }) {
  return (
    <header className="home-panel-header">
      <h2>{title}</h2>
      {action?.route ? <a href={action.route}>{action.label}</a> : null}
    </header>
  );
}

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "SH";

function AthleteRow({ athlete }) {
  const imageSource = typeof athlete.image === "string" ? athlete.image : athlete.image?.src;
  const imageAlt =
    athlete.image && typeof athlete.image === "object"
      ? athlete.image.alt || `${athlete.name} profile image`
      : `${athlete.name} profile image`;
  const isClickable = Boolean(athlete.isClickable && athlete.route);
  const Element = isClickable ? "a" : "article";
  const elementProps = isClickable
    ? { href: athlete.route }
    : { "aria-label": `${athlete.name} demo-safe profile placeholder` };
  const initials = athlete.initials || getInitials(athlete.name);

  return (
    <Element
      className={`home-athlete-row ${isClickable ? "is-clickable" : "is-static"}`}
      {...elementProps}
    >
      <div
        className={`home-athlete-row__portrait ${imageSource ? "has-image" : "is-placeholder"}`}
        aria-hidden={imageSource ? undefined : "true"}
      >
        {imageSource ? <img src={imageSource} alt={imageAlt} /> : <span>{initials}</span>}
      </div>
      <div className="home-athlete-row__body">
        <div className="home-athlete-row__header">
          <h3>{athlete.name}</h3>
          {athlete.status ? <span>{athlete.status}</span> : null}
        </div>
        <strong>{athlete.nickname || athlete.profileLabel}</strong>
        <dl className="home-athlete-row__meta">
          <div>
            <dt>Weight class</dt>
            <dd>{athlete.weightClass || "Pending"}</dd>
          </div>
          <div>
            <dt>Record</dt>
            <dd>{athlete.record || "Pending"}</dd>
          </div>
        </dl>
      </div>
    </Element>
  );
}

function GymCard({ gym }) {
  const isClickable = Boolean(gym.isClickable !== false && gym.route);
  const Element = isClickable ? "a" : "article";
  const elementProps = isClickable ? { href: gym.route } : {};
  const imageSource = typeof gym.image === "string" ? gym.image : gym.image?.src;
  const imageAlt =
    gym.image && typeof gym.image === "object"
      ? gym.image.alt || `${gym.name} gym image`
      : `${gym.name} gym image`;

  return (
    <Element
      className={`home-gym-row ${isClickable ? "is-clickable" : "is-static"}`}
      {...elementProps}
    >
      <div className={`home-gym-row__visual ${imageSource ? "has-image" : "is-placeholder"}`}>
        {imageSource ? <img src={imageSource} alt={imageAlt} /> : <span>{gym.initials}</span>}
      </div>
      <div className="home-gym-row__body">
        <span className="home-gym-row__label">{gym.profileLabel || gym.badge}</span>
        <h3>{gym.name}</h3>
        <p className="home-gym-row__location">{gym.location}</p>
        <small className="home-gym-row__description">{gym.description}</small>
        {gym.actionLabel ? (
          <strong className="home-gym-row__action">{gym.actionLabel}</strong>
        ) : null}
      </div>
    </Element>
  );
}

function EventCard({ event }) {
  const isClickable = Boolean(event.route);
  const Element = isClickable ? "a" : "article";
  const elementProps = isClickable ? { href: event.route } : {};

  return (
    <Element className={`home-event-row ${isClickable ? "is-clickable" : "is-static"}`} {...elementProps}>
      <div className="home-event-row__date">
        {event.month && event.day ? (
          <>
            <span>{event.month}</span>
            <strong>{event.day}</strong>
          </>
        ) : (
          <strong>{event.initials}</strong>
        )}
      </div>
      <div className="home-event-row__body">
        <h3>{event.title}</h3>
        <span className="home-event-row__location">{event.location}</span>
        <div className="home-event-row__meta">
          <span className={`home-event-row__status home-event-row__status--${event.statusKey}`}>
            {event.status}
          </span>
          {event.dateLabel ? <p>{event.dateLabel}</p> : null}
        </div>
      </div>
    </Element>
  );
}

function DiscoveryDashboard({ featured }) {
  return (
    <section
      className="home-section home-featured"
      id={featured.id}
      aria-label="Sports Hub discovery dashboard"
    >
      <article className="home-feature-panel home-feature-panel--athletes">
        <PanelHeader title={featured.trendingAthletes.title} action={featured.trendingAthletes.action} />
        <div className="home-athlete-list">
          {featured.trendingAthletes.items.map((athlete) => (
            <AthleteRow athlete={athlete} key={athlete.id} />
          ))}
        </div>
      </article>

      <article className="home-feature-panel home-feature-panel--gyms">
        <PanelHeader title={featured.topGyms.title} action={featured.topGyms.action} />
        <div className="home-stack-list">
          {featured.topGyms.items.map((gym) => (
            <GymCard gym={gym} key={gym.id} />
          ))}
        </div>
      </article>

      <article className="home-feature-panel home-feature-panel--events">
        <PanelHeader title={featured.events.title} action={featured.events.action} />
        <div className="home-stack-list">
          {featured.events.items.map((event) => (
            <EventCard event={event} key={event.id} />
          ))}
        </div>
      </article>
    </section>
  );
}

function EcosystemSection({ ecosystem }) {
  return (
    <section className="home-ecosystem" aria-labelledby="home-ecosystem-title">
      <div className="home-section-heading">
        <p className="home-eyebrow">{ecosystem.eyebrow}</p>
        <h2 id="home-ecosystem-title">{ecosystem.title}</h2>
        <p>{ecosystem.description}</p>
      </div>
      <div className="home-proof-grid">
        {ecosystem.items.map((item) => (
          <article className="home-proof-card" key={item.id}>
            <HomeMark label={item.iconLabel} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks({ section }) {
  return (
    <section className="home-how" aria-labelledby="home-how-title">
      <div className="home-section-heading">
        <p className="home-eyebrow">{section.eyebrow}</p>
        <h2 id="home-how-title">{section.title}</h2>
      </div>
      <div className="home-step-grid">
        {section.steps.map((step) => (
          <article className="home-step-card" key={step.id}>
            <span>{step.number}</span>
            <HomeMark label={step.number} />
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCta({ cta }) {
  return (
    <section className="home-final-cta" aria-labelledby="home-final-cta-title">
      <div>
        <h2 id="home-final-cta-title">{cta.title}</h2>
        <p>{cta.description}</p>
      </div>
      <div className="home-final-cta__actions">
        <HomeCta cta={cta.primaryCta} />
        <HomeCta cta={cta.secondaryCta} variant="secondary" />
      </div>
    </section>
  );
}

function HomeFooter({ brand, footer }) {
  return (
    <footer className="home-footer">
      <div className="home-footer__brand">
        <a className="home-footer__logo" href={brand.brandRoute || "/"}>
          <HomeMark label={brand.shortName} />
          <span>{brand.platformName}</span>
        </a>
        <p>{brand.tagline}</p>
        <div className="home-social-row" aria-label="Social placeholders">
          {footer.socialLinks.map((link) => (
            <span key={link.id}>{link.label}</span>
          ))}
        </div>
      </div>
      <div className="home-footer__links">
        {footer.groups.map((group) => (
          <nav aria-label={group.title} key={group.id}>
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <a href={link.route} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className="home-footer__newsletter">
        <h2>{footer.newsletterTitle}</h2>
        <p>{footer.newsletterDescription}</p>
        <div className="home-newsletter-field">
          <input aria-label={footer.newsletterPlaceholder} placeholder={footer.newsletterPlaceholder} />
        </div>
      </div>
    </footer>
  );
}

function HomePage({ brand }) {
  return (
    <article className="home-page">
      <HeroSection hero={homePageConfig.hero} />
      <QuickExplore section={homePageConfig.quickExplore} />
      <DiscoveryDashboard featured={homePageConfig.featured} />
      <div className="home-section home-insight-row">
        <EcosystemSection ecosystem={homePageConfig.ecosystem} />
        <HowItWorks section={homePageConfig.howItWorks} />
      </div>
      <FinalCta cta={homePageConfig.finalCta} />
      <HomeFooter brand={brand} footer={homePageConfig.footer} />
    </article>
  );
}

export default HomePage;
