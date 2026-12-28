const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

let refreshPromise = null;

export function resolveApiUrl(path) {
  if (/^https?:\/\//i.test(path)) return path;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

async function parseJson(response) {
  return response.json().catch(() => ({
    success: false,
    error: { code: "INVALID_RESPONSE", message: "The server returned an invalid response." },
  }));
}

function makeError(message, { code, details, status } = {}) {
  const error = new Error(message || "Request failed.");
  error.code = code;
  error.details = details;
  error.status = status;
  return error;
}

function isAuthEndpoint(path) {
  return (
    path.startsWith("/api/v1/auth/login") ||
    path.startsWith("/api/v1/auth/refresh") ||
    path.startsWith("/api/v1/auth/logout")
  );
}

async function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = fetch(resolveApiUrl("/api/v1/auth/refresh"), {
      method: "POST",
      credentials: "include",
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function fetchWithAuth(path, options = {}, { _retried = false } = {}) {
  let response;
  try {
    response = await fetch(resolveApiUrl(path), {
      credentials: "include",
      ...options,
    });
  } catch (networkError) {
    if (networkError?.name === "AbortError") throw networkError;
    throw makeError("Unable to reach the server. Check your connection and try again.", {
      code: "NETWORK_ERROR",
      status: 0,
    });
  }

  if (response.status === 401 && !_retried && !isAuthEndpoint(path)) {
    const refreshed = await refreshSession();
    if (refreshed) {
      return fetchWithAuth(path, options, { _retried: true });
    }
  }

  return response;
}

export async function api(path, options = {}) {
  const response = await fetchWithAuth(path, {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  const body = await parseJson(response);

  if (!response.ok) {
    throw makeError(body.error?.message || "Request failed.", {
      code: body.error?.code,
      details: body.error?.details,
      status: response.status,
    });
  }
  return body;
}
