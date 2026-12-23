import { Alert, Button, DropdownMenu, Stack } from "@migpovrap/fox-ui";
import { FiCopy, FiEdit2, FiMoreVertical, FiShare2, FiTrash2 } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "dropdownmenu",
  title: "DropdownMenu",
  controls: [
    {
      name: "align",
      label: "Align",
      type: "select",
      options: ["start", "center", "end"],
      defaultValue: "start",
    },
  ],
  render: (props) => (
    <Stack direction="row" gap="md" align="center" wrap>
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Button variant="solid" color="primary">
            Actions
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content
          align={props.align as "start" | "center" | "end"}
          width={220}
          closeLabel="Close menu"
          mobileTitle="Actions">
          <DropdownMenu.Item
            icon={<FiEdit2 />}
            onSelect={() => Alert.info("Edited profile", { closeLabel: "Close" })}>
            Edit Profile
          </DropdownMenu.Item>
          <DropdownMenu.Item
            icon={<FiCopy />}
            shortcut="⌘C"
            onSelect={() => Alert.info("Duplicated", { closeLabel: "Close" })}>
            Duplicate
          </DropdownMenu.Item>
          <DropdownMenu.Item
            icon={<FiShare2 />}
            onSelect={() => Alert.info("Shared", { closeLabel: "Close" })}>
            Share
          </DropdownMenu.Item>
          <DropdownMenu.Divider />
          <DropdownMenu.Item
            icon={<FiTrash2 />}
            destructive
            onSelect={() => Alert.error("Account deleted", { closeLabel: "Close" })}>
            Delete Account
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Button variant="ghost" icon aria-label="More options">
            <FiMoreVertical />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content
          align={props.align as "start" | "center" | "end"}
          width={190}
          closeLabel="Close menu"
          mobileTitle="More options">
          <DropdownMenu.Item
            onSelect={() => Alert.info("Viewing details", { closeLabel: "Close" })}>
            View Details
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onSelect={() => Alert.info("Downloading invoice", { closeLabel: "Close" })}>
            Download Invoice
          </DropdownMenu.Item>
          <DropdownMenu.Divider />
          <DropdownMenu.Item
            destructive
            onSelect={() => Alert.error("Subscription cancelled", { closeLabel: "Close" })}>
            Cancel Subscription
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </Stack>
  ),
  formatCode: (props) =>
    `import { DropdownMenu, Button } from "@migpovrap/fox-ui";\n\n<DropdownMenu>\n  <DropdownMenu.Trigger><Button>Actions</Button></DropdownMenu.Trigger>\n  <DropdownMenu.Content align="${props.align}" closeLabel="Close">\n    <DropdownMenu.Item>Edit</DropdownMenu.Item>\n  </DropdownMenu.Content>\n</DropdownMenu>`,
};
