import { createServerFn } from "@tanstack/react-start";
import * as z from "zod";

import { callApi } from "#/server/api.ts";

import type { Article } from "#/lib/types.ts";

export const listArticles = createServerFn().handler(async () => {
  const response = await callApi("/articles");
  return response.json<Article[]>();
});

export const saveArticle = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.number().int().nullable(),
      input: z.object({
        date: z.string(),
        tags: z.array(z.string()),
        title: z.string(),
        url: z.string(),
      }),
    }),
  )
  .handler(async ({ data }) => {
    const response = await callApi(
      data.id === null ? "/admin/articles" : `/admin/articles/${data.id}`,
      {
        json: data.input,
        method: data.id === null ? "POST" : "PUT",
      },
    );
    return response.json<Article>();
  });

export const deleteArticle = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number().int() }))
  .handler(async ({ data }) => {
    await callApi(`/admin/articles/${data.id}`, { method: "DELETE" });
  });
