import { Anchor, Badge, Button, DialogTrigger, Heading, Modal, Table, toast } from "@ginga-ui/core";
import { IconDownload, IconPencil, IconPlus } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { DeleteButton } from "#/components/DeleteButton/index.tsx";
import { Page } from "#/components/Page/index.tsx";
import { ResponsiveTable } from "#/components/ResponsiveTable/index.tsx";
import { SlideDialog } from "#/components/SlideDialog/index.tsx";
import { formatDate } from "#/lib/format.ts";
import { deleteSlide, listSlides, saveSlide } from "#/server/slides.ts";

import styles from "./slides.module.css";

import type { Slide, SlideInput } from "#/lib/types.ts";

const EMPTY_SLIDE: SlideInput = {
  coverImage: "",
  date: "",
  eventName: "",
  eventUrl: null,
  tags: [],
  title: "",
  url: "",
};

const SlidesPage = () => {
  const { slides, unregistered } = Route.useLoaderData();
  const router = useRouter();
  const tagSuggestions = [...new Set(slides.flatMap((slide) => slide.tags))].toSorted();

  const save = async (id: number | null, input: SlideInput) => {
    await saveSlide({ data: { id, input } });
    toast.success("保存しました");
    await router.invalidate();
  };

  return (
    <Page
      title="スライド"
      actions={
        <DialogTrigger>
          <Button startIcon={<IconPlus size={16} />}>スライドを追加する</Button>
          <Modal>
            <SlideDialog
              title="スライドを追加"
              initialValue={EMPTY_SLIDE}
              tagSuggestions={tagSuggestions}
              onSubmit={(input) => save(null, input)}
            />
          </Modal>
        </DialogTrigger>
      }
    >
      <ResponsiveTable>
        <Table<Slide>
          aria-label="スライド"
          data={slides}
          columns={[
            {
              accessor: (slide) => (
                <img src={slide.coverImage} alt="" loading="lazy" className={styles.cover} />
              ),
              header: "カバー",
              key: "cover",
            },
            {
              accessor: (slide) => <span className={styles.nowrap}>{formatDate(slide.date)}</span>,
              header: "登壇日",
              key: "date",
            },
            {
              accessor: (slide) => (
                <Anchor href={slide.url} target="_blank" rel="noreferrer">
                  {slide.title}
                </Anchor>
              ),
              header: "タイトル",
              isRowHeader: true,
              key: "title",
            },
            {
              accessor: (slide) =>
                slide.eventUrl ? (
                  <Anchor href={slide.eventUrl} target="_blank" rel="noreferrer">
                    {slide.eventName}
                  </Anchor>
                ) : (
                  slide.eventName
                ),
              header: "イベント",
              key: "event",
            },
            {
              accessor: (slide) => (
                <span className={styles.tags}>
                  {slide.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </span>
              ),
              header: "タグ",
              key: "tags",
            },
            {
              accessor: (slide) => (
                <div className={styles.actions}>
                  <DialogTrigger>
                    <Button variant="outline" size="sm" startIcon={<IconPencil size={16} />}>
                      編集する
                    </Button>
                    <Modal>
                      <SlideDialog
                        title="スライドを編集"
                        initialValue={slide}
                        tagSuggestions={tagSuggestions}
                        onSubmit={(input) => save(slide.id, input)}
                      />
                    </Modal>
                  </DialogTrigger>
                  <DeleteButton
                    title="スライドを削除しますか？"
                    target={slide.title}
                    size="sm"
                    variant="ghost"
                    onConfirm={async () => {
                      await deleteSlide({ data: { id: slide.id } });
                      toast.success("スライドを削除しました");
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
      {unregistered.length > 0 && (
        <section className={styles.unregistered}>
          <Heading level={2}>ドクセルの未登録のスライド</Heading>
          <ul className={styles.unregisteredList}>
            {unregistered.map((docswell) => (
              <li key={docswell.url} className={styles.unregisteredItem}>
                <Anchor href={docswell.url} target="_blank" rel="noreferrer">
                  {formatDate(docswell.date)} {docswell.title}
                </Anchor>
                <DialogTrigger>
                  <Button variant="outline" size="sm" startIcon={<IconDownload size={16} />}>
                    取り込む
                  </Button>
                  <Modal>
                    <SlideDialog
                      title="ドクセルから取り込む"
                      initialValue={{
                        ...EMPTY_SLIDE,
                        coverImage: docswell.thumbnail,
                        date: docswell.date,
                        title: docswell.title,
                        url: docswell.url,
                      }}
                      tagSuggestions={tagSuggestions}
                      onSubmit={(input) => save(null, input)}
                    />
                  </Modal>
                </DialogTrigger>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Page>
  );
};

export const Route = createFileRoute("/slides")({
  component: SlidesPage,
  loader: () => listSlides(),
});
