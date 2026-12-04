import {
  AlertDialog,
  AlertDialogTitle,
  Anchor,
  Button,
  DialogTrigger,
  Modal,
  Table,
  toast,
} from "@ginga-ui/core";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { Page } from "#/components/Page/index.tsx";
import { TimelineDialog } from "#/components/TimelineDialog/index.tsx";
import { deleteTimelineItem, listTimeline, saveTimelineItem } from "#/server/timeline.ts";

import styles from "./timeline.module.css";

import type { TimelineInput, TimelineItem } from "#/lib/types.ts";

const formatTerm = ({ start, end }: TimelineItem) => {
  if (end === null) {
    return start;
  }
  return `${start} 〜 ${end === "present" ? "現在" : end}`;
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
          <Button>項目を追加する</Button>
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
                  <Button variant="outline" size="sm">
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
                <DialogTrigger>
                  <Button variant="ghost" size="sm">
                    削除する
                  </Button>
                  <Modal>
                    <AlertDialog variant="danger">
                      {({ close }) => (
                        <>
                          <AlertDialogTitle>項目を削除しますか？</AlertDialogTitle>
                          <p>「{item.title}」を削除します。この操作は取り消せません。</p>
                          <div className={styles.actions}>
                            <Button variant="outline" onPress={close}>
                              キャンセルする
                            </Button>
                            <Button
                              onPress={async () => {
                                await deleteTimelineItem({ data: { id: item.id } });
                                toast.success("項目を削除しました");
                                close();
                                await router.invalidate();
                              }}
                            >
                              削除する
                            </Button>
                          </div>
                        </>
                      )}
                    </AlertDialog>
                  </Modal>
                </DialogTrigger>
              </div>
            ),
            header: "操作",
            key: "actions",
          },
        ]}
      />
    </Page>
  );
};

export const Route = createFileRoute("/timeline")({
  component: TimelinePage,
  loader: () => listTimeline(),
});
