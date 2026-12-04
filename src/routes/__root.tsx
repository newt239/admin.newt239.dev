import { ToastRegion } from "@ginga-ui/core";
import {
  HeadContent,
  Scripts,
  createRootRoute,
  redirect,
  useRouter,
  type NavigateOptions,
} from "@tanstack/react-router";
import { RouterProvider } from "react-aria-components";

import { AppLayout } from "#/components/AppLayout/index.tsx";
import { getSession } from "#/server/auth.ts";
import appCss from "#/styles.css?url";

declare module "react-aria-components" {
  // eslint-disable-next-line typescript/consistent-type-definitions
  interface RouterConfig {
    routerOptions: Pick<NavigateOptions, "replace" | "resetScroll">;
  }
}

const RootDocument = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  return (
    <html lang="ja">
      <head>
        <HeadContent />
      </head>
      <body>
        <RouterProvider navigate={(href, options) => router.navigate({ ...options, href })}>
          {children}
          <ToastRegion />
        </RouterProvider>
        <Scripts />
      </body>
    </html>
  );
};

export const Route = createRootRoute({
  beforeLoad: async ({ location }) => {
    const session = await getSession();
    if (!session.user && location.pathname !== "/login") {
      throw redirect({ to: "/login" });
    }
    return session;
  },
  component: AppLayout,
  head: () => ({
    links: [
      { href: appCss, rel: "stylesheet" },
      { href: "/favicon.png", rel: "icon", type: "image/png" },
      { href: "/apple-touch-icon.png", rel: "apple-touch-icon" },
    ],
    meta: [
      // eslint-disable-next-line unicorn/text-encoding-identifier-case
      { charSet: "utf-8" },
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      { content: "noindex, nofollow", name: "robots" },
      { title: "admin.newt239.dev" },
    ],
  }),
  shellComponent: RootDocument,
});
