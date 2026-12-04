import { Anchor, Badge, Button, DialogTrigger, Modal, Table, toast } from "@ginga-ui/core";
import { IconPencil, IconPlus } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { ArticleDialog } from "#/components/ArticleDialog/index.tsx";
import { DeleteButton } from "#/components/DeleteButton/index.tsx";
import { Page } from "#/components/Page/index.tsx";
import { ResponsiveTable } from "#/components/ResponsiveTable/index.tsx";
import { formatDate } from "#/lib/format.ts";
import { deleteArticle, listArticles, saveArticle } from "#/server/articles.ts";

import styles from "./articles.module.css";

import type { Article, ArticleInput } from "#/lib/types.ts";

const ArticlesPage = () => {
  const articles = Route.useLoaderData();
  const router = useRouter();
  const tagSuggestions = [...new Set(articles.flatMap((article) => article.tags))].toSorted();

  const save = async (id: number | null, input: ArticleInput) => {
    await saveArticle({ data: { id, input } });
    toast.success("保存しました");
    await router.invalidate();
  };

  return (
    <Page
      title="記事"
      actions={
        <DialogTrigger>
          <Button startIcon={<IconPlus size={16} />}>記事を追加する</Button>
          <Modal>
            <ArticleDialog
              title="記事を追加"
              initialValue={{ date: "", tags: [], title: "", url: "" }}
              tagSuggestions={tagSuggestions}
              onSubmit={(input) => save(null, input)}
            />
          </Modal>
        </DialogTrigger>
      }
    >
      <ResponsiveTable>
        <Table<Article>
          aria-label="記事"
          data={articles}
          columns={[
            {
              accessor: (article) => (
                <span className={styles.nowrap}>{formatDate(article.date)}</span>
              ),
              header: "公開日",
              key: "date",
            },
            {
              accessor: (article) => (
                <Anchor href={article.url} target="_blank" rel="noreferrer">
                  {article.title}
                </Anchor>
              ),
              header: "タイトル",
              isRowHeader: true,
              key: "title",
            },
            { accessor: (article) => new URL(article.url).hostname, header: "サイト", key: "site" },
            {
              accessor: (article) => (
                <span className={styles.tags}>
                  {article.tags.map((tag) => (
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
              accessor: (article) => (
                <div className={styles.actions}>
                  <DialogTrigger>
                    <Button variant="outline" size="sm" startIcon={<IconPencil size={16} />}>
                      編集する
                    </Button>
                    <Modal>
                      <ArticleDialog
                        title="記事を編集"
                        initialValue={article}
                        tagSuggestions={tagSuggestions}
                        onSubmit={(input) => save(article.id, input)}
                      />
                    </Modal>
                  </DialogTrigger>
                  <DeleteButton
                    title="記事を削除しますか？"
                    target={article.title}
                    size="sm"
                    variant="ghost"
                    onConfirm={async () => {
                      await deleteArticle({ data: { id: article.id } });
                      toast.success("記事を削除しました");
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

export const Route = createFileRoute("/articles")({
  component: ArticlesPage,
  loader: () => listArticles(),
});
