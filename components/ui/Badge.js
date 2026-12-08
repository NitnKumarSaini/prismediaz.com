export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border-warm bg-cream-dark px-3 py-1 text-xs font-medium text-ink-muted ${className}`}
    >
      {children}
    </span>
  );
}
