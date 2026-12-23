import { Alert, Button, Stack } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "alert",
  title: "Alert / Toast",
  controls: [
    {
      name: "variant",
      label: "Toast Type",
      type: "select",
      options: ["success", "info", "warning", "error"],
      defaultValue: "success",
    },
    {
      name: "message",
      label: "Message",
      type: "text",
      defaultValue: "Action completed successfully!",
    },
    {
      name: "description",
      label: "Description",
      type: "text",
      defaultValue: "Your changes have been saved.",
    },
  ],
  render: (props) => (
    <Stack direction="row" gap="md" align="center" justify="center" wrap>
      <Button
        onClick={() => {
          const msg = String(props.message || "Notification");
          const opts = {
            description: props.description ? String(props.description) : undefined,
            closeLabel: "Close",
          };
          if (props.variant === "success") Alert.success(msg, opts);
          else if (props.variant === "info") Alert.info(msg, opts);
          else if (props.variant === "warning") Alert.warning(msg, opts);
          else Alert.error(msg, opts);
        }}>
        Trigger {String(props.variant)} toast
      </Button>

      <Button
        variant="outline"
        color="neutral"
        onClick={() => {
          const id = Alert.loading("Deploying...", { closeLabel: "Close" });
          setTimeout(() => {
            Alert.dismiss(id);
            Alert.success("Deployed!", { closeLabel: "Close" });
          }, 900);
        }}>
        Loading → Success
      </Button>
    </Stack>
  ),
  formatCode: (props) =>
    `import { Alert, Toaster } from "@migpovrap/fox-ui";\n\nAlert.${props.variant}("${props.message}", {\n  ${
      props.description ? `description: "${props.description}",\n  ` : ""
    }closeLabel: "Close",\n});`,
};
