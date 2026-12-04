import { useState } from "react";

import { Button, Dialog, DialogTitle, FormControl, Input, toast } from "@ginga-ui/core";
import { IconDeviceFloppy, IconX } from "@tabler/icons-react";
import { Form } from "react-aria-components";

import { TagsField } from "#/components/TagsField/index.tsx";

import styles from "./ArticleDialog.module.css";

import type { ArticleInput } from "#/lib/types.ts";

type ArticleDialogProps = {
  title: string;
  initialValue: ArticleInput;
  tagSuggestions: string[];
  onSubmit: (value: ArticleInput) => Promise<void>;
};

export const ArticleDialog = ({
  title,
  initialValue,
  tagSuggestions,
  onSubmit,
}: ArticleDialogProps) => {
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
              await onSubmit({ ...value, title: value.title.trim(), url: value.url.trim() });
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
          <FormControl label="URL">
            <Input
              required
              type="url"
              value={value.url}
              onChange={(event) => setValue({ ...value, url: event.target.value })}
            />
          </FormControl>
          <FormControl label="公開日">
            <Input
              required
              type="date"
              value={value.date}
              onChange={(event) => setValue({ ...value, date: event.target.value })}
            />
          </FormControl>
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
