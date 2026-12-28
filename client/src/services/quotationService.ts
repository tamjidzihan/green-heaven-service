export type QuotationSubmission = {
  referenceNumber: string;
  status: string;
  createdAt: string;
};

type ApiErrorResponse = {
  success?: boolean;
  error?: {
    message?: string;
  };
};

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");

export async function submitQuotation(
  formData: FormData,
): Promise<QuotationSubmission> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/v1/quotations`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error(
      "We could not connect to the quotation service. Please try again or contact us by phone.",
    );
  }

  const body = (await response.json().catch(() => null)) as
    | { success: true; data: QuotationSubmission }
    | ApiErrorResponse
    | null;

  if (!response.ok || !body || body.success !== true || !("data" in body)) {
    throw new Error(
      body && "error" in body && body.error?.message
        ? body.error.message
        : "Your request could not be submitted. Please try again or contact us by phone.",
    );
  }

  return body.data;
}
