import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, ReceiptText, Send, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { api } from "../api";

const statusLabels = {
  pending: "Pending",
  under_review: "Under review",
  contacted: "Contacted",
  quotation_sent: "Quotation sent",
  approved: "Approved",
  rejected: "Rejected",
  completed: "Completed",
};

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/v1/admin/dashboard/overview")
      .then((body) => setData(body.data))
      .catch((requestError) => setError(requestError.message));
  }, []);

  if (error) return <div className="page-alert" role="alert">{error}</div>;
  if (!data) return <div className="page-loading" role="status">Loading dashboard…</div>;

  const cards = [
    { label: "Total requests", value: data.counts.total, icon: ReceiptText, tone: "green" },
    { label: "Pending", value: data.counts.pending, icon: Clock3, tone: "amber" },
    { label: "Quotation sent", value: data.counts.quotation_sent, icon: Send, tone: "blue" },
    { label: "Approved", value: data.counts.approved, icon: CheckCircle2, tone: "green" },
    { label: "Rejected", value: data.counts.rejected, icon: XCircle, tone: "red" },
  ];

  const maxCategory = Math.max(...data.categoryStatistics.map((item) => Number(item.count)), 1);
  const maxMonth = Math.max(...data.monthlyTrend.map((item) => Number(item.count)), 1);

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Quotation dashboard</h1>
        </div>
        <Link className="secondary-button" to="/quotations">View all quotations <ArrowRight size={16} /></Link>
      </div>

      <div className="metric-grid">
        {cards.map((card) => (
          <article className="metric-card" key={card.label}>
            <span className={`metric-icon metric-icon--${card.tone}`}><card.icon size={19} /></span>
            <div>
              <strong>{card.value}</strong>
              <span>{card.label}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Latest activity</p>
              <h2>Recent quotations</h2>
            </div>
            <Link className="text-button" to="/quotations">View all <ArrowRight size={15} /></Link>
          </div>
          {data.recent.length === 0 ? (
            <div className="empty-state">No quotation requests have been submitted.</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Reference</th><th>Customer</th><th>Service</th><th>Status</th><th /></tr></thead>
                <tbody>
                  {data.recent.map((quotation) => (
                    <tr key={quotation.id}>
                      <td><strong>{quotation.referenceNumber}</strong></td>
                      <td>{quotation.customerName}</td>
                      <td>{quotation.serviceCategory}</td>
                      <td><span className={`status-badge status-badge--${quotation.status}`}>{statusLabels[quotation.status]}</span></td>
                      <td><Link className="row-action" to={`/quotations/${quotation.id}`}>View</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="panel chart-panel">
          <div className="panel-heading"><div><p className="eyebrow">Distribution</p><h2>Requests by service</h2></div></div>
          {data.categoryStatistics.length === 0 ? (
            <div className="empty-state">No category data yet.</div>
          ) : (
            <div className="category-bars">
              {data.categoryStatistics.slice(0, 6).map((item) => (
                <div className="category-row" key={item.serviceCategory}>
                  <div><span>{item.serviceCategory}</span><strong>{item.count}</strong></div>
                  <span className="bar-track"><i style={{ width: `${(Number(item.count) / maxCategory) * 100}%` }} /></span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel trend-panel">
          <div className="panel-heading"><div><p className="eyebrow">Last 12 months</p><h2>Request trend</h2></div></div>
          {data.monthlyTrend.length === 0 ? (
            <div className="empty-state">No monthly data yet.</div>
          ) : (
            <div className="trend-bars">
              {data.monthlyTrend.map((item) => (
                <div className="trend-column" key={item.month}>
                  <span className="trend-value">{item.count}</span>
                  <i style={{ height: `${Math.max(12, (Number(item.count) / maxMonth) * 100)}%` }} />
                  <span>{item.month.slice(5)}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
