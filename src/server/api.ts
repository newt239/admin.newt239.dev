import { redirect } from "@tanstack/react-router";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { env } from "cloudflare:workers";

type ApiInit = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  json?: unknown;
  body?: FormData;
};

export const requestApi = async (path: string, { method = "GET", json, body }: ApiInit = {}) => {
  const headers = new Headers();
  const cookie = getRequestHeader("cookie");
  if (cookie) {
    headers.set("Cookie", cookie);
  }
  if (method !== "GET") {
    headers.set("X-Admin-Request", "1");
  }
  if (json !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  const request = new Request(new URL(path, env.API_ORIGIN), {
    body: json === undefined ? body : JSON.stringify(json),
    headers,
    method,
  });
  // 同一ゾーンの Worker 同士は fetch で到達できないため、本番はサービスバインディングを使う
  const response = await (import.meta.env.DEV ? fetch(request) : env.API.fetch(request));
  const setCookies = response.headers.getSetCookie();
  if (setCookies.length > 0) {
    setResponseHeader("Set-Cookie", setCookies);
  }
  return response;
};

export const callApi = async (path: string, init?: ApiInit) => {
  const response = await requestApi(path, init);
  if (response.status === 401) {
    throw redirect({ to: "/login" });
  }
  if (!response.ok) {
    const { message } = await response
      .json<{ message?: string }>()
      .catch(() => ({ message: undefined }));
    throw new Error(message ?? `API がエラーを返しました: ${response.status}`);
  }
  return response;
};
