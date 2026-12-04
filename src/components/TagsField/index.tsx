import { useId, useState } from "react";

import { Button, FormControl, Input } from "@ginga-ui/core";
import { IconPlus, IconX } from "@tabler/icons-react";

import styles from "./TagsField.module.css";

type TagsFieldProps = {
  value: string[];
  suggestions: string[];
  onChange: (tags: string[]) => void;
};

export const TagsField = ({ value, suggestions, onChange }: TagsFieldProps) => {
  const [draft, setDraft] = useState("");
  const listId = useId();

  const add = () => {
    const tag = draft.trim();
    if (tag && !value.includes(tag)) {
      onChange([...value, tag]);
    }
    setDraft("");
  };

  return (
    <div className={styles.field}>
      <FormControl label="タグ">
        <div className={styles.inputRow}>
          <Input
            list={listId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                event.preventDefault();
                add();
              }
            }}
          />
          <Button variant="outline" startIcon={<IconPlus size={16} />} onPress={add}>
            追加する
          </Button>
        </div>
      </FormControl>
      <datalist id={listId}>
        {suggestions
          .filter((tag) => !value.includes(tag))
          .map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
      </datalist>
      {value.length > 0 && (
        <ul className={styles.tags}>
          {value.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
              <button
                type="button"
                aria-label={`${tag} を外す`}
                className={styles.remove}
                onClick={() => onChange(value.filter((current) => current !== tag))}
              >
                <IconX size={14} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
