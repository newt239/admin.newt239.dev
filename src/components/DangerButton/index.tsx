import { Button, type ButtonProps } from "@ginga-ui/core";

import styles from "./DangerButton.module.css";

export const DangerButton = ({ className, ...props }: ButtonProps) => (
  <Button
    {...props}
    className={`${styles.danger} ${typeof className === "string" ? className : ""}`}
  />
);
