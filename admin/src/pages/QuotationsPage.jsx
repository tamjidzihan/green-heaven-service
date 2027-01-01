import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Search, Trash2 } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api";
import ConfirmDialog from "../components/ConfirmDialog";
import {
  QUOTATION_STATUSES,
  SERVICE_CATEGORIES,
  formatStatus,
} from "../constants/quotations";
import { useToast } from "../hooks/useToast";

export default function QuotationsPage() {
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const appliedSearch = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";
  const serviceCategory = searchParams.get("serviceCategory") || "";
  const sort = searchParams.get("sort") === "oldest" ? "oldest" : "newest";
  const page = Math.max(1, Number(searchParams.get("page") || "1") || 1);

  const [searchInput, setSearchInput] = useState(appliedSearch);
  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    setSearchInput(appliedSearch);
  }, [appliedSearch]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const params = new URLSearchParams({
      page: String(page),
      limit: "20",
      sort,
    });
    if (appliedSearch) params.set("search", appliedSearch);
    if (status) params.set("status", status);
    if (serviceCategory) params.set("serviceCategory", serviceCategory);

    api(`/api/v1/admin/quotations?${params}`, { signal: controller.signal })
      .then((body) => {
        setRows(body.data);
        setMeta(body.meta);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [appliedSearch, status, serviceCategory, sort, page, reloadTick]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || (key === "sort" && value === "newest") || (key === "page" && value === "1")) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    setSearchParams(next);
  };

  async function confirmDelete() {
    if (!pendingDelete || deleting) return;
    const target = pendingDelete;
    setDeleting(true);
    try {
      await api(`/api/v1/admin/quotations/${target.id}`, { method: "DELETE" });
      toast.success(`Quotation ${target.referenceNumber} was permanently deleted.`, {
        title: "Quotation deleted",
      });
      setPendingDelete(null);
      if (rows.length === 1 && page > 1) {
        updateParams({ page: String(page - 1) });
      } else {
        setReloadTick((tick) => tick + 1);
      }
    } catch (deleteError) {
      toast.error(deleteError.message || "Could not delete the quotation.", {
        title: "Delete failed",
      });
    } finally {
      setDeleting(false);
    }
  }

  const hasFilters = Boolean(appliedSearch || status || serviceCategory || sort !== "newest");

  function submitSearch(event) {
    event.preventDefault();
    updateParams({ search: searchInput.trim(), page: "1" });
  }

  function clearFilters() {
    setSearchInput("");
    setSearchParams({});
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Quotation requests</h1>
          <p className="page-subtitle">Search, filter, and review submitted customer enquiries.</p>
        </div>
      </div>

      <section className="panel quotation-table-panel">
        <form className="table-toolbar" onSubmit={submitSearch}>
          <label className="search-field">
            <Search aria-hidden="true" size={17} />
            <span className="sr-only">Search quotations</span>
            <input
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search customer, email, phone or reference…"
              value={searchInput}
            />
          </label>
          <label>
            <span className="sr-only">Filter service</span>
            <select
              onChange={(event) =>
                updateParams({ serviceCategory: event.target.value, page: "1" })
              }
              value={serviceCategory}
            >
              <option value="">All services</option>
              {SERVICE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter status</span>
            <select
              onChange={(event) => updateParams({ status: event.target.value, page: "1" })}
              value={status}
            >
              <option value="">All statuses</option>
              {QUOTATION_STATUSES.map((item) => (
                <option key={item} value={item}>
                  {formatStatus(item)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort quotations</span>
            <select
              onChange={(event) => updateParams({ sort: event.target.value, page: "1" })}
              value={sort}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </label>
          <button className="secondary-button" type="submit">
            Search
          </button>
          {hasFilters && (
            <button
              className="text-button clear-filters-btn"
              onClick={clearFilters}
              type="button"
            >
              <RotateCcw aria-hidden="true" size={14} /> Clear
            </button>
          )}
        </form>

        {error && <div className="page-alert" role="alert">{error}</div>}

        {loading ? (
          <div aria-busy="true" className="page-loading" role="status">
            Loading quotations…
          </div>
        ) : rows.length === 0 ? (
          <div className="empty-state">
            <p>
              {hasFilters
                ? "No quotation requests match your current search or filters."
                : "No quotation requests have been submitted yet."}
            </p>
            {hasFilters && (
              <button className="secondary-button" onClick={clearFilters} type="button">
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Quotation requests</caption>
              <thead>
                <tr>
                  <th scope="col">Reference</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Service</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Submitted</th>
                  <th scope="col">Status</th>
                  <th scope="col"><span className="sr-only">Action</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((quotation) => (
                  <tr key={quotation.id}>
                    <td className="tabular-nums">
                        <Link
                          aria-label={`View quotation ${quotation.referenceNumber}`}
                          to={`/quotations/${quotation.id}`}
                        >
                          <strong>{quotation.referenceNumber}</strong>
                        </Link>
                      </td>
                    <td>
                      <strong>{quotation.customerName}</strong>
                      {quotation.companyName && <small>{quotation.companyName}</small>}
                    </td>
                    <td>{quotation.serviceCategory}</td>
                    <td>
                      {quotation.email ? (
                        <a href={`mailto:${quotation.email}`}>{quotation.email}</a>
                      ) : (
                        <span>—</span>
                      )}
                      {quotation.phone && (
                        <small>
                          <a href={`tel:${quotation.phone}`}>{quotation.phone}</a>
                        </small>
                      )}
                    </td>
                    <td className="tabular-nums">
                      {new Date(quotation.createdAt).toLocaleString()}
                    </td>
                    <td>
                      <span className={`status-badge status-badge--${quotation.status}`}>
                        {formatStatus(quotation.status)}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link
                          aria-label={`View quotation ${quotation.referenceNumber}`}
                          className="row-action"
                          to={`/quotations/${quotation.id}`}
                        >
                          View
                        </Link>
                        <button
                          aria-label={`Delete quotation ${quotation.referenceNumber}`}
                          className="row-action row-action--danger"
                          onClick={() => setPendingDelete(quotation)}
                          title={`Delete ${quotation.referenceNumber}`}
                          type="button"
                        >
                          <Trash2 aria-hidden="true" size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="table-pagination">
          <span>{meta.total} total requests</span>
          <div>
            <button
              disabled={meta.page <= 1}
              onClick={() => updateParams({ page: String(meta.page - 1) })}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={16} /> Previous
            </button>
            <span>
              Page {meta.page} of {meta.totalPages || 1}
            </span>
            <button
              disabled={meta.page >= meta.totalPages}
              onClick={() => updateParams({ page: String(meta.page + 1) })}
              type="button"
            >
              Next <ArrowRight aria-hidden="true" size={16} />
            </button>
          </div>
        </div>
      </section>

      <ConfirmDialog
        confirmLabel="Delete quotation"
        description={
          pendingDelete ? (
            <p>
              Are you sure you want to permanently delete quotation{" "}
              <strong>{pendingDelete.referenceNumber}</strong> from{" "}
              <strong>{pendingDelete.customerName}</strong>? All notes, activity
              history, and attached files will be removed and cannot be undone.
            </p>
          ) : null
        }
        loading={deleting}
        onCancel={() => {
          if (!deleting) setPendingDelete(null);
        }}
        onConfirm={confirmDelete}
        open={Boolean(pendingDelete)}
        title="Delete quotation?"
        tone="danger"
      />
    </>
  );
}
