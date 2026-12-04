import { useState } from "react";

import { Anchor, Badge, Button, Table, toast } from "@ginga-ui/core";
import { IconRefresh, IconRocket } from "@tabler/icons-react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

import { Page } from "#/components/Page/index.tsx";
import { ResponsiveTable } from "#/components/ResponsiveTable/index.tsx";
import { formatDateTime } from "#/lib/format.ts";
import { listDeployRuns, triggerDeploy } from "#/server/deploy.ts";

import styles from "./deploy.module.css";

import type { DeployRun } from "#/lib/types.ts";

const RUN_STATE = {
  cancelled: { label: "キャンセル", variant: "secondary" },
  failure: { label: "失敗", variant: "danger" },
  in_progress: { label: "実行中", variant: "warning" },
  queued: { label: "待機中", variant: "warning" },
  success: { label: "成功", variant: "success" },
} as const;

const runState = (run: DeployRun) =>
  RUN_STATE[(run.conclusion ?? run.status) as keyof typeof RUN_STATE] ?? {
    label: run.conclusion ?? run.status,
    variant: "secondary" as const,
  };

const DeployPage = () => {
  const runs = Route.useLoaderData();
  const router = useRouter();
  const [isTriggering, setIsTriggering] = useState(false);

  return (
    <Page
      title="デプロイ"
      actions={
        <div className={styles.actions}>
          <Button
            variant="outline"
            startIcon={<IconRefresh size={16} />}
            onPress={() => router.invalidate()}
          >
            更新する
          </Button>
          <Button
            disabled={isTriggering}
            startIcon={<IconRocket size={16} />}
            onPress={async () => {
              setIsTriggering(true);
              try {
                await triggerDeploy();
                toast.success("newt239.dev のビルドを開始しました");
              } catch (error) {
                toast.danger("ビルドを開始できませんでした", {
                  description: error instanceof Error ? error.message : String(error),
                });
              } finally {
                setIsTriggering(false);
              }
            }}
          >
            newt239.dev をビルドする
          </Button>
        </div>
      }
    >
      <ResponsiveTable>
        <Table<DeployRun>
          aria-label="最近のビルド"
          data={runs}
          columns={[
            {
              accessor: (run) => (
                <Anchor href={run.url} target="_blank" rel="noreferrer">
                  {formatDateTime(run.createdAt)}
                </Anchor>
              ),
              header: "開始日時",
              isRowHeader: true,
              key: "createdAt",
            },
            { accessor: "event", header: "トリガー", key: "event" },
            {
              accessor: (run) => {
                const { label, variant } = runState(run);
                return <Badge variant={variant}>{label}</Badge>;
              },
              header: "状態",
              key: "state",
            },
          ]}
        />
      </ResponsiveTable>
    </Page>
  );
};

export const Route = createFileRoute("/deploy")({
  component: DeployPage,
  loader: () => listDeployRuns(),
});
