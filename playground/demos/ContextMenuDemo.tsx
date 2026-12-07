import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import {
  ContextMenu,
  DataTable,
  ColumnDef,
  Badge,
  Text,
  Alert,
  useKeyboardShortcut,
} from "@miguelraposo/fox-ui";
import {
  FiEdit2,
  FiCopy,
  FiTrash2,
  FiDownload,
  FiCheckCircle,
  FiExternalLink,
} from "react-icons/fi";

interface SampleRow {
  id: string;
  name: string;
  type: string;
  status: "Active" | "Completed" | "Draft";
  votes: number;
}

const SAMPLE_ROWS: SampleRow[] = [
  {
    id: "1",
    name: "Q4 Roadmap Vote",
    type: "Planning",
    status: "Active",
    votes: 342,
  },
  {
    id: "2",
    name: "API v2 Spec Review",
    type: "Engineering",
    status: "Completed",
    votes: 128,
  },
  { id: "3", name: "Annual Budget Approval", type: "Finance", status: "Draft", votes: 0 },
  { id: "4", name: "Design System Summit", type: "General", status: "Active", votes: 512 },
];

export const ContextMenuDemo = () => {
  const [lastAction, setLastAction] = useState<string | null>(null);

  const handleAction = (action: string) => {
    setLastAction(action);
    Alert.info(action, { closeLabel: "Close" });
  };

  useKeyboardShortcut("Mod+E", () => handleAction("Keyboard shortcut: ⌘E (Edit)"));
  useKeyboardShortcut("Mod+D", () => handleAction("Keyboard shortcut: ⌘D (Duplicate)"));

  const columns: ColumnDef<SampleRow>[] = [
    {
      id: "name",
      header: "Session",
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
                : "outline"
          }>
          {row.status}
        </Badge>
      ),
    },
    {
      id: "votes",
      header: "Votes",
      cell: (row) => `${row.votes} votes`,
      align: "end",
    },
  ];

  return (
    <>
      <PageHeader
        title="ContextMenu"
        description="Documentation and examples for the ContextMenu component."
      />

      {lastAction && (
        <div
          style={{
            padding: "0.75rem 1rem",
            backgroundColor: "var(--ui-bg-hover)",
            borderRadius: "var(--ui-radius-sm)",
            border: "1px solid var(--ui-border)",
          }}>
          <Text size="sm" style={{ margin: 0 }}>
            <strong>Last action:</strong> {lastAction}
          </Text>
        </div>
      )}

      <DemoCard
        title="Standalone Context Menu"
        description="Right-click anywhere within the designated area to trigger contextual menu anchored to cursor coordinates.">
        <ContextMenu
          width={220}
          closeLabel="Close"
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
      </DemoCard>

      <DemoCard
        title="Native DataTable Integration"
        description="Rows capture onContextMenu automatically via rowActions, and display the 3-dots actions menu without any manual portal or coordinate calculations.">
        <DataTable<SampleRow>
          data={SAMPLE_ROWS}
          columns={columns}
          labels={{
            empty: "No sessions found.",
            selectAll: "Select all",
            selectRow: (id) => `Select row ${id}`,
            filter: (col) => `Filter ${col}`,
            actions: "Actions",
            close: "Close",
          }}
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
        />
      </DemoCard>
    </>
  );
};
