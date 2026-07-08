function PlaceholderBlock({ label, className = "" }) {
  return <div className={`placeholder-block ${className}`}>{label}</div>;
}

export default PlaceholderBlock;
