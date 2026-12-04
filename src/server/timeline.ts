import { createServerFn } from "@tanstack/react-start";
import * as z from "zod";

import { callApi } from "#/server/api.ts";

import type { TimelineItem } from "#/lib/types.ts";

const timelineInput = z.object({
  end: z.string().nullable(),
  src: z.string().nullable(),
  start: z.string(),
  title: z.string(),
});

export const listTimeline = createServerFn().handler(async () => {
  const response = await callApi("/timeline");
  return response.json<TimelineItem[]>();
});

export const saveTimelineItem = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number().int().nullable(), input: timelineInput }))
  .handler(async ({ data }) => {
    const response = await callApi(
      data.id === null ? "/admin/timeline" : `/admin/timeline/${data.id}`,
      {
        json: data.input,
        method: data.id === null ? "POST" : "PUT",
      },
    );
    return response.json<TimelineItem>();
  });

export const deleteTimelineItem = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number().int() }))
  .handler(async ({ data }) => {
    await callApi(`/admin/timeline/${data.id}`, { method: "DELETE" });
  });
