import { FormControl, Tab, TabList, TabPanel, Tabs } from "@ginga-ui/core";
import { IconEye, IconPencil } from "@tabler/icons-react";
import { TextArea } from "react-aria-components";

import { MarkdownPreview } from "#/components/MarkdownPreview/index.tsx";

import styles from "./MarkdownEditor.module.css";

type MarkdownEditorProps = {
  label: string;
  value: string;
  apiOrigin: string;
  onChange: (value: string) => void;
};

export const MarkdownEditor = ({ label, value, apiOrigin, onChange }: MarkdownEditorProps) => (
  <Tabs className={styles.editor}>
    <div className={styles.header}>
      <span className={styles.label}>{label}</span>
      <TabList aria-label={label}>
        <Tab id="edit">
          <span className={styles.tab}>
            <IconPencil size={16} aria-hidden />
            編集
          </span>
        </Tab>
        <Tab id="preview">
          <span className={styles.tab}>
            <IconEye size={16} aria-hidden />
            プレビュー
          </span>
        </Tab>
      </TabList>
    </div>
    <TabPanel id="edit">
      <FormControl label={label} className={styles.field}>
        <TextArea
          className={`ginga-input ${styles.textarea}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </FormControl>
    </TabPanel>
    <TabPanel id="preview">
      <MarkdownPreview markdown={value} apiOrigin={apiOrigin} />
    </TabPanel>
  </Tabs>
);
