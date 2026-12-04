import { createServerFn } from "@tanstack/react-start";

import { callApi } from "#/server/api.ts";

import type { DeployRun } from "#/lib/types.ts";

export const listDeployRuns = createServerFn().handler(async () => {
  const response = await callApi("/admin/deploy");
  return response.json<DeployRun[]>();
});

export const triggerDeploy = createServerFn({ method: "POST" }).handler(async () => {
  await callApi("/admin/deploy", { method: "POST" });
});
