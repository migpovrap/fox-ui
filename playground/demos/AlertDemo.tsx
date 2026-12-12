import { DemoPage } from "../components/DemoPage";
import { Alert, Button, Stack } from "@migpovrap/fox-ui";

export default function AlertDemo() {
  const alerts = [
    {
      variant: "success",
      label: "Success",
      action: () => Alert.success("Action completed successfully!", { closeLabel: "Close" }),
    },
    {
      variant: "danger",
      label: "Error",
      action: () => Alert.error("Something went terribly wrong.", { closeLabel: "Close" }),
    },
    {
      variant: "secondary",
      label: "Info",
      action: () => Alert.info("Here is some information.", { closeLabel: "Close" }),
    },
    {
      variant: "warning",
      label: "Warning",
      action: () => Alert.warning("Be careful, this action is dangerous.", { closeLabel: "Close" }),
    },
  ] as const;

  return (
    <DemoPage
      title="Alert"
      description="A utility wrapper for Sonner toasts, used to display global notifications.">
      <DemoPage.Card
        title="Basic Toasts"
        description="Click the buttons below to trigger the different toast variants.">
        <Stack gap="md" direction="row" wrap>
          {alerts.map(({ variant, label, action }) => (
            <Button key={variant} variant={variant} onClick={action}>
              {label}
            </Button>
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
