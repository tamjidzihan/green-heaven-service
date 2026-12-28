import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Download, Mail, MapPin, Phone, StickyNote, Trash2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, fetchWithAuth } from "../api";
import ConfirmDialog from "../components/ConfirmDialog";
import {
  QUOTATION_STATUSES,
  formatActivityDescription,
  formatStatus,
} from "../constants/quotations";
import { useToast } from "../hooks/useToast";

export default function QuotationDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [quotation, setQuotation] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(
    async (signal) => {
      setError("");
      try {
        const body = await api(`/api/v1/admin/quotations/${id}`, { signal });
        setQuotation(body.data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      }
    },
    [id],
  );

  useEffect(() => {
    const controller = new AbortController();
    setQuotation(null);
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function changeStatus(event) {
    const status = event.target.value;
    setSaving(true);
    setError("");
    try {
      await api(`/api/v1/admin/quotations/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load();
      toast.success(`Status updated to ${formatStatus(status)}.`, {
        title: "Status saved",
      });
    } catch (requestError) {
      toast.error(requestError.message || "Could not update the status.", {
        title: "Update failed",
      });
    } finally {
      setSaving(false);
    }
  }

  async function submitNote(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api(`/api/v1/admin/quotations/${id}/notes`, {
        method: "POST",
        body: JSON.stringify({ note }),
      });
      setNote("");
      await load();
      toast.success("Internal note added to the activity timeline.", {
        title: "Note saved",
      });
    } catch (requestError) {
      toast.error(requestError.message || "Could not add the internal note.", {
        title: "Note failed",
      });
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!quotation || deleting) return;
    setDeleting(true);
    try {
      await api(`/api/v1/admin/quotations/${id}`, { method: "DELETE" });
      toast.success(`Quotation ${quotation.referenceNumber} was permanently deleted.`, {
        title: "Quotation deleted",
      });
      navigate("/quotations", { replace: true });
    } catch (deleteError) {
      setShowDeleteConfirm(false);
      toast.error(deleteError.message || "Could not delete the quotation.", {
        title: "Delete failed",
      });
    } finally {
      setDeleting(false);
    }
  }

  async function downloadAttachment(attachment) {
    setError("");
    let url;
    try {
      const response = await fetchWithAuth(
        `/api/v1/admin/quotations/${id}/attachments/${attachment.id}`,
      );
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        toast.error(body?.error?.message || "The attachment could not be downloaded.", {
          title: "Download failed",
        });
        return;
      }
      const blob = await response.blob();
      url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = attachment.originalName || "attachment";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      toast.info(`Downloading ${attachment.originalName || "attachment"}…`, {
        title: "Download started",
      });
    } catch (downloadError) {
      toast.error(
        downloadError?.message ||
          "Network error while downloading the attachment. Please try again.",
        { title: "Download failed" },
      );
    } finally {
      if (url) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    }
  }

  if (error && !quotation) return <div className="page-alert" role="alert">{error}</div>;
  if (!quotation) {
    return (
      <div aria-busy="true" className="page-loading" role="status">
        Loading quotation…
      </div>
    );
  }

  const sortedActivities = quotation.activities
    ? [...quotation.activities].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      )
    : [];

  return (
    <>
      <div className="detail-heading">
        <div>
          <Link className="back-link" to="/quotations">
            <ArrowLeft aria-hidden="true" size={16} /> All quotations
          </Link>
          <p className="detail-reference tabular-nums">
            Quotation {quotation.referenceNumber}
          </p>
          <h1>{quotation.subject}</h1>
        </div>
        <div className="detail-actions">
          <label className="status-control">
            Status
            <select disabled={saving || deleting} onChange={changeStatus} value={quotation.status}>
              {QUOTATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </label>
          <button
            className="danger-outline-button"
            disabled={saving || deleting}
            onClick={() => setShowDeleteConfirm(true)}
            type="button"
          >
            <Trash2 aria-hidden="true" size={16} />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {error && <div className="page-alert" role="alert">{error}</div>}

      <div className="detail-grid">
        <div className="detail-main">
          <section className="panel">
            <div className="panel-heading">
              <h2>Requirements</h2>
            </div>
            <dl className="detail-facts">
              <div><dt>Service</dt><dd>{quotation.serviceCategory}</dd></div>
              <div><dt>Location</dt><dd>{quotation.serviceLocation}</dd></div>
              <div><dt>Submitted</dt><dd>{new Date(quotation.createdAt).toLocaleString()}</dd></div>
              <div><dt>Reference</dt><dd>{quotation.referenceNumber}</dd></div>
            </dl>
            <div className="message-copy">
              <h3>Message</h3>
              <p>{quotation.message}</p>
            </div>
          </section>

          <section className="panel">
            <div className="panel-heading">
              <h2>Activity timeline</h2>
              <span className="panel-meta tabular-nums">
                {sortedActivities.length} {sortedActivities.length === 1 ? "entry" : "entries"}
              </span>
            </div>
            {sortedActivities.length ? (
              <ol className="activity-list">
                {sortedActivities.map((activity) => (
                  <li key={activity.id}>
                    <span
                      aria-hidden="true"
                      className={`activity-dot activity-dot--${activity.activityType}`}
                    />
                    <div>
                      <p>{formatActivityDescription(activity)}</p>
                      <small>
                        {activity.admin ? `${activity.admin.name} · ` : ""}
                        {new Date(activity.createdAt).toLocaleString()}
                      </small>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="empty-state">
                <p>No activity recorded yet.</p>
              </div>
            )}
          </section>
        </div>

        <aside className="detail-aside">
          <section className="panel">
            <div className="panel-heading">
              <h2>{quotation.customerName}</h2>
            </div>
            <div className="contact-stack">
              {quotation.companyName && (
                <p>
                  <strong>Organization</strong>
                  <span>{quotation.companyName}</span>
                </p>
              )}
              {quotation.email && (
                <a href={`mailto:${quotation.email}`}>
                  <Mail aria-hidden="true" size={17} />
                  <span>{quotation.email}</span>
                </a>
              )}
              {quotation.phone && (
                <a href={`tel:${quotation.phone}`}>
                  <Phone aria-hidden="true" size={17} />
                  <span>{quotation.phone}</span>
                </a>
              )}
              <p>
                <MapPin aria-hidden="true" size={17} />
                <span>{quotation.serviceLocation}</span>
              </p>
            </div>
          </section>

          <section className="panel">
            <div className="panel-heading">
              <h2>Attachments</h2>
            </div>
            {quotation.attachments?.length ? (
              <div className="attachment-list">
                {quotation.attachments.map((attachment) => (
                  <button
                    aria-label={`Download ${attachment.originalName}`}
                    key={attachment.id}
                    onClick={() => downloadAttachment(attachment)}
                    type="button"
                  >
                    <span>{attachment.originalName}</span>
                    <Download aria-hidden="true" size={16} />
                  </button>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No attachments.</p>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-heading">
              <h2>Add internal note</h2>
            </div>
            <form className="note-form" onSubmit={submitNote}>
              <label>
                <span className="sr-only">Internal note</span>
                <textarea
                  maxLength={5000}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Record follow-up details…"
                  required
                  rows={5}
                  value={note}
                />
              </label>
              <button className="primary-button" disabled={saving || !note.trim()} type="submit">
                <StickyNote aria-hidden="true" size={16} /> Add note
              </button>
            </form>
          </section>
        </aside>
      </div>

      <ConfirmDialog
        confirmLabel="Delete quotation"
        description={
          <p>
            Are you sure you want to permanently delete quotation{" "}
            <strong>{quotation.referenceNumber}</strong> from{" "}
            <strong>{quotation.customerName}</strong>? All notes, activity
            history, and attached files will be removed and cannot be undone.
          </p>
        }
        loading={deleting}
        onCancel={() => {
          if (!deleting) setShowDeleteConfirm(false);
        }}
        onConfirm={confirmDelete}
        open={showDeleteConfirm}
        title="Delete quotation?"
        tone="danger"
      />
    </>
  );
}
