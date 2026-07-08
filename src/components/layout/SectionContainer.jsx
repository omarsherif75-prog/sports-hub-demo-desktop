function SectionContainer({
  children,
  title,
  description,
  variant = "default",
  actions,
}) {
  return (
    <section className={`section section--${variant}`}>
      {title || description || actions ? (
        <div className="section__header">
          <div>
            {title ? <h2 className="section__title">{title}</h2> : null}
            {description ? <p className="section__description">{description}</p> : null}
          </div>
          {actions ? <div className="section__actions">{actions}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export default SectionContainer;
