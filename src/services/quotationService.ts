export type QuotationSubmission = {
  referenceNumber: string;
  status: string;
  createdAt: string;
};

export type CaptchaChallenge = {
  captchaToken: string;
  imageDataUrl: string;
  expiresAt: string;
};

type ApiErrorResponse = {
  success?: boolean;
  error?: {
    code?: string;
    message?: string;
  };
};

export class QuotationApiError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = "QuotationApiError";
    this.code = code;
  }
}

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");

export async function fetchQuotationCaptcha(): Promise<CaptchaChallenge> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/v1/quotations/captcha`, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
  } catch {
    throw new QuotationApiError(
      "Could not load the security verification code. Please check your connection and try again.",
      "CAPTCHA_FETCH_FAILED",
    );
  }

  const body = (await response.json().catch(() => null)) as
    | { success: true; data: CaptchaChallenge }
    | ApiErrorResponse
    | null;

  if (!response.ok || !body || body.success !== true || !("data" in body)) {
    throw new QuotationApiError(
      body && "error" in body && body.error?.message
        ? body.error.message
        : "Could not load the security verification code. Please refresh and try again.",
      body && "error" in body ? body.error?.code : undefined,
    );
  }

  return body.data;
}

export async function submitQuotation(
  formData: FormData,
): Promise<QuotationSubmission> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/v1/quotations`, {
      method: "POST",
      credentials: "include",
      body: formData,
    });
  } catch {
    throw new QuotationApiError(
      "We could not connect to the quotation service. Please try again or contact us by phone.",
      "NETWORK_ERROR",
    );
  }

  const body = (await response.json().catch(() => null)) as
    | { success: true; data: QuotationSubmission }
    | ApiErrorResponse
    | null;

  if (!response.ok || !body || body.success !== true || !("data" in body)) {
    throw new QuotationApiError(
      body && "error" in body && body.error?.message
        ? body.error.message
        : "Your request could not be submitted. Please try again or contact us by phone.",
      body && "error" in body ? body.error?.code : undefined,
    );
  }

  return body.data;
}
