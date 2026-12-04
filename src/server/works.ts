import { createServerFn } from "@tanstack/react-start";
import * as z from "zod";

import { callApi } from "#/server/api.ts";

import type { Work } from "#/lib/types.ts";

const workInput = z.object({
  body: z.string(),
  description: z.string().nullable(),
  github: z.string().nullable(),
  images: z.array(z.object({ alt: z.string(), src: z.string() })),
  order: z.number().int().nullable(),
  period: z.string(),
  tech: z.array(z.string()),
  title: z.string(),
  url: z.string().nullable(),
});

export const listWorks = createServerFn().handler(async () => {
  const response = await callApi("/works");
  return response.json<Work[]>();
});

export const getWork = createServerFn()
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    const response = await callApi(`/works/${encodeURIComponent(data.slug)}`);
    return response.json<Work>();
  });

export const createWork = createServerFn({ method: "POST" })
  .validator(workInput.extend({ slug: z.string() }))
  .handler(async ({ data }) => {
    const response = await callApi("/admin/works", { json: data, method: "POST" });
    return response.json<Work>();
  });

export const updateWork = createServerFn({ method: "POST" })
  .validator(z.object({ input: workInput, slug: z.string() }))
  .handler(async ({ data }) => {
    const response = await callApi(`/admin/works/${encodeURIComponent(data.slug)}`, {
      json: data.input,
      method: "PUT",
    });
    return response.json<Work>();
  });

export const deleteWork = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    await callApi(`/admin/works/${encodeURIComponent(data.slug)}`, { method: "DELETE" });
  });
