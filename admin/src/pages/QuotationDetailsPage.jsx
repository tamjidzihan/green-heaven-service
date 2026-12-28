import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Download, Mail, MapPin, Phone, StickyNote } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";

const statuses = ["pending", "under_review", "contacted", "quotation_sent", "approved", "rejected", "completed"];
const statusLabels = { pending: "Pending", under_review: "Under review", contacted: "Contacted", quotation_sent: "Quotation sent", approved: "Approved", rejected: "Rejected", completed: "Completed" };

export default function QuotationDetailsPage() {
  const { id } = useParams();
  const [quotation, setQuotation] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setError("");
    try {
      const body = await api(`/api/v1/admin/quotations/${id}`);
      setQuotation(body.data);
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function changeStatus(event) {
    const status = event.target.value;
    setSaving(true);
    setNotice("");
    try {
      await api(`/api/v1/admin/quotations/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load();
      setNotice("Status updated.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function submitNote(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await api(`/api/v1/admin/quotations/${id}/notes`, {
        method: "POST",
        body: JSON.stringify({ note }),
      });
      setNote("");
      await load();
      setNotice("Internal note added.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function downloadAttachment(attachment) {
    const response = await fetch(`/api/v1/admin/quotations/${id}/attachments/${attachment.id}`, { credentials: "include" });
    if (!response.ok) {
      setError("The attachment could not be downloaded.");
      return;
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = attachment.originalName;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  if (error && !quotation) return <div className="page-alert" role="alert">{error}</div>;
  if (!quotation) return <div className="page-loading" role="status">Loading quotation…</div>;

  return (
    <>
      <div className="detail-heading">
        <div>
          <Link className="back-link" to="/quotations"><ArrowLeft size={16} /> All quotations</Link>
          <p className="eyebrow">Quotation {quotation.referenceNumber}</p>
          <h1>{quotation.subject}</h1>
        </div>
        <label className="status-control">
          Status
          <select disabled={saving} value={quotation.status} onChange={changeStatus}>
            {statuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}
          </select>
        </label>
      </div>
      {error && <div className="page-alert" role="alert">{error}</div>}
      {notice && <div className="page-success" role="status">{notice}</div>}

      <div className="detail-grid">
        <div className="detail-main">
          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">Request details</p><h2>Requirements</h2></div></div>
            <dl className="detail-facts">
              <div><dt>Service</dt><dd>{quotation.serviceCategory}</dd></div>
              <div><dt>Location</dt><dd>{quotation.serviceLocation}</dd></div>
              <div><dt>Submitted</dt><dd>{new Date(quotation.createdAt).toLocaleString()}</dd></div>
              <div><dt>Reference</dt><dd>{quotation.referenceNumber}</dd></div>
            </dl>
            <div className="message-copy"><h3>Message</h3><p>{quotation.message}</p></div>
          </section>

          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">Internal</p><h2>Activity timeline</h2></div></div>
            {quotation.activities?.length ? (
              <ol className="activity-list">
                {[...quotation.activities].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((activity) => (
                  <li key={activity.id}>
                    <span className={`activity-dot activity-dot--${activity.activityType}`} />
                    <div>
                      <p>{activity.description}</p>
                      <small>
                        {activity.admin ? `${activity.admin.name} · ` : ""}
                        {new Date(activity.createdAt).toLocaleString()}
                      </small>
                    </div>
                  </li>
                ))}
              </ol>
            ) : <div className="empty-state">No activity recorded.</div>}
          </section>
        </div>

        <aside className="detail-aside">
          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">Customer</p><h2>{quotation.customerName}</h2></div></div>
            <div className="contact-stack">
              {quotation.companyName && <p><strong>Organization</strong><span>{quotation.companyName}</span></p>}
              {quotation.email && <a href={`mailto:${quotation.email}`}><Mail size={17} /><span>{quotation.email}</span></a>}
              {quotation.phone && <a href={`tel:${quotation.phone}`}><Phone size={17} /><span>{quotation.phone}</span></a>}
              <p><MapPin size={17} /><span>{quotation.serviceLocation}</span></p>
            </div>
          </section>

          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">Files</p><h2>Attachments</h2></div></div>
            {quotation.attachments?.length ? (
              <div className="attachment-list">
                {quotation.attachments.map((attachment) => (
                  <button key={attachment.id} onClick={() => downloadAttachment(attachment)} type="button">
                    <span>{attachment.originalName}</span>
                    <Download size={16} />
                  </button>
                ))}
              </div>
            ) : <div className="empty-state">No attachments.</div>}
          </section>

          <section className="panel">
            <div className="panel-heading"><div><p className="eyebrow">Private</p><h2>Add internal note</h2></div></div>
            <form className="note-form" onSubmit={submitNote}>
              <label>
                <span className="sr-only">Internal note</span>
                <textarea maxLength={5000} onChange={(event) => setNote(event.target.value)} placeholder="Record follow-up details…" required rows={5} value={note} />
              </label>
              <button className="primary-button" disabled={saving || !note.trim()} type="submit"><StickyNote size={16} /> Add note</button>
            </form>
          </section>
        </aside>
      </div>
    </>
  );
}
