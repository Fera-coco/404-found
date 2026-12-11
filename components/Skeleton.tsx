export default function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div aria-busy="true">
      <p className="searching">
        searching the streets<span className="cursor" style={{ marginLeft: 4 }} />
      </p>
      <div className="stack">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="skeleton" />
        ))}
      </div>
    </div>
  );
}
