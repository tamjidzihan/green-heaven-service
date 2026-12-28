export const SERVICE_CATEGORIES = [
  "Rafi Real Estate",
  "Green Heaven Security Service",
  "Green Heaven Pest Control Service",
  "Green Heaven Cleaning Service",
  "Green Heaven Events Management Service",
  "R.S Trading Corporation",
  "Green Heaven Dairy Farm-1",
  "Green Heaven Land Keeping",
  "Green Heaven Outsourcing",
  "Green Heaven Export & Import",
  "Garments & Textile Chemicals Exporter",
  "First Class Contractor",
  "General enquiry",
];

export const QUOTATION_STATUSES = [
  "pending",
  "under_review",
  "contacted",
  "quotation_sent",
  "approved",
  "rejected",
  "completed",
];

export const STATUS_LABELS = {
  pending: "Pending",
  under_review: "Under review",
  contacted: "Contacted",
  quotation_sent: "Quotation sent",
  approved: "Approved",
  rejected: "Rejected",
  completed: "Completed",
};

export function formatStatus(status) {
  return STATUS_LABELS[status] || status;
}

export function formatActivityDescription(activity) {
  if (
    activity.activityType === "status_changed" &&
    activity.previousValue &&
    activity.newValue
  ) {
    return `Status changed from ${formatStatus(activity.previousValue)} to ${formatStatus(activity.newValue)}.`;
  }
  return activity.description;
}

export function formatMonthLabel(ym) {
  const parts = String(ym || "").split("-");
  if (parts.length !== 2) return ym;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
  if (Number.isNaN(date.getTime())) return ym;
  return date.toLocaleString(undefined, { month: "short" });
}

export function formatMonthFull(ym) {
  const parts = String(ym || "").split("-");
  if (parts.length !== 2) return ym;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
  if (Number.isNaN(date.getTime())) return ym;
  return date.toLocaleString(undefined, { month: "long", year: "numeric" });
}
