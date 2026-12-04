import { createRouter } from "@tanstack/react-router";

import { RouteError } from "#/components/RouteError/index.tsx";

import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    defaultErrorComponent: RouteError,
    defaultPreload: "intent",
    routeTree,
    scrollRestoration: true,
  });

declare module "@tanstack/react-router" {
  // eslint-disable-next-line typescript/consistent-type-definitions
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
