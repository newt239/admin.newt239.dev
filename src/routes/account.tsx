import { useState } from "react";

import { Anchor, Button, Card } from "@ginga-ui/core";
import { IconLogout } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { Page } from "#/components/Page/index.tsx";
import { logout } from "#/server/auth.ts";

import styles from "./account.module.css";

const AccountPage = () => {
  const { user } = Route.useRouteContext();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!user) {
    return null;
  }

  return (
    <Page title="アカウント">
      <Card className={styles.card}>
        <div className={styles.profile}>
          {user.avatarUrl && <img src={user.avatarUrl} alt="" className={styles.avatar} />}
          <dl className={styles.details}>
            <dt>GitHub アカウント</dt>
            <dd>
              <Anchor href={`https://github.com/${user.login}`} target="_blank" rel="noreferrer">
                {user.login}
              </Anchor>
            </dd>
            <dt>GitHub ID</dt>
            <dd>{user.githubId}</dd>
          </dl>
        </div>
        <div className={styles.actions}>
          <Button
            variant="outline"
            disabled={isLoggingOut}
            startIcon={<IconLogout size={16} />}
            onPress={async () => {
              setIsLoggingOut(true);
              await logout();
              await router.invalidate();
            }}
          >
            ログアウトする
          </Button>
        </div>
      </Card>
    </Page>
  );
};

export const Route = createFileRoute("/account")({
  component: AccountPage,
});
