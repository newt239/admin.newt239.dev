import { useState } from "react";

import { Button, Dialog, DialogTitle, FormControl, Input, Switch, toast } from "@ginga-ui/core";
import { IconDeviceFloppy, IconX } from "@tabler/icons-react";
import { Form } from "react-aria-components";

import styles from "./TimelineDialog.module.css";

import type { TimelineInput } from "#/lib/types.ts";

type TimelineDialogProps = {
  title: string;
  initialValue: TimelineInput;
  onSubmit: (value: TimelineInput) => Promise<void>;
};

const YEAR_MONTH = String.raw`\d{4}-(0[1-9]|1[0-2])`;

export const TimelineDialog = ({ title, initialValue, onSubmit }: TimelineDialogProps) => {
  const [value, setValue] = useState(initialValue);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isPresent = value.end === "present";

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
                end: value.end?.trim() ? value.end : null,
                src: value.src?.trim() ? value.src.trim() : null,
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
          <div className={styles.row}>
            <FormControl label="開始年月">
              <Input
                required
                type="month"
                pattern={YEAR_MONTH}
                value={value.start}
                onChange={(event) => setValue({ ...value, start: event.target.value })}
              />
            </FormControl>
            <FormControl label="終了年月">
              <Input
                type="month"
                pattern={YEAR_MONTH}
                disabled={isPresent}
                value={isPresent ? "" : (value.end ?? "")}
                onChange={(event) => setValue({ ...value, end: event.target.value })}
              />
            </FormControl>
          </div>
          <Switch
            selected={isPresent}
            onChange={(selected) => setValue({ ...value, end: selected ? "present" : null })}
          >
            継続中
          </Switch>
          <FormControl label="リンク">
            <Input
              type="url"
              value={value.src ?? ""}
              onChange={(event) => setValue({ ...value, src: event.target.value })}
            />
          </FormControl>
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
