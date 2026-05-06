import { STORE_URL } from "../constants";

export async function vtexApiRequest<Response>(
  path: string,
  requestInfo?: RequestInit
): Promise<Response> {
  const request = await fetch(`${STORE_URL}${path}`, {
    ...requestInfo,
    headers: {
      ...requestInfo?.headers,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  return request.json();
}
