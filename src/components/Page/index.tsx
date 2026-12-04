import { Heading } from "@ginga-ui/core";

import styles from "./Page.module.css";

type PageProps = {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

export const Page = ({ title, actions, children }: PageProps) => (
  <main className={styles.main}>
    <div className={styles.header}>
      <Heading level={1} className={styles.title}>
        {title}
      </Heading>
      {actions}
    </div>
    <div className={styles.content}>{children}</div>
  </main>
);
