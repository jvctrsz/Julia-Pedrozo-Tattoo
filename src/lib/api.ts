export class ApiError extends Error {
  constructor(public status: number) {
    super(`Falha na requisição (${status}).`);
  }
}

const request = async (path: string, init?: RequestInit) => {
  const response = await fetch(`/api${path}`, init);
  if (!response.ok) throw new ApiError(response.status);
  return response;
};

const api = {
  get: <T>(path: string): Promise<T> =>
    request(path).then((response) => response.json()),
  post: (path: string, body?: unknown) =>
    request(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body ?? {}),
    }),
  delete: (path: string) => request(path, { method: "DELETE" }),
};

export const fetcher = <T>(url: string): Promise<T> => api.get<T>(url);

export default api;
