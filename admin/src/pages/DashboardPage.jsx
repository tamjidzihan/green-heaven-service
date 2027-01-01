import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3, ReceiptText, Send, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api";
import {
  formatMonthFull,
  formatMonthLabel,
  formatStatus,
} from "../constants/quotations";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    api("/api/v1/admin/dashboard/overview", { signal: controller.signal })
      .then((body) => setData(body.data))
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      });
    return () => controller.abort();
  }, []);

  if (error) return <div className="page-alert" role="alert">{error}</div>;
  if (!data) {
    return (
      <div aria-busy="true" className="page-loading" role="status">
        Loading dashboard…
      </div>
    );
  }

  const cards = [
    { label: "Total requests", value: data.counts.total, icon: ReceiptText, tone: "green" },
    { label: "Pending", value: data.counts.pending, icon: Clock3, tone: "amber" },
    { label: "Quotation sent", value: data.counts.quotation_sent, icon: Send, tone: "blue" },
    { label: "Approved", value: data.counts.approved, icon: CheckCircle2, tone: "green" },
    { label: "Rejected", value: data.counts.rejected, icon: XCircle, tone: "red" },
  ];

  const totalCount = Number(data.counts.total) || 0;
  const maxCategory = Math.max(...data.categoryStatistics.map((item) => Number(item.count)), 1);
  const maxMonth = Math.max(...data.monthlyTrend.map((item) => Number(item.count)), 1);

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Quotation dashboard</h1>
          <p className="page-subtitle">Summary of incoming requests and recent activity.</p>
        </div>
        <Link className="secondary-button" to="/quotations">
          View all quotations <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>

      <section aria-label="Quotation metrics" className="metric-grid">
        {cards.map((card) => (
          <article className="metric-card" key={card.label}>
            <span aria-hidden="true" className={`metric-icon metric-icon--${card.tone}`}>
              <card.icon size={19} />
            </span>
            <div>
              <strong>{card.value}</strong>
              <span>{card.label}</span>
            </div>
          </article>
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel recent-panel">
          <div className="panel-heading">
            <h2>Recent quotations</h2>
            <Link className="text-button" to="/quotations">
              View all <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
          {data.recent.length === 0 ? (
            <div className="empty-state">
              <p>No quotation requests have been submitted yet.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <caption className="sr-only">Recent quotation requests</caption>
                <thead>
                  <tr>
                    <th scope="col">Reference</th>
                    <th scope="col">Customer</th>
                    <th scope="col">Service</th>
                    <th scope="col">Status</th>
                    <th scope="col"><span className="sr-only">Action</span></th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.map((quotation) => (
                    <tr key={quotation.id}>
                      <td className="tabular-nums">
                        <Link
                          aria-label={`View quotation ${quotation.referenceNumber}`}
                          to={`/quotations/${quotation.id}`}
                        >
                           <strong>{quotation.referenceNumber}</strong>
                        </Link>
                        </td>
                      <td>{quotation.customerName}</td>
                      <td>{quotation.serviceCategory}</td>
                      <td>
                        <span className={`status-badge status-badge--${quotation.status}`}>
                          {formatStatus(quotation.status)}
                        </span>
                      </td>
                      <td>
                        <Link
                          aria-label={`View quotation ${quotation.referenceNumber}`}
                          className="row-action"
                          to={`/quotations/${quotation.id}`}
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="panel chart-panel">
          <div className="panel-heading">
            <h2>Requests by service</h2>
            <span className="panel-meta">Top 6</span>
          </div>
          {data.categoryStatistics.length === 0 ? (
            <div className="empty-state">
              <p>No category data yet.</p>
            </div>
          ) : (
            <div className="category-bars">
              {data.categoryStatistics.slice(0, 6).map((item) => {
                const count = Number(item.count);
                const share = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;
                return (
                  <Link
                    aria-label={`${item.serviceCategory}: ${count} requests (${share}%). Filter quotations.`}
                    className="category-row"
                    key={item.serviceCategory}
                    to={`/quotations?serviceCategory=${encodeURIComponent(item.serviceCategory)}`}
                  >
                    <div className="category-row__meta">
                      <span className="category-row__name">{item.serviceCategory}</span>
                      <span className="category-row__stats">
                        <strong>{count}</strong>
                        <small>{share}%</small>
                        <ArrowUpRight aria-hidden="true" className="category-row__arrow" size={14} />
                      </span>
                    </div>
                    <span aria-hidden="true" className="bar-track">
                      <i style={{ width: `${(count / maxCategory) * 100}%` }} />
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <section className="panel trend-panel">
          <div className="panel-heading">
            <h2>Request trend</h2>
            <span className="panel-meta">Last 12 months</span>
          </div>
          {data.monthlyTrend.length === 0 ? (
            <div className="empty-state">
              <p>No monthly data yet.</p>
            </div>
          ) : (
            <>
              <div aria-hidden="true" className="trend-bars">
                {data.monthlyTrend.map((item) => {
                  const count = Number(item.count);
                  const heightPercent = count === 0 ? 0 : Math.max(8, (count / maxMonth) * 100);
                  return (
                    <div className="trend-column" key={item.month}>
                      <span className="trend-value">{count}</span>
                      <div className="trend-bar-area">
                        <div
                          className={`trend-bar${count === 0 ? " trend-bar--zero" : ""}`}
                          style={{ height: `${heightPercent}%` }}
                          title={`${formatMonthFull(item.month)}: ${count}`}
                        />
                      </div>
                      <span className="trend-label">{formatMonthLabel(item.month)}</span>
                    </div>
                  );
                })}
              </div>
              <table className="sr-only">
                <caption>Monthly quotation request counts over the last 12 months</caption>
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Requests</th>
                  </tr>
                </thead>
                <tbody>
                  {data.monthlyTrend.map((item) => (
                    <tr key={item.month}>
                      <td>{formatMonthFull(item.month)}</td>
                      <td>{item.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </section>
      </div>
    </>
  );
}
