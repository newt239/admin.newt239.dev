import { createServerFn } from "@tanstack/react-start";
import * as z from "zod";

import { callApi } from "#/server/api.ts";

import type { StoredImage } from "#/lib/types.ts";

export const listImages = createServerFn().handler(async () => {
  const response = await callApi("/admin/images");
  return response.json<StoredImage[]>();
});

export const uploadImage = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (!(data instanceof FormData)) {
      throw new TypeError("FormData を渡してください");
    }
    return data;
  })
  .handler(async ({ data }) => {
    const response = await callApi("/admin/images", { body: data, method: "POST" });
    return response.json<StoredImage>();
  });

export const deleteImage = createServerFn({ method: "POST" })
  .validator(z.object({ name: z.string() }))
  .handler(async ({ data }) => {
    await callApi(`/admin/images/${encodeURIComponent(data.name)}`, { method: "DELETE" });
  });
