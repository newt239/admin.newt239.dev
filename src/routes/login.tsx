import { Anchor, Card, CardContent, CardHeader, CardTitle } from "@ginga-ui/core";
import { IconBrandGithub } from "@tabler/icons-react";
import { createFileRoute, redirect } from "@tanstack/react-router";

import styles from "./login.module.css";

const LoginPage = () => {
  const { adminOrigin, apiOrigin } = Route.useRouteContext();
  const loginUrl = new URL("/auth/github/login", apiOrigin);
  loginUrl.searchParams.set("redirect_to", `${adminOrigin}/works`);
  return (
    <main className={styles.main}>
      <Card className={styles.card}>
        <CardHeader>
          <CardTitle>admin.newt239.dev</CardTitle>
        </CardHeader>
        <CardContent>
          <Anchor
            href={loginUrl.toString()}
            variant="button"
            startIcon={<IconBrandGithub size={18} />}
          >
            GitHub でログインする
          </Anchor>
        </CardContent>
      </Card>
    </main>
  );
};

export const Route = createFileRoute("/login")({
  beforeLoad: ({ context }) => {
    if (context.user) {
      throw redirect({ to: "/works" });
    }
  },
  component: LoginPage,
});
