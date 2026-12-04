import { Outlet, useRouteContext } from "@tanstack/react-router";

import { AppHeader } from "#/components/AppHeader/index.tsx";

export const AppLayout = () => {
  const { user } = useRouteContext({ from: "__root__" });
  return (
    <>
      {user && <AppHeader user={user} />}
      <Outlet />
    </>
  );
};
