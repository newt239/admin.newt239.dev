import { useState } from "react";

import { AlertDialog, AlertDialogTitle, Button, DialogTrigger, Modal, toast } from "@ginga-ui/core";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { FileTrigger } from "react-aria-components";

import { Page } from "#/components/Page/index.tsx";
import { formatBytes, formatDateTime } from "#/lib/format.ts";
import { deleteImage, listImages, uploadImage } from "#/server/images.ts";

import styles from "./images.module.css";

const ImagesPage = () => {
  const images = Route.useLoaderData();
  const { apiOrigin } = Route.useRouteContext();
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);

  const upload = async (files: FileList | null) => {
    if (!files) {
      return;
    }
    setIsUploading(true);
    try {
      for (const file of files) {
        const form = new FormData();
        form.append("file", file);
        await uploadImage({ data: form });
        toast.success(`${file.name} をアップロードしました`);
      }
    } catch (error) {
      toast.danger("アップロードできませんでした", {
        description: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setIsUploading(false);
      await router.invalidate();
    }
  };

  return (
    <Page
      title="画像"
      actions={
        <FileTrigger
          allowsMultiple
          acceptedFileTypes={["image/webp", "image/png", "image/jpeg", "image/avif", "image/gif"]}
          onSelect={upload}
        >
          <Button disabled={isUploading}>アップロードする</Button>
        </FileTrigger>
      }
    >
      <ul className={styles.grid}>
        {images.map((image) => (
          <li key={image.name} className={styles.item}>
            <img
              src={`${apiOrigin}/images/${image.name}`}
              alt=""
              loading="lazy"
              className={styles.image}
            />
            <div className={styles.meta}>
              <span className={styles.name}>{image.name}</span>
              <span>
                {formatBytes(image.size)}・{formatDateTime(image.uploadedAt)}
              </span>
            </div>
            <DialogTrigger>
              <Button variant="ghost" size="sm">
                削除する
              </Button>
              <Modal>
                <AlertDialog variant="danger">
                  {({ close }) => (
                    <>
                      <AlertDialogTitle>画像を削除しますか？</AlertDialogTitle>
                      <p>{image.name} を削除します。この操作は取り消せません。</p>
                      <div className={styles.dialogActions}>
                        <Button variant="outline" onPress={close}>
                          キャンセルする
                        </Button>
                        <Button
                          onPress={async () => {
                            try {
                              await deleteImage({ data: { name: image.name } });
                              toast.success("画像を削除しました");
                              await router.invalidate();
                            } catch (error) {
                              toast.danger("削除できませんでした", {
                                description: error instanceof Error ? error.message : String(error),
                              });
                            } finally {
                              close();
                            }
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
          </li>
        ))}
      </ul>
    </Page>
  );
};

export const Route = createFileRoute("/images")({
  component: ImagesPage,
  loader: () => listImages(),
});
