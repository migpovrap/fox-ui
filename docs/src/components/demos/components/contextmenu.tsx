import {
  Alert,
  Badge,
  ContextMenu,
  DataTable,
  Text,
  useKeyboardShortcut,
  type ColumnDef,
} from "@migpovrap/fox-ui";
import {
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiEdit2,
  FiExternalLink,
  FiTrash2,
} from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

interface SampleRow {
  id: string;
  name: string;
  type: string;
  status: "Active" | "Completed" | "Draft";
  votes: number;
}

const SAMPLE_ROWS: SampleRow[] = [
  { id: "1", name: "Q4 Roadmap Vote", type: "Planning", status: "Active", votes: 342 },
  { id: "2", name: "API v2 Spec Review", type: "Engineering", status: "Completed", votes: 128 },
  { id: "3", name: "Annual Budget Approval", type: "Finance", status: "Draft", votes: 0 },
  { id: "4", name: "Design System Summit", type: "General", status: "Active", votes: 512 },
];

function ContextMenuDemo({ disabled = false }: { disabled?: boolean }) {
  const handleAction = (action: string) => {
    Alert.info(action, { closeLabel: "Close" });
  };

  useKeyboardShortcut("Mod+E", () => handleAction("Keyboard shortcut: ⌘E (Edit)"));
  useKeyboardShortcut("Mod+D", () => handleAction("Keyboard shortcut: ⌘D (Duplicate)"));

  const columns: ColumnDef<SampleRow>[] = [
    {
      id: "name",
      header: "Session",
      isCardHeader: true,
      cell: (row) => <strong>{row.name}</strong>,
    },
    {
      id: "type",
      header: "Category",
      cell: (row) => row.type,
    },
    {
      id: "status",
      header: "Status",
      cell: (row) => (
        <Badge
          variant={
            row.status === "Active"
              ? "primary"
              : row.status === "Completed"
                ? "secondary"
                : "neutral"
          }>
          {row.status}
        </Badge>
      ),
    },
    {
      id: "votes",
      header: "Votes",
      align: "end",
      cell: (row) => `${row.votes} votes`,
    },
  ];

  return (
    <div
      style={{ width: "100%", maxWidth: 860, display: "flex", flexDirection: "column", gap: 28 }}>
      <ContextMenu
        disabled={disabled}
        width={220}
        closeLabel="Close"
        mobileTitle="Context Actions"
        content={
          <>
            <ContextMenu.Item
              icon={<FiEdit2 />}
              shortcut="⌘E"
              onClick={() => handleAction("Edit selected item")}>
              Edit
            </ContextMenu.Item>
            <ContextMenu.Item
              icon={<FiCopy />}
              shortcut="⌘D"
              onClick={() => handleAction("Duplicate selected item")}>
              Duplicate
            </ContextMenu.Item>
            <ContextMenu.Item
              icon={<FiExternalLink />}
              onClick={() => handleAction("Open in new tab")}>
              Open in new tab
            </ContextMenu.Item>
            <ContextMenu.Divider />
            <ContextMenu.Item
              destructive
              icon={<FiTrash2 />}
              shortcut="⌫"
              onClick={() => handleAction("Delete selected item")}>
              Delete
            </ContextMenu.Item>
          </>
        }>
        <div
          style={{
            padding: "3rem 1.5rem",
            textAlign: "center",
            border: "2px dashed var(--ui-border)",
            borderRadius: "var(--ui-radius-md)",
            backgroundColor: "var(--ui-bg-hover)",
            cursor: "context-menu",
            userSelect: "none",
          }}>
          <Text style={{ margin: 0, fontWeight: 500 }}>
            Right-click here (or long-press on touch devices)
          </Text>
          <Text variant="muted" size="sm" style={{ margin: "0.5rem 0 0" }}>
            Positions the popover menu at the exact pointer coordinates.
          </Text>
        </div>
      </ContextMenu>

      <DataTable<SampleRow>
        data={SAMPLE_ROWS}
        columns={columns}
        responsive="cards"
        rowActions={(row) => (
          <>
            <ContextMenu.Item
              icon={<FiCheckCircle />}
              onClick={() => handleAction(`View details: ${row.name}`)}>
              View Details
            </ContextMenu.Item>
            <ContextMenu.Item
              icon={<FiDownload />}
              onClick={() => handleAction(`Export results: ${row.name}`)}>
              Export CSV
            </ContextMenu.Item>
            <ContextMenu.Item
              icon={<FiEdit2 />}
              onClick={() => handleAction(`Edit session: ${row.name}`)}>
              Edit Session
            </ContextMenu.Item>
            <ContextMenu.Divider />
            <ContextMenu.Item
              destructive
              icon={<FiTrash2 />}
              onClick={() => handleAction(`Delete session: ${row.name}`)}>
              Delete Session
            </ContextMenu.Item>
          </>
        )}
        labels={{
          empty: "No sessions found.",
          selectAll: "Select all",
          selectRow: (id) => `Select row ${id}`,
          filter: (col) => `Filter ${col}`,
          actions: "Actions",
          close: "Close",
        }}
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "contextmenu",
  title: "ContextMenu",
  controls: [{ name: "disabled", label: "Disabled", type: "boolean", defaultValue: false }],
  render: (props) => <ContextMenuDemo disabled={Boolean(props.disabled)} />,
  formatCode: (props) =>
    `import { ContextMenu } from "@migpovrap/fox-ui";\n\n<ContextMenu${
      props.disabled ? " disabled" : ""
    } closeLabel="Close" content={menuContent}>\n  <div>Right-click target</div>\n</ContextMenu>`,
};
