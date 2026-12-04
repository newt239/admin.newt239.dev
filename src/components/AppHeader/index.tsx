import { Anchor, Button } from "@ginga-ui/core";
import { useRouter } from "@tanstack/react-router";

import { logout } from "#/server/auth.ts";

import styles from "./AppHeader.module.css";

import type { AdminUser } from "#/lib/types.ts";

const NAV_ITEMS = [
  { href: "/works", label: "作品" },
  { href: "/timeline", label: "タイムライン" },
  { href: "/images", label: "画像" },
  { href: "/deploy", label: "デプロイ" },
] as const;

export const AppHeader = ({ user }: { user: AdminUser }) => {
  const router = useRouter();
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <Anchor key={item.href} href={item.href} className={styles.link}>
            {item.label}
          </Anchor>
        ))}
      </nav>
      <div className={styles.user}>
        {user.avatarUrl && <img src={user.avatarUrl} alt="" className={styles.avatar} />}
        <span>{user.login}</span>
        <Button
          variant="ghost"
          size="sm"
          onPress={async () => {
            await logout();
            await router.invalidate();
          }}
        >
          ログアウトする
        </Button>
      </div>
    </header>
  );
};
