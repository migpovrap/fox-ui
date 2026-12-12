import { DemoPage } from "../components/DemoPage";
import { Skeleton, Stack } from "@migpovrap/fox-ui";

export const SkeletonDemo = () => {
  return (
    <DemoPage title="Skeleton" description="Documentation and examples for the Skeleton component.">
      <DemoPage.Card
        title="Skeleton Placeholders"
        description="Pulsing placeholders for content loading states.">
        <Stack gap="md" style={{ maxWidth: 400 }}>
          <Stack direction="row" gap="md" align="center">
            <Skeleton variant="circular" width={48} height={48} />
            <Stack gap="sm" style={{ flex: 1 }}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </Stack>
          </Stack>

          <Skeleton variant="rectangular" height={140} />
          <Skeleton variant="text" width="85%" />
          <Skeleton variant="text" width="70%" />
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
