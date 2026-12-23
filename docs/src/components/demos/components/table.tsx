"use client";

import { useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  DataTable,
  Stack,
  type CascadeFilterOption,
  type ColumnDef,
  type DataTableFilterValues,
} from "@migpovrap/fox-ui";
import { enUS } from "date-fns/locale";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

interface DemoRow {
  id: string;
  name: string;
  email: string;
  product: string;
  date: string;
  campus: string;
  total: number;
  status: "active" | "pending" | "cancelled";
}

const PRODUCT_OPTIONS: CascadeFilterOption[] = [
  {
    id: "starter-plan",
    label: "Starter Plan",
    subtitle: "Monthly billing",
    levelLabel: "TIER",
    children: [
      { id: "Starter Plan (Basic)", label: "Basic" },
      { id: "Starter Plan (Plus)", label: "Plus" },
    ],
  },
  {
    id: "pro-plan",
    label: "Pro Plan",
    subtitle: "Annual billing",
    levelLabel: "TIER",
    children: [
      { id: "Pro Plan (Team)", label: "Team" },
      { id: "Pro Plan (Enterprise)", label: "Enterprise" },
    ],
  },
];

const STATUS_VARIANTS: Record<DemoRow["status"], "success" | "warning" | "danger"> = {
  active: "success",
  pending: "warning",
  cancelled: "danger",
};

const INITIAL_ROWS: DemoRow[] = [
  {
    id: "1024",
    name: "John Doe",
    email: "costa@example.com",
    product: "Pro Plan (Team)",
    date: "2026-05-18",
    campus: "North",
    total: 45,
    status: "active",
  },
  {
    id: "1025",
    name: "Jane Doe",
    email: "silva@example.com",
    product: "Starter Plan (Basic)",
    date: "2026-05-19",
    campus: "South",
    total: 20,
    status: "pending",
  },
  {
    id: "1026",
    name: "John Smith",
    email: "martins@example.com",
    product: "Pro Plan (Enterprise)",
    date: "2026-05-20",
    campus: "Remote",
    total: 120,
    status: "active",
  },
  {
    id: "1027",
    name: "Jane Smith",
    email: "raposo@example.com",
    product: "Starter Plan (Plus)",
    date: "2026-05-22",
    campus: "North",
    total: 35,
    status: "cancelled",
  },
];

function TableDemo({ responsive = "cards" }: { responsive?: "cards" | "scroll" }) {
  const [rows, setRows] = useState<DemoRow[]>(INITIAL_ROWS);
  const [filterValues, setFilterValues] = useState<DataTableFilterValues>({});
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<string>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const filteredRows = useMemo(() => {
    const regionFilter = filterValues.categories?.campus ?? [];
    const productFilter = filterValues.categories?.product ?? [];
    const statusFilter = filterValues.categories?.status ?? [];
    const dateRange = filterValues.dateRange;

    const list = rows.filter((item) => {
      if (regionFilter.length > 0 && !regionFilter.includes(item.campus)) return false;
      if (productFilter.length > 0 && !productFilter.includes(item.product)) return false;
      if (statusFilter.length > 0 && !statusFilter.includes(item.status)) return false;
      if (dateRange?.start && new Date(item.date) < dateRange.start) return false;
      if (dateRange?.end && new Date(item.date) > dateRange.end) return false;
      return true;
    });

    return [...list].sort((first, second) => {
      if (sortField === "total") {
        return sortDirection === "asc" ? first.total - second.total : second.total - first.total;
      }
      const firstVal = String(first[sortField as keyof DemoRow] ?? "");
      const secondVal = String(second[sortField as keyof DemoRow] ?? "");
      const cmp = firstVal.localeCompare(secondVal);
      return sortDirection === "asc" ? cmp : -cmp;
    });
  }, [rows, filterValues, sortField, sortDirection]);

  const columns: ColumnDef<DemoRow>[] = [
    {
      id: "name",
      header: "Name",
      sortable: true,
      isCardHeader: true,
      cell: (row) => (
        <div>
          <div style={{ fontWeight: 500, fontSize: 13 }}>{row.name}</div>
          <div style={{ fontSize: 11, color: "var(--ui-fg-light)" }}>{row.email}</div>
        </div>
      ),
    },
    {
      id: "campus",
      header: "Region",
      sortable: true,
      filter: {
        type: "multi-select",
        title: "Filter Region",
        options: ["North", "South", "Remote"],
      },
      cell: (row) => row.campus,
    },
    {
      id: "product",
      header: "Plan",
      filter: {
        type: "cascade",
        title: "Filter Plan",
        options: PRODUCT_OPTIONS,
      },
      cell: (row) => row.product,
    },
    {
      id: "date",
      header: "Date",
      sortable: true,
      filter: { type: "date-range", title: "Filter Date" },
      cell: (row) => row.date,
    },
    {
      id: "status",
      header: "Status",
      filter: {
        type: "multi-select",
        title: "Filter Status",
        options: [
          { label: "Active", value: "active" },
          { label: "Pending", value: "pending" },
          { label: "Cancelled", value: "cancelled" },
        ],
      },
      cell: (row) => (
        <Badge variant={STATUS_VARIANTS[row.status]} size="sm">
          {row.status}
        </Badge>
      ),
    },
    {
      id: "total",
      header: "Total",
      sortable: true,
      align: "end",
      cell: (row) => `$${row.total}`,
    },
  ];

  return (
    <div style={{ width: "100%", maxWidth: 920 }}>
      <Stack gap="md">
        <DataTable<DemoRow>
          data={filteredRows}
          columns={columns}
          locale={enUS}
          responsive={responsive}
          enableRowSelection
          selectedRowIds={selectedIds}
          onSelectionChange={setSelectedIds}
          filterValues={filterValues}
          onFilterChange={setFilterValues}
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={(field, dir) => {
            setSortField(field);
            setSortDirection(dir);
          }}
          bulkActions={
            <Button
              size="sm"
              variant="solid"
              color="danger"
              onClick={() => {
                const count = selectedIds.size;
                setRows((prev) => prev.filter((item) => !selectedIds.has(item.id)));
                setSelectedIds(new Set());
                Alert.success(`Removed ${count} selected row(s)`, { closeLabel: "Close" });
              }}>
              <FiTrash2 size={14} />
              Delete Selected
            </Button>
          }
          rowActions={[
            {
              id: "view",
              label: "View details",
              icon: <FiEye size={14} />,
              onClick: (row) =>
                Alert.info(`${row.name}`, {
                  description: `${row.product} · $${row.total} (${row.status})`,
                  closeLabel: "Close",
                }),
            },
            {
              id: "edit",
              label: "Edit",
              icon: <FiEdit2 size={14} />,
              onClick: (row) => Alert.info(`Editing ${row.name}`, { closeLabel: "Close" }),
            },
            {
              id: "delete",
              label: "Delete",
              icon: <FiTrash2 size={14} />,
              variant: "danger",
              dividerBefore: true,
              onClick: (row) => {
                setRows((prev) => prev.filter((item) => item.id !== row.id));
                Alert.success(`Deleted ${row.name}`, { closeLabel: "Close" });
              },
            },
          ]}
          labels={{
            empty: "No records match the active filters.",
            selectAll: "Select all rows",
            selectRow: (id) => `Select row ${id}`,
            filter: (col) => `Filter ${col}`,
            actions: "Row actions",
            close: "Close",
            filters: {
              drawerTitle: "Filters",
              mobileTrigger: "Filters",
              clear: "Clear",
              apply: "Apply",
              removeChip: "Remove filter",
              activeFilters: "Active filters",
              collapsedFilters: (count) => `+${count} more`,
              back: (parent) => `Back to ${parent}`,
              drillDown: (opt) => `Explore ${opt}`,
            },
            selection: {
              selected: (count) => `${count} selected`,
              clear: "Clear",
            },
          }}
        />
        {rows.length < INITIAL_ROWS.length && (
          <div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setRows(INITIAL_ROWS);
                setSelectedIds(new Set());
              }}>
              Restore Sample Rows
            </Button>
          </div>
        )}
      </Stack>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "table",
  title: "Table",
  controls: [
    {
      name: "responsive",
      label: "Mobile Layout",
      type: "select",
      options: [
        { value: "cards", label: "Cards" },
        { value: "scroll", label: "Horizontal Scroll" },
      ],
      defaultValue: "cards",
    },
  ],
  render: (props) => <TableDemo responsive={props.responsive as "cards" | "scroll"} />,
  formatCode: (props) =>
    `import { Table } from "@migpovrap/fox-ui";\n\n<Table responsive="${props.responsive}">\n  <Table.Head>\n    <Table.Row><Table.HeaderCell>Component</Table.HeaderCell></Table.Row>\n  </Table.Head>\n  <Table.Body>\n    <Table.Row><Table.Cell data-label="Component">Button</Table.Cell></Table.Row>\n  </Table.Body>\n</Table>`,
};
