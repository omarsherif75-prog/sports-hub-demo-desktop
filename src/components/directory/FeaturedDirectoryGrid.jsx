import PlaceholderBlock from "../shared/PlaceholderBlock.jsx";
import { labelsConfig } from "../../config/labelsConfig.js";
import {
  filterFeaturedItems,
  filterVisibleItems,
  sortByDisplayOrder,
} from "../../utils/contentFilters.js";

function FeaturedDirectoryCard({ item }) {
  const badges = sortByDisplayOrder(filterVisibleItems(item.badges || []));
  const logo = item.logo || {};

  return (
    <a className="featured-directory-card" href={item.route}>
      <div className="featured-directory-card__logo" aria-hidden="true">
        {logo.src ? (
          <img src={logo.src} alt={logo.altText || `${item.name} logo`} />
        ) : (
          <PlaceholderBlock
            label={logo.placeholderLabel || labelsConfig.addLogoHere}
            className="featured-directory-card__logo-placeholder"
          />
        )}
      </div>
      <div className="featured-directory-card__body">
        {badges.length ? (
          <div className="featured-directory-card__badges" aria-label="Directory status">
            {badges.map((badge) => (
              <span
                className={[
                  "featured-directory-card__badge",
                  `featured-directory-card__badge--${badge.tone || badge.content_status}`,
                ].join(" ")}
                key={badge.id}
              >
                {badge.label}
              </span>
            ))}
          </div>
        ) : null}
        <div>
          <h2>{item.name}</h2>
          <p className="featured-directory-card__profile-line">{item.profileLine}</p>
        </div>
        <p className="featured-directory-card__type">{item.typeLabel}</p>
        {item.details?.length ? (
          <dl className="featured-directory-card__details">
            {item.details.map((detail) => (
              <div key={detail.id}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {item.shortDescription ? (
          <p className="featured-directory-card__description">{item.shortDescription}</p>
        ) : null}
        <span className="featured-directory-card__action">{item.actionLabel}</span>
      </div>
    </a>
  );
}

function FeaturedDirectoryGrid({ config }) {
  const items = sortByDisplayOrder(filterFeaturedItems(config?.items || []));

  if (!config || !items.length) {
    return null;
  }

  return (
    <section className="featured-directory" aria-labelledby="featured-directory-title">
      <div className="featured-directory__header">
        <p>{config.eyebrow}</p>
        <h2 id="featured-directory-title">{config.title}</h2>
        {config.description ? <span>{config.description}</span> : null}
      </div>
      <div className="featured-directory__grid">
        {items.map((item) => (
          <FeaturedDirectoryCard item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedDirectoryGrid;
