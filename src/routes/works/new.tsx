import { toast } from "@ginga-ui/core";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { Page } from "#/components/Page/index.tsx";
import { WorkForm } from "#/components/WorkForm/index.tsx";
import { listImages } from "#/server/images.ts";
import { createWork } from "#/server/works.ts";

const NewWorkPage = () => {
  const images = Route.useLoaderData();
  const { apiOrigin } = Route.useRouteContext();
  const navigate = useNavigate();
  return (
    <Page title="作品を追加">
      <WorkForm
        isNew
        images={images}
        apiOrigin={apiOrigin}
        initialValue={{
          body: "",
          description: null,
          github: null,
          images: [{ alt: "", src: "" }],
          order: null,
          period: "",
          slug: "",
          tech: [],
          title: "",
          url: null,
        }}
        onSubmit={async (value) => {
          const work = await createWork({ data: value });
          toast.success("作品を作成しました");
          await navigate({ params: { slug: work.slug }, to: "/works/$slug" });
        }}
      />
    </Page>
  );
};

export const Route = createFileRoute("/works/new")({
  component: NewWorkPage,
  loader: () => listImages(),
});
