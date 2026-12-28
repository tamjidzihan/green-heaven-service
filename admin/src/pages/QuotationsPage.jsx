import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api";

const statuses = ["pending", "under_review", "contacted", "quotation_sent", "approved", "rejected", "completed"];
const statusLabels = { pending: "Pending", under_review: "Under review", contacted: "Contacted", quotation_sent: "Quotation sent", approved: "Approved", rejected: "Rejected", completed: "Completed" };

export default function QuotationsPage() {
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (page = 1) => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ page, limit: "20", sort });
    if (search) params.set("search", search);
    if (status) params.set("status", status);
    try {
      const body = await api(`/api/v1/admin/quotations?${params}`);
      setRows(body.data);
      setMeta(body.meta);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [search, sort, status]);

  useEffect(() => {
    load(1);
    // Search is submitted explicitly so typing does not trigger API requests.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, sort]);

  function submitSearch(event) {
    event.preventDefault();
    load(1);
  }

  return (
    <>
      <div className="page-heading">
        <div><p className="eyebrow">Management</p><h1>Quotation requests</h1></div>
      </div>
      <section className="panel quotation-table-panel">
        <form className="table-toolbar" onSubmit={submitSearch}>
          <label className="search-field">
            <Search size={17} />
            <span className="sr-only">Search quotations</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search customer, email, phone or reference…" />
          </label>
          <label>
            <span className="sr-only">Filter status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              {statuses.map((item) => <option key={item} value={item}>{statusLabels[item]}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort quotations</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
          <button className="secondary-button" type="submit">Search</button>
        </form>
        {error && <div className="page-alert" role="alert">{error}</div>}
        {loading ? (
          <div className="page-loading" role="status">Loading quotations…</div>
        ) : rows.length === 0 ? (
          <div className="empty-state">No quotation requests match this view.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Reference</th><th>Customer</th><th>Service</th><th>Contact</th><th>Submitted</th><th>Status</th><th /></tr></thead>
              <tbody>
                {rows.map((quotation) => (
                  <tr key={quotation.id}>
                    <td><strong>{quotation.referenceNumber}</strong></td>
                    <td><strong>{quotation.customerName}</strong>{quotation.companyName && <small>{quotation.companyName}</small>}</td>
                    <td>{quotation.serviceCategory}</td>
                    <td><a href={`mailto:${quotation.email}`}>{quotation.email || "—"}</a>{quotation.phone && <small><a href={`tel:${quotation.phone}`}>{quotation.phone}</a></small>}</td>
                    <td>{new Date(quotation.createdAt).toLocaleString()}</td>
                    <td><span className={`status-badge status-badge--${quotation.status}`}>{statusLabels[quotation.status]}</span></td>
                    <td><Link className="row-action" to={`/quotations/${quotation.id}`}>View</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="table-pagination">
          <span>{meta.total} total requests</span>
          <div>
            <button disabled={meta.page <= 1} onClick={() => load(meta.page - 1)} type="button"><ArrowLeft size={16} /> Previous</button>
            <span>Page {meta.page} of {meta.totalPages || 1}</span>
            <button disabled={meta.page >= meta.totalPages} onClick={() => load(meta.page + 1)} type="button">Next <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>
    </>
  );
}
