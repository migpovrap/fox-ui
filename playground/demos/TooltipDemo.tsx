import { DemoPage } from "../components/DemoPage";
import { Tooltip, Button, Stack } from "@migpovrap/fox-ui";

export const TooltipDemo = () => {
  const positions = ["top", "bottom", "left", "right"] as const;

  return (
    <DemoPage title="Tooltip" description="Documentation and examples for the Tooltip component.">
      <DemoPage.Card title="Tooltip Positions">
        <Stack direction="row" gap="md" wrap justify="center" style={{ padding: "2rem" }}>
          {positions.map((position) => (
            <Tooltip
              key={position}
              content={`${position.charAt(0).toUpperCase() + position.slice(1)} tooltip`}
              position={position}>
              <Button variant="outline">
                {position.charAt(0).toUpperCase() + position.slice(1)}
              </Button>
            </Tooltip>
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
