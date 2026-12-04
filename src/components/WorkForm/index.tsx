import { useState } from "react";

import { Button, FormControl, Input, NumberField, Select, SelectItem, toast } from "@ginga-ui/core";
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconChevronDown,
  IconDeviceFloppy,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { Form } from "react-aria-components";

import { DangerButton } from "#/components/DangerButton/index.tsx";
import { MarkdownEditor } from "#/components/MarkdownEditor/index.tsx";

import styles from "./WorkForm.module.css";

import type { StoredImage, WorkImage, WorkInput } from "#/lib/types.ts";

export type WorkFormValue = WorkInput & { slug: string };

type WorkFormProps = {
  initialValue: WorkFormValue;
  isNew: boolean;
  images: StoredImage[];
  apiOrigin: string;
  onSubmit: (value: WorkFormValue) => Promise<void>;
};

const emptyToNull = (value: string) => (value.trim() === "" ? null : value.trim());

const moveItem = <T,>(items: T[], from: number, to: number) => {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

export const WorkForm = ({ initialValue, isNew, images, apiOrigin, onSubmit }: WorkFormProps) => {
  const [value, setValue] = useState(initialValue);
  const [techText, setTechText] = useState(initialValue.tech.join(", "));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const update = <K extends keyof WorkFormValue>(key: K, next: WorkFormValue[K]) =>
    setValue((current) => ({ ...current, [key]: next }));

  const updateImage = (index: number, next: Partial<WorkImage>) =>
    update(
      "images",
      value.images.map((image, i) => (i === index ? { ...image, ...next } : image)),
    );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit({
        ...value,
        description: emptyToNull(value.description ?? ""),
        github: emptyToNull(value.github ?? ""),
        tech: techText
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean),
        url: emptyToNull(value.url ?? ""),
      });
    } catch (error) {
      toast.danger("保存できませんでした", {
        description: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form className={styles.form} onSubmit={handleSubmit}>
      {isNew && (
        <FormControl label="slug">
          <Input
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            value={value.slug}
            onChange={(event) => update("slug", event.target.value)}
          />
        </FormControl>
      )}
      <FormControl label="タイトル">
        <Input
          required
          value={value.title}
          onChange={(event) => update("title", event.target.value)}
        />
      </FormControl>
      <FormControl label="説明">
        <Input
          value={value.description ?? ""}
          onChange={(event) => update("description", event.target.value)}
        />
      </FormControl>
      <div className={styles.row}>
        <FormControl label="期間">
          <Input
            required
            placeholder="2024.08 -"
            value={value.period}
            onChange={(event) => update("period", event.target.value)}
          />
        </FormControl>
        <NumberField
          label="掲載順"
          minValue={1}
          value={value.order ?? Number.NaN}
          onChange={(order) => update("order", Number.isNaN(order) ? null : order)}
        />
      </div>
      <FormControl label="技術スタック（カンマ区切り）">
        <Input value={techText} onChange={(event) => setTechText(event.target.value)} />
      </FormControl>
      <div className={styles.row}>
        <FormControl label="GitHub リポジトリ">
          <Input
            placeholder="newt239/ginga-ui"
            value={value.github ?? ""}
            onChange={(event) => update("github", event.target.value)}
          />
        </FormControl>
        <FormControl label="公開 URL">
          <Input
            type="url"
            value={value.url ?? ""}
            onChange={(event) => update("url", event.target.value)}
          />
        </FormControl>
      </div>

      <fieldset className={styles.images}>
        <legend>画像（先頭がサムネイル）</legend>
        {value.images.map((image, index) => (
          // oxlint-disable-next-line react/no-array-index-key
          <div key={index} className={styles.imageRow}>
            {image.src ? (
              <img src={`${apiOrigin}/images/${image.src}`} alt="" className={styles.thumbnail} />
            ) : (
              <div className={styles.thumbnail} />
            )}
            <div className={styles.imageFields}>
              <Select
                label="ファイル"
                icon={<IconChevronDown size={16} />}
                checkIcon={<IconCheck size={16} />}
                selectedKey={image.src || null}
                onSelectionChange={(key) => updateImage(index, { src: String(key) })}
              >
                {images.map((stored) => (
                  <SelectItem key={stored.name} id={stored.name}>
                    {stored.name}
                  </SelectItem>
                ))}
              </Select>
              <FormControl label="代替テキスト">
                <Input
                  required
                  value={image.alt}
                  onChange={(event) => updateImage(index, { alt: event.target.value })}
                />
              </FormControl>
            </div>
            <div className={styles.imageActions}>
              <Button
                aria-label="上へ移動する"
                variant="ghost"
                size="sm"
                disabled={index === 0}
                onPress={() => update("images", moveItem(value.images, index, index - 1))}
              >
                <IconArrowUp size={16} />
              </Button>
              <Button
                aria-label="下へ移動する"
                variant="ghost"
                size="sm"
                disabled={index === value.images.length - 1}
                onPress={() => update("images", moveItem(value.images, index, index + 1))}
              >
                <IconArrowDown size={16} />
              </Button>
              <DangerButton
                aria-label="削除する"
                variant="ghost"
                size="sm"
                disabled={value.images.length === 1}
                onPress={() =>
                  update(
                    "images",
                    value.images.filter((_, i) => i !== index),
                  )
                }
              >
                <IconTrash size={16} />
              </DangerButton>
            </div>
          </div>
        ))}
        <Button
          variant="outline"
          size="sm"
          startIcon={<IconPlus size={16} />}
          onPress={() => update("images", [...value.images, { alt: "", src: "" }])}
        >
          画像を追加する
        </Button>
      </fieldset>

      <MarkdownEditor
        label="本文（Markdown）"
        value={value.body}
        apiOrigin={apiOrigin}
        onChange={(body) => update("body", body)}
      />

      <div className={styles.submit}>
        <Button type="submit" disabled={isSubmitting} startIcon={<IconDeviceFloppy size={16} />}>
          {isNew ? "作成する" : "保存する"}
        </Button>
      </div>
    </Form>
  );
};
