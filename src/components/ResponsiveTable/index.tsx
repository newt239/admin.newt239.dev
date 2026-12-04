import styles from "./ResponsiveTable.module.css";

export const ResponsiveTable = ({ children }: { children: React.ReactNode }) => (
  <div className={styles.wrapper}>{children}</div>
);
