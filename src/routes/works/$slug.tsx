import { AlertDialog, AlertDialogTitle, Button, DialogTrigger, Modal, toast } from "@ginga-ui/core";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";

import { Page } from "#/components/Page/index.tsx";
import { WorkForm } from "#/components/WorkForm/index.tsx";
import { listImages } from "#/server/images.ts";
import { deleteWork, getWork, updateWork } from "#/server/works.ts";

import styles from "./$slug.module.css";

const EditWorkPage = () => {
  const { work, images } = Route.useLoaderData();
  const { apiOrigin } = Route.useRouteContext();
  const router = useRouter();
  const navigate = useNavigate();
  const { slug, createdAt: _createdAt, updatedAt: _updatedAt, ...input } = work;

  return (
    <Page
      title={work.title}
      actions={
        <DialogTrigger>
          <Button variant="outline">削除する</Button>
          <Modal>
            <AlertDialog variant="danger">
              {({ close }) => (
                <>
                  <AlertDialogTitle>作品を削除しますか？</AlertDialogTitle>
                  <p>「{work.title}」を削除します。この操作は取り消せません。</p>
                  <div className={styles.dialogActions}>
                    <Button variant="outline" onPress={close}>
                      キャンセルする
                    </Button>
                    <Button
                      onPress={async () => {
                        await deleteWork({ data: { slug } });
                        toast.success("作品を削除しました");
                        close();
                        await navigate({ to: "/works" });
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
      }
    >
      <WorkForm
        key={work.updatedAt}
        isNew={false}
        images={images}
        apiOrigin={apiOrigin}
        initialValue={{ ...input, slug }}
        onSubmit={async ({ slug: _slug, ...next }) => {
          await updateWork({ data: { input: next, slug } });
          toast.success("保存しました");
          await router.invalidate();
        }}
      />
    </Page>
  );
};

export const Route = createFileRoute("/works/$slug")({
  component: EditWorkPage,
  loader: async ({ params }) => {
    const [work, images] = await Promise.all([
      getWork({ data: { slug: params.slug } }),
      listImages(),
    ]);
    return { images, work };
  },
});
