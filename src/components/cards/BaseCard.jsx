function BaseCard({
  children,
  className = "",
  as: Element = "article",
  href,
  ...props
}) {
  const resolvedProps = Element === "a" ? { href, ...props } : props;

  return (
    <Element className={`base-card ${className}`} {...resolvedProps}>
      {children}
    </Element>
  );
}

export default BaseCard;
