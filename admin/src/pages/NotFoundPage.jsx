import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="panel status-panel status-panel--inline">
      <p className="detail-reference">404</p>
      <h1>Page not found</h1>
      <p>The administration route you requested does not exist or may have moved.</p>
      <Link className="secondary-button" to="/">
        <ArrowLeft aria-hidden="true" size={16} /> Back to dashboard
      </Link>
    </section>
  );
}
