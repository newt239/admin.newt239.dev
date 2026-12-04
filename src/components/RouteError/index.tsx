import { Alert, AlertDescription, AlertTitle } from "@ginga-ui/core";

import { Page } from "#/components/Page/index.tsx";

import type { ErrorComponentProps } from "@tanstack/react-router";

export const RouteError = ({ error }: ErrorComponentProps) => (
  <Page title="エラー">
    <Alert variant="danger">
      <AlertTitle>読み込めませんでした</AlertTitle>
      <AlertDescription>{error instanceof Error ? error.message : String(error)}</AlertDescription>
    </Alert>
  </Page>
);
