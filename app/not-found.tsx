import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="big-404">404</div>
      <h1 style={{ margin: "0 0 8px", fontSize: 24 }}>Okay, this one is actually not found.</h1>
      <p className="meta" style={{ display: "block", marginBottom: 20 }}>
        Ironic, we know. Try searching, or ask people.
      </p>
      <div className="stack">
        <Link href="/" className="btn btn-dark">Back home</Link>
        <Link href="/ask" className="btn btn-ghost">Ask a question</Link>
      </div>
    </div>
  );
}
