import { useState } from "react";

import { Button, Dialog, DialogTitle, FormControl, Input, toast } from "@ginga-ui/core";
import { IconDeviceFloppy, IconX } from "@tabler/icons-react";
import { Form } from "react-aria-components";

import { TagsField } from "#/components/TagsField/index.tsx";

import styles from "./SlideDialog.module.css";

import type { SlideInput } from "#/lib/types.ts";

type SlideDialogProps = {
  title: string;
  initialValue: SlideInput;
  tagSuggestions: string[];
  onSubmit: (value: SlideInput) => Promise<void>;
};

export const SlideDialog = ({
  title,
  initialValue,
  tagSuggestions,
  onSubmit,
}: SlideDialogProps) => {
  const [value, setValue] = useState(initialValue);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <Dialog>
      {({ close }) => (
        <Form
          className={styles.form}
          onSubmit={async (event) => {
            event.preventDefault();
            setIsSubmitting(true);
            try {
              await onSubmit({
                ...value,
                coverImage: value.coverImage.trim(),
                eventName: value.eventName.trim(),
                eventUrl: value.eventUrl?.trim() || null,
                title: value.title.trim(),
                url: value.url.trim(),
              });
              close();
            } catch (error) {
              toast.danger("保存できませんでした", {
                description: error instanceof Error ? error.message : String(error),
              });
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          <DialogTitle>{title}</DialogTitle>
          <FormControl label="タイトル">
            <Input
              required
              value={value.title}
              onChange={(event) => setValue({ ...value, title: event.target.value })}
            />
          </FormControl>
          <FormControl label="スライドの URL">
            <Input
              required
              type="url"
              value={value.url}
              onChange={(event) => setValue({ ...value, url: event.target.value })}
            />
          </FormControl>
          <FormControl label="イベント名">
            <Input
              required
              value={value.eventName}
              onChange={(event) => setValue({ ...value, eventName: event.target.value })}
            />
          </FormControl>
          <FormControl label="イベントの URL（任意）">
            <Input
              type="url"
              value={value.eventUrl ?? ""}
              onChange={(event) => setValue({ ...value, eventUrl: event.target.value })}
            />
          </FormControl>
          <FormControl label="登壇日">
            <Input
              required
              type="date"
              value={value.date}
              onChange={(event) => setValue({ ...value, date: event.target.value })}
            />
          </FormControl>
          <FormControl label="カバー画像の URL">
            <Input
              required
              type="url"
              value={value.coverImage}
              onChange={(event) => setValue({ ...value, coverImage: event.target.value })}
            />
          </FormControl>
          {URL.canParse(value.coverImage) && (
            <img src={value.coverImage} alt="" className={styles.cover} />
          )}
          <TagsField
            value={value.tags}
            suggestions={tagSuggestions}
            onChange={(tags) => setValue({ ...value, tags })}
          />
          <div className={styles.actions}>
            <Button variant="outline" startIcon={<IconX size={16} />} onPress={close}>
              キャンセルする
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              startIcon={<IconDeviceFloppy size={16} />}
            >
              保存する
            </Button>
          </div>
        </Form>
      )}
    </Dialog>
  );
};
