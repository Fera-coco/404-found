import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nf">
      <div className="big-code" aria-hidden="true">
        4<span className="zero">0</span>4
      </div>
      <span className="fallen" aria-hidden="true">FOUND</span>
      <h1>Okay. This one is actually not found.</h1>
      <p>Even the stamp fell off. Ironic, we know. Try searching, or ask people.</p>
      <div className="stack" style={{ maxWidth: 360, margin: "0 auto" }}>
        <Link href="/" className="btn btn-dark">Take me home</Link>
        <Link href="/ask" className="btn btn-ghost">File a lost report</Link>
      </div>
    </div>
  );
}
