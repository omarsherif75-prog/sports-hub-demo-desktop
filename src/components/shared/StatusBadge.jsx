function StatusBadge({ children, status }) {
  return <span className={`status-badge status-badge--${status}`}>{children}</span>;
}

export default StatusBadge;
