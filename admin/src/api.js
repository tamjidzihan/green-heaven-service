export async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "include",
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  const body = await response.json().catch(() => ({
    success: false,
    error: { code: "INVALID_RESPONSE", message: "The server returned an invalid response." },
  }));

  if (!response.ok) {
    const error = new Error(body.error?.message || "Request failed.");
    error.code = body.error?.code;
    error.details = body.error?.details;
    error.status = response.status;
    throw error;
  }
  return body;
}
