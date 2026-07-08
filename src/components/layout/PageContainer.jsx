function PageContainer({ children, maxWidth }) {
  return (
    <div
      className="page-shell"
      style={maxWidth ? { "--page-max-width": maxWidth } : undefined}
    >
      {children}
    </div>
  );
}

export default PageContainer;
