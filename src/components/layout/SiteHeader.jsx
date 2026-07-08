function SiteHeader({
  brand,
  navigationItems = [],
  utilityItems = [],
  currentPath = "/",
  homeRoute = "/",
}) {
  const visibleItems = navigationItems
    .filter((item) => item.visible)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
  const visibleUtilityItems = utilityItems
    .filter((item) => item.visible)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

  const isActiveItem = (item) =>
    item.activeWhen?.some((path) => currentPath === path || currentPath.startsWith(`${path}/`));

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href={homeRoute}>
          {brand.markUrl ? (
            <img src={brand.markUrl} alt="" className="site-header__mark" />
          ) : (
            <span className="site-header__fallback-mark">{brand.shortName}</span>
          )}
          <span className="site-header__brand-stack">
            <span className="site-header__brand-text">
              {brand.navBrandLabel || brand.platformName}
            </span>
            {brand.tagline ? <small>{brand.tagline}</small> : null}
          </span>
        </a>
        <nav className="site-header__nav" aria-label="Primary navigation">
          {visibleItems.map((item) => {
            const isActive = isActiveItem(item);

            return (
              <a
                className={isActive ? "site-header__link is-active" : "site-header__link"}
                href={item.route}
                key={item.id}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        {visibleUtilityItems.length ? (
          <nav className="site-header__utility" aria-label="Account and platform actions">
            {visibleUtilityItems.map((item) => (
              <a
                className={`site-header__utility-link site-header__utility-link--${item.variant || "default"}`}
                href={item.route}
                key={item.id}
              >
                {item.id === "search" ? (
                  <span className="site-header__search-icon" aria-hidden="true" />
                ) : null}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}

export default SiteHeader;
