import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band nf">
      <div className="band-inner">
        <div className="giant ice" aria-hidden="true">404</div>
        <span className="fallen" aria-hidden="true">FOUND</span>
        <h1>Okay. This one is actually not found.</h1>
        <p>Even the stamp fell off. Ironic, we know. Try searching, or ask people.</p>
        <div className="actions">
          <Link href="/" className="btn btn-glow">Take me home</Link>
          <Link href="/ask" className="btn btn-ghost">File a lost report</Link>
        </div>
      </div>
    </section>
  );
}
