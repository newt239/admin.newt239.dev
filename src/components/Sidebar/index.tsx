import {
  IconArticle,
  IconBriefcase,
  IconPhoto,
  IconPresentation,
  IconRocket,
  IconTimeline,
  IconUserCircle,
} from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import styles from "./Sidebar.module.css";

import type { AdminUser } from "#/lib/types.ts";

const NAV_ITEMS = [
  { icon: IconBriefcase, label: "作品", to: "/works" },
  { icon: IconTimeline, label: "タイムライン", to: "/timeline" },
  { icon: IconArticle, label: "記事", to: "/articles" },
  { icon: IconPresentation, label: "スライド", to: "/slides" },
  { icon: IconPhoto, label: "画像", to: "/images" },
  { icon: IconRocket, label: "デプロイ", to: "/deploy" },
] as const;

export const Sidebar = ({ user }: { user: AdminUser }) => (
  <aside className={styles.sidebar}>
    <nav className={styles.nav}>
      {NAV_ITEMS.map(({ icon: Icon, label, to }) => (
        <Link key={to} to={to} className={styles.link} activeProps={{ "aria-current": "page" }}>
          <Icon size={20} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
    <Link
      to="/account"
      className={`${styles.link} ${styles.account}`}
      activeProps={{ "aria-current": "page" }}
    >
      {user.avatarUrl ? (
        <img src={user.avatarUrl} alt="" className={styles.avatar} />
      ) : (
        <IconUserCircle size={20} aria-hidden />
      )}
      {user.login}
    </Link>
  </aside>
);
