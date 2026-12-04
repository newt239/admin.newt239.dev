import { Anchor, Button, DialogTrigger, Modal, Table, toast } from "@ginga-ui/core";
import { IconPencil, IconPlus } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { DeleteButton } from "#/components/DeleteButton/index.tsx";
import { Page } from "#/components/Page/index.tsx";
import { ResponsiveTable } from "#/components/ResponsiveTable/index.tsx";
import { TimelineDialog } from "#/components/TimelineDialog/index.tsx";
import { formatDate } from "#/lib/format.ts";
import { deleteTimelineItem, listTimeline, saveTimelineItem } from "#/server/timeline.ts";

import styles from "./timeline.module.css";

import type { TimelineInput, TimelineItem } from "#/lib/types.ts";

const formatTerm = ({ start, end }: TimelineItem) => {
  if (end === null) {
    return formatDate(start);
  }
  return `${formatDate(start)} 〜 ${end === "present" ? "現在" : formatDate(end)}`;
};

const TimelinePage = () => {
  const items = Route.useLoaderData();
  const router = useRouter();

  const save = async (id: number | null, input: TimelineInput) => {
    await saveTimelineItem({ data: { id, input } });
    toast.success("保存しました");
    await router.invalidate();
  };

  return (
    <Page
      title="タイムライン"
      actions={
        <DialogTrigger>
          <Button startIcon={<IconPlus size={16} />}>項目を追加する</Button>
          <Modal>
            <TimelineDialog
              title="項目を追加"
              initialValue={{ end: null, src: null, start: "", title: "" }}
              onSubmit={(input) => save(null, input)}
            />
          </Modal>
        </DialogTrigger>
      }
    >
      <ResponsiveTable>
        <Table<TimelineItem>
          aria-label="タイムライン"
          data={items}
          columns={[
            { accessor: formatTerm, header: "期間", key: "term" },
            { accessor: "title", header: "タイトル", isRowHeader: true, key: "title" },
            {
              accessor: (item) =>
                item.src && (
                  <Anchor href={item.src} target="_blank" rel="noreferrer">
                    {new URL(item.src).hostname}
                  </Anchor>
                ),
              header: "リンク",
              key: "src",
            },
            {
              accessor: (item) => (
                <div className={styles.actions}>
                  <DialogTrigger>
                    <Button variant="outline" size="sm" startIcon={<IconPencil size={16} />}>
                      編集する
                    </Button>
                    <Modal>
                      <TimelineDialog
                        title="項目を編集"
                        initialValue={item}
                        onSubmit={(input) => save(item.id, input)}
                      />
                    </Modal>
                  </DialogTrigger>
                  <DeleteButton
                    title="項目を削除しますか？"
                    target={item.title}
                    size="sm"
                    variant="ghost"
                    onConfirm={async () => {
                      await deleteTimelineItem({ data: { id: item.id } });
                      toast.success("項目を削除しました");
                      await router.invalidate();
                    }}
                  />
                </div>
              ),
              header: "操作",
              key: "actions",
            },
          ]}
        />
      </ResponsiveTable>
    </Page>
  );
};

export const Route = createFileRoute("/timeline")({
  component: TimelinePage,
  loader: () => listTimeline(),
});
