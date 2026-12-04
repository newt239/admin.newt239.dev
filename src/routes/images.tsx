import { useState } from "react";

import { Button, toast } from "@ginga-ui/core";
import { IconUpload } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { FileTrigger } from "react-aria-components";

import { DeleteButton } from "#/components/DeleteButton/index.tsx";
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
          <Button disabled={isUploading} startIcon={<IconUpload size={16} />}>
            アップロードする
          </Button>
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
            <DeleteButton
              title="画像を削除しますか？"
              target={image.name}
              size="sm"
              variant="ghost"
              onConfirm={async () => {
                await deleteImage({ data: { name: image.name } });
                toast.success("画像を削除しました");
                await router.invalidate();
              }}
            />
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
