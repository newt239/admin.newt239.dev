import { Outlet, useRouteContext } from "@tanstack/react-router";

import { Sidebar } from "#/components/Sidebar/index.tsx";

import styles from "./AppLayout.module.css";

export const AppLayout = () => {
  const { user } = useRouteContext({ from: "__root__" });
  if (!user) {
    return <Outlet />;
  }
  return (
    <div className={styles.layout}>
      <Sidebar user={user} />
      <Outlet />
    </div>
  );
};
