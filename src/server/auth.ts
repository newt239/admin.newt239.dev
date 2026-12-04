import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { env } from "cloudflare:workers";

import { callApi, requestApi } from "#/server/api.ts";

import type { AdminUser } from "#/lib/types.ts";

export const getSession = createServerFn().handler(async () => {
  const response = await requestApi("/auth/me");
  return {
    adminOrigin: new URL(getRequest().url).origin,
    apiOrigin: env.API_ORIGIN,
    user: response.ok ? await response.json<AdminUser>() : null,
  };
});

export const logout = createServerFn({ method: "POST" }).handler(async () => {
  await callApi("/auth/logout", { method: "POST" });
});
