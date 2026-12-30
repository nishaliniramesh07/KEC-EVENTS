const URL = "http://localhost:5000";

// One small function for all requests to json-server
export async function api(path, method = "GET", body) {
  const res = await fetch(URL + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}