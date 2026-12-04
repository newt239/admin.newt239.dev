import { Anchor, Table } from "@ginga-ui/core";
import { createFileRoute } from "@tanstack/react-router";

import { Page } from "#/components/Page/index.tsx";
import { formatDateTime } from "#/lib/format.ts";
import { listWorks } from "#/server/works.ts";

import type { Work } from "#/lib/types.ts";

const WorksPage = () => {
  const works = Route.useLoaderData();
  return (
    <Page
      title="作品"
      actions={
        <Anchor href="/works/new" variant="button">
          作品を追加する
        </Anchor>
      }
    >
      <Table<Work>
        aria-label="作品"
        data={works}
        getRowKey={(work) => work.slug}
        columns={[
          {
            accessor: (work) => <Anchor href={`/works/${work.slug}`}>{work.title}</Anchor>,
            header: "タイトル",
            isRowHeader: true,
            key: "title",
          },
          { accessor: "slug", header: "slug", key: "slug" },
          { accessor: "period", header: "期間", key: "period" },
          { accessor: (work) => work.order ?? "", header: "掲載順", key: "order" },
          {
            accessor: (work) => formatDateTime(work.updatedAt),
            header: "更新日時",
            key: "updatedAt",
          },
        ]}
      />
    </Page>
  );
};

export const Route = createFileRoute("/works/")({
  component: WorksPage,
  loader: () => listWorks(),
});
