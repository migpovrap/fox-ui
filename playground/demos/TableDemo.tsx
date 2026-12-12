import { useMemo, useRef, useState } from "react";
import { DemoCard } from "../components/DemoCard";
import { PageHeader } from "../components/PageHeader";
import { PropsTable } from "../components/PropsTable";
import {
  DataTable,
  type ColumnDef,
  type DataTableFilterValues,
  type DataTableRowAction,
  Table,
  TableFilterDate,
  TableFilterMultiSelect,
  TableFilterCascade,
  type CascadeFilterOption,
  getCascadeLeafIds,
  TableFiltersDrawer,
  TableToolbar,
  Badge,
  Stack,
  Button,
  Alert,
} from "@migpovrap/fox-ui";
import { FiEdit2, FiEye, FiFilter, FiMail, FiTrash2 } from "react-icons/fi";
import { enUS } from "date-fns/locale";

interface DemoRow {
  id: string;
  name: string;
  email: string;
  role: string;
  product: string;
  productId: string;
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
      { id: "starter-basic", label: "Basic" },
      { id: "starter-plus", label: "Plus" },
    ],
  },
  {
    id: "pro-plan",
    label: "Pro Plan",
    subtitle: "Annual billing",
    levelLabel: "TIER",
    children: [
      { id: "pro-team", label: "Team" },
      { id: "pro-enterprise", label: "Enterprise" },
    ],
  },
];

const CAMPUS_OPTIONS = ["North", "South", "Remote"];

const STATUS_OPTIONS = [
  { label: "Active", value: "active" },
  { label: "Pending", value: "pending" },
  { label: "Cancelled", value: "cancelled" },
];

const STATUS_VARIANTS: Record<DemoRow["status"], "success" | "warning" | "danger"> = {
  active: "success",
  pending: "warning",
  cancelled: "danger",
};

const ROWS: DemoRow[] = [
  {
    id: "1024",
    name: "Alice Smith",
    email: "alice@example.com",
    role: "Admin",
    product: "Pro Plan (Team)",
    productId: "pro-team",
    date: "2026-05-18",
    campus: "North",
    total: 45,
    status: "active",
  },
  {
    id: "1025",
    name: "Bob Jones",
    email: "bob@example.com",
    role: "Editor",
    product: "Starter Plan (Basic)",
    productId: "starter-basic",
    date: "2026-05-19",
    campus: "South",
    total: 20,
    status: "pending",
  },
  {
    id: "1026",
    name: "Clara Silva",
    email: "clara@example.com",
    role: "Viewer",
    product: "Pro Plan (Enterprise)",
    productId: "pro-enterprise",
    date: "2026-05-20",
    campus: "Remote",
    total: 120,
    status: "active",
  },
  {
    id: "1027",
    name: "Daniel Costa",
    email: "daniel@example.com",
    role: "Editor",
    product: "Starter Plan (Plus)",
    productId: "starter-plus",
    date: "2026-05-22",
    campus: "North",
    total: 35,
    status: "cancelled",
  },
];

export function TableDemo() {
  const [filterValues, setFilterValues] = useState<DataTableFilterValues>({
    categories: { campus: [], status: [], product: [] },
    dateRange: { start: null, end: null },
  });
  const [sortField, setSortField] = useState<string>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedRowIds, setSelectedRowIds] = useState<Set<string>>(() => new Set());

  // Primitive filter demos state
  const multiRef = useRef<HTMLButtonElement>(null);
  const cascadeRef = useRef<HTMLButtonElement>(null);
  const dateRef = useRef<HTMLButtonElement>(null);
  const [openPrimitive, setOpenPrimitive] = useState<
    "multi" | "cascade" | "date" | "drawer" | null
  >(null);
  const [primMulti, setPrimMulti] = useState<string[]>(["North"]);
  const [primCascade, setPrimCascade] = useState<string[]>([]);
  const [primDate, setPrimDate] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null,
  });

  const filteredRows = useMemo(() => {
    const campusSel = filterValues.categories?.campus ?? [];
    const statusSel = filterValues.categories?.status ?? [];
    const productSel = filterValues.categories?.product ?? [];
    const start = filterValues.dateRange?.start;
    const end = filterValues.dateRange?.end;

    const list = ROWS.filter((row) => {
      if (campusSel.length > 0 && !campusSel.includes(row.campus)) return false;
      if (statusSel.length > 0 && !statusSel.includes(row.status)) return false;
      if (productSel.length > 0 && !productSel.includes(row.productId)) return false;
      if (start || end) {
        const rowDate = new Date(row.date);
        if (start && rowDate < start) return false;
        if (end && rowDate > end) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const dir = sortDirection === "asc" ? 1 : -1;
      if (sortField === "total") return (a.total - b.total) * dir;
      return (
        String(a[sortField as keyof DemoRow]).localeCompare(String(b[sortField as keyof DemoRow])) *
        dir
      );
    });
  }, [filterValues, sortField, sortDirection]);

  const columns: ColumnDef<DemoRow>[] = [
    {
      id: "name",
      header: "Name",
      isCardHeader: true,
      sortable: true,
      cell: (row) => (
        <div>
          <div style={{ fontWeight: 600 }}>{row.name}</div>
          <div style={{ fontSize: "0.75rem", color: "var(--ui-fg-light)" }}>{row.email}</div>
        </div>
      ),
    },
    {
      id: "campus",
      header: "Region",
      sortable: true,
      filter: { type: "multi-select", options: CAMPUS_OPTIONS },
      cell: (row) => row.campus,
    },
    {
      id: "product",
      header: "Plan",
      filter: { type: "cascade", options: PRODUCT_OPTIONS },
      cell: (row) => row.product,
    },
    {
      id: "date",
      header: "Date",
      sortable: true,
      filter: { type: "date-range" },
      cell: (row) => row.date,
    },
    {
      id: "status",
      header: "Status",
      filter: { type: "multi-select", options: STATUS_OPTIONS },
      cell: (row) => (
        <Badge variant={STATUS_VARIANTS[row.status]} size="sm">
          {row.status}
        </Badge>
      ),
    },
    {
      id: "total",
      header: "Total",
      align: "end",
      sortable: true,
      cell: (row) => `$${row.total}`,
    },
  ];

  const rowActions: DataTableRowAction<DemoRow>[] = [
    {
      id: "view",
      label: "View details",
      icon: <FiEye size={14} />,
      onClick: (row) => Alert.info(`Viewing ${row.name}`, { closeLabel: "Close" }),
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
      hidden: (row) => row.status === "cancelled",
      onClick: (row) => Alert.error(`Deleted ${row.name}`, { closeLabel: "Close" }),
    },
  ];

  return (
    <Stack gap="lg">
      <PageHeader
        title="Table & DataTable"
        description="Declarative controlled DataTable with automatic filter popovers, mobile drawer, toolbar, selection, and row actions, plus composable low-level primitives."
      />

      <DemoCard
        title="Declarative Controlled DataTable"
        description="Declare column filters and rowActions; DataTable orchestrates desktop popovers, mobile TableFiltersDrawer, TableToolbar, and ContextMenu automatically."
        code={`<DataTable
  data={rows}
  columns={columns}
  locale={enUS}
  filterValues={filterValues}
  onFilterChange={setFilterValues}
  enableRowSelection
  selectedRowIds={selectedRowIds}
  onSelectionChange={setSelectedRowIds}
  rowActions={rowActions}
  labels={tableLabels}
/>`}>
        <DataTable<DemoRow>
          data={filteredRows}
          columns={columns}
          locale={enUS}
          dateLocaleCode="en-US"
          getRowId={(row) => row.id}
          filterValues={filterValues}
          onFilterChange={setFilterValues}
          sortField={sortField}
          sortDirection={sortDirection}
          onSortChange={(field, dir) => {
            setSortField(field);
            setSortDirection(dir);
          }}
          enableRowSelection
          selectedRowIds={selectedRowIds}
          onSelectionChange={setSelectedRowIds}
          bulkActions={
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                Alert.success(`Emailed ${selectedRowIds.size} users`, { closeLabel: "Close" })
              }>
              <FiMail size={14} />
              <span>Email Selected</span>
            </Button>
          }
          rowActions={rowActions}
          labels={{
            empty: "No matching records found.",
            selectAll: "Select all rows",
            selectRow: (id) => `Select row ${id}`,
            filter: (col) => `Filter by ${col}`,
            actions: "Row actions",
            close: "Close",
            filters: {
              drawerTitle: "Filters",
              mobileTrigger: "Filters",
              clear: "Clear",
              apply: "Apply",
              removeChip: "Remove filter",
              activeFilters: "Active filters:",
              collapsedFilters: (count) => `${count} filters`,
              back: (label) => `Back from ${label}`,
              drillDown: (label) => `View ${label} options`,
              dateTitle: "Date",
              untilDate: "Until date",
              dateRange: "Range",
              fromPrefix: "From",
              untilPrefix: "Until",
            },
            selection: {
              selected: (count) => `${count} selected`,
              clear: "Clear",
            },
          }}
        />
      </DemoCard>

      <DemoCard
        title="Low-Level Table & Filter Primitives"
        description="Compose Table, TableToolbar, TableFilterMultiSelect, TableFilterCascade, TableFilterDate, and TableFiltersDrawer independently.">
        <Stack gap="md">
          <Stack direction="row" gap="sm" wrap>
            <Button
              ref={multiRef}
              size="sm"
              variant="outline"
              onClick={() => setOpenPrimitive((p) => (p === "multi" ? null : "multi"))}>
              <FiFilter size={14} /> Multi-Select ({primMulti.length})
            </Button>
            <Button
              ref={cascadeRef}
              size="sm"
              variant="outline"
              onClick={() => setOpenPrimitive((p) => (p === "cascade" ? null : "cascade"))}>
              <FiFilter size={14} /> Cascade ({primCascade.length})
            </Button>
            <Button
              ref={dateRef}
              size="sm"
              variant="outline"
              onClick={() => setOpenPrimitive((p) => (p === "date" ? null : "date"))}>
              <FiFilter size={14} /> Date Filter
            </Button>
            <Button size="sm" variant="outline" onClick={() => setOpenPrimitive("drawer")}>
              Open Filters Drawer
            </Button>
          </Stack>

          <TableToolbar
            filters={{
              dateFilter:
                primDate.start || primDate.end
                  ? {
                      start: primDate.start,
                      end: primDate.end,
                      fromPrefix: "From",
                      untilPrefix: "Until",
                      locale: "en-US",
                      onRemove: () => setPrimDate({ start: null, end: null }),
                    }
                  : undefined,
              filterGroups: [
                { id: "region", label: "Region", values: primMulti },
                {
                  id: "plan",
                  label: "Plan",
                  values: primCascade,
                  getDisplayValue: (id) =>
                    PRODUCT_OPTIONS.flatMap((o) =>
                      getCascadeLeafIds(o).map((leaf) => [leaf, o.label] as const)
                    ).find(([leaf]) => leaf === id)?.[1] ?? id,
                },
              ],
              onRemoveValue: (groupId, val) => {
                if (groupId === "region") setPrimMulti((p) => p.filter((x) => x !== val));
                if (groupId === "plan") setPrimCascade((p) => p.filter((x) => x !== val));
              },
              onClearAll: () => {
                setPrimMulti([]);
                setPrimCascade([]);
                setPrimDate({ start: null, end: null });
              },
              label: "Active:",
              clearLabel: "Clear all",
              removeLabel: "Remove filter",
              closeLabel: "Close",
              collapsedLabel: (c) => `${c} active`,
            }}
          />

          <Table>
            <Table.Head>
              <Table.Row>
                <Table.HeaderCell>User</Table.HeaderCell>
                <Table.HeaderCell>Region</Table.HeaderCell>
                <Table.HeaderCell data-align="end">Total</Table.HeaderCell>
              </Table.Row>
            </Table.Head>
            <Table.Body>
              {ROWS.slice(0, 2).map((row) => (
                <Table.Row key={row.id}>
                  <Table.Cell isCardHeader>{row.name}</Table.Cell>
                  <Table.Cell dataLabel="Region">{row.campus}</Table.Cell>
                  <Table.Cell dataLabel="Total" data-align="end">
                    ${row.total}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </Stack>

        <TableFilterMultiSelect
          isOpen={openPrimitive === "multi"}
          onClose={() => setOpenPrimitive(null)}
          buttonRef={multiRef}
          title="Region"
          options={CAMPUS_OPTIONS}
          selected={primMulti}
          onChange={setPrimMulti}
          clearLabel="Clear"
          applyLabel="Apply"
          closeLabel="Close"
          showFooter
        />

        <TableFilterCascade
          isOpen={openPrimitive === "cascade"}
          onClose={() => setOpenPrimitive(null)}
          buttonRef={cascadeRef}
          title="Plan"
          options={PRODUCT_OPTIONS}
          selected={primCascade}
          onChange={setPrimCascade}
          labels={{
            back: (label) => `Back from ${label}`,
            drillDown: (label) => `View ${label}`,
            close: "Close",
          }}
        />

        <TableFilterDate
          isOpen={openPrimitive === "date"}
          onClose={() => setOpenPrimitive(null)}
          buttonRef={dateRef}
          dateRange={primDate}
          onChange={setPrimDate}
          titleLabel="Date"
          untilDateLabel="Until"
          rangeLabel="Range"
          clearLabel="Clear"
          applyLabel="Apply"
          drawerTitle="Date Filter"
          closeLabel="Close"
          locale={enUS}
          showFooter
        />

        <TableFiltersDrawer
          isOpen={openPrimitive === "drawer"}
          onClose={() => setOpenPrimitive(null)}
          title="All Filters"
          closeAriaLabel="Close"
          clearLabel="Clear"
          applyLabel="Apply"
          locale={enUS}
          backAriaLabel={(label) => `Back from ${label}`}
          drillDownAriaLabel={(label) => `View ${label}`}
          dateRange={primDate}
          dateFilterTitle="Date"
          untilDateLabel="Until"
          rangeLabel="Range"
          categories={[
            { id: "region", title: "Region", options: CAMPUS_OPTIONS, selected: primMulti },
            { id: "plan", title: "Plan", cascadeOptions: PRODUCT_OPTIONS, selected: primCascade },
          ]}
          onApply={({ dateRange, categories }) => {
            setPrimDate(dateRange);
            setPrimMulti(categories.region ?? []);
            setPrimCascade(categories.plan ?? []);
          }}
        />
      </DemoCard>

      <PropsTable
        title="DataTable Props"
        props={[
          { name: "data", type: "T[]", required: true, description: "Row items to render" },
          {
            name: "columns",
            type: "ColumnDef<T>[]",
            required: true,
            description: "Column definitions with optional filter & sortable config",
          },
          {
            name: "labels",
            type: "DataTableLabels",
            required: true,
            description: "Explicit UI and ARIA strings",
          },
          {
            name: "filterValues",
            type: "DataTableFilterValues",
            description: "Controlled filter state",
          },
          {
            name: "onFilterChange",
            type: "(next: DataTableFilterValues) => void",
            description: "Filter change callback",
          },
          {
            name: "rowActions",
            type: "DataTableRowAction<T>[] | ((row: T) => ReactNode)",
            description: "Declarative or custom row actions",
          },
        ]}
      />
    </Stack>
  );
}
