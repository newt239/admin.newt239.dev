import { Button } from "@ginga-ui/core";
import {
  IconArticle,
  IconBriefcase,
  IconLogout,
  IconPhoto,
  IconRocket,
  IconTimeline,
} from "@tabler/icons-react";
import { Link, useRouter } from "@tanstack/react-router";

import { logout } from "#/server/auth.ts";

import styles from "./Sidebar.module.css";

import type { AdminUser } from "#/lib/types.ts";

const NAV_ITEMS = [
  { icon: IconBriefcase, label: "作品", to: "/works" },
  { icon: IconTimeline, label: "タイムライン", to: "/timeline" },
  { icon: IconArticle, label: "記事", to: "/articles" },
  { icon: IconPhoto, label: "画像", to: "/images" },
  { icon: IconRocket, label: "デプロイ", to: "/deploy" },
] as const;

export const Sidebar = ({ user }: { user: AdminUser }) => {
  const router = useRouter();
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ icon: Icon, label, to }) => (
          <Link key={to} to={to} className={styles.link} activeProps={{ "aria-current": "page" }}>
            <Icon size={20} aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
      <div className={styles.user}>
        <span className={styles.login}>
          {user.avatarUrl && <img src={user.avatarUrl} alt="" className={styles.avatar} />}
          {user.login}
        </span>
        <Button
          variant="ghost"
          size="sm"
          startIcon={<IconLogout size={16} />}
          onPress={async () => {
            await logout();
            await router.invalidate();
          }}
        >
          ログアウトする
        </Button>
      </div>
    </aside>
  );
};
