import { useState } from "react";

import { Button, toast } from "@ginga-ui/core";
import { IconPlus } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { FileTrigger } from "react-aria-components";

import { DeleteButton } from "#/components/DeleteButton/index.tsx";
import { Page } from "#/components/Page/index.tsx";
import { formatBytes, formatDateTime } from "#/lib/format.ts";
import { deleteImage, listImages, uploadImage } from "#/server/images.ts";
import { listRegisteredSlides } from "#/server/slides.ts";
import { listWorks } from "#/server/works.ts";

import styles from "./images.module.css";

const ImagesPage = () => {
  const { images, usage } = Route.useLoaderData();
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
        toast.success(`${file.name} を追加しました`);
      }
    } catch (error) {
      toast.danger("追加できませんでした", {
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
          <Button disabled={isUploading} startIcon={<IconPlus size={16} />}>
            追加する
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
              {usage[image.name] && (
                <span className={styles.usage}>使用中：{usage[image.name].join("、")}</span>
              )}
            </div>
            {!usage[image.name] && (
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
            )}
          </li>
        ))}
      </ul>
    </Page>
  );
};

export const Route = createFileRoute("/images")({
  component: ImagesPage,
  loader: async () => {
    const [images, works, slides] = await Promise.all([
      listImages(),
      listWorks(),
      listRegisteredSlides(),
    ]);
    // API の削除判定と同じく、作品の画像一覧と本文中の /images/ 参照、スライドのカバー画像を使用中とみなす
    const usage: Record<string, string[]> = {};
    for (const image of images) {
      const titles = [
        ...works
          .filter(
            (work) =>
              work.images.some(({ src }) => src === image.name) ||
              work.body.includes(`/images/${image.name}`),
          )
          .map((work) => work.title),
        ...slides
          .filter((slide) => slide.coverImage.endsWith(`/images/${image.name}`))
          .map((slide) => slide.title),
      ];
      if (titles.length > 0) {
        usage[image.name] = titles;
      }
    }
    return { images, usage };
  },
});
