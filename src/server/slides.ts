import { createServerFn } from "@tanstack/react-start";
import * as z from "zod";

import { callApi } from "#/server/api.ts";

import type { DocswellSlide, Slide } from "#/lib/types.ts";

const fetchSlides = () => callApi("/slides").then((response) => response.json<Slide[]>());

export const listRegisteredSlides = createServerFn().handler(() => fetchSlides());

export const listSlides = createServerFn().handler(async () => {
  const [slides, docswell] = await Promise.all([
    fetchSlides(),
    // ドクセルの取得に失敗しても一覧は表示する
    callApi("/docswell/slides")
      .then((response) => response.json<DocswellSlide[]>())
      .catch(() => []),
  ]);
  const registered = new Set(slides.map((slide) => slide.url));
  return { slides, unregistered: docswell.filter((slide) => !registered.has(slide.url)) };
});

export const saveSlide = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.number().int().nullable(),
      input: z.object({
        coverImage: z.string(),
        date: z.string(),
        eventName: z.string(),
        eventUrl: z.string().nullable(),
        tags: z.array(z.string()),
        title: z.string(),
        url: z.string(),
      }),
    }),
  )
  .handler(async ({ data }) => {
    const response = await callApi(
      data.id === null ? "/admin/slides" : `/admin/slides/${data.id}`,
      {
        json: data.input,
        method: data.id === null ? "POST" : "PUT",
      },
    );
    return response.json<Slide>();
  });

export const deleteSlide = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number().int() }))
  .handler(async ({ data }) => {
    await callApi(`/admin/slides/${data.id}`, { method: "DELETE" });
  });
