"use client";

import React, { useMemo, useRef, useState } from "react";
import { FiFilter, FiMoreVertical } from "react-icons/fi";
import { LuArrowUp, LuArrowDown, LuArrowUpDown } from "react-icons/lu";
import type { Locale } from "date-fns";
import { Checkbox } from "../Checkbox/Checkbox";
import { Popover } from "../Popover/Popover";
import { DropdownMenu } from "../DropdownMenu/DropdownMenu";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";
import { Table, TableHead, TableBody, TableRow, TableCell, TableHeaderCell } from "./Table";
import { TableFilterMultiSelect, type FilterOption } from "./TableFilterMultiSelect";
import {
  TableFilterCascade,
  type CascadeFilterOption,
  getCascadeLeafIds,
} from "./TableFilterCascade";
import { TableFilterDate, type DateRange } from "./TableFilterDate";
import { TableFiltersDrawer, type TableFilterCategory } from "./TableFiltersDrawer";
import { TableToolbar, type FilterGroup } from "./TableToolbar";
import dropdownStyles from "../DropdownMenu/DropdownMenu.module.css";
import styles from "./DataTable.module.css";

export type DataTableColumnFilter =
  | { type: "multi-select"; options: (string | FilterOption)[]; title?: string }
  | { type: "cascade"; options: CascadeFilterOption[]; title?: string }
  | { type: "date-range"; title?: string };

export interface DataTableFilterValues {
  categories?: Record<string, string[]>;
  dateRange?: DateRange;
}

export type DataTableRowAction<T> =
  | {
      type?: "item";
      id: string;
      label: React.ReactNode;
      icon?: React.ReactNode;
      variant?: "default" | "danger";
      onClick: (_row: T) => void;
      hidden?: (_row: T) => boolean;
      disabled?: (_row: T) => boolean;
      dividerBefore?: boolean;
    }
  | { type: "divider"; id?: string };

export interface DataTableLabels {
  empty: React.ReactNode;
  selectAll: string;
  selectRow: (_rowId: string) => string;
  filter: (_columnLabel: string) => string;
  actions: string;
  close: string;
  filters?: {
    drawerTitle: string;
    mobileTrigger: string;
    clear: string;
    apply: string;
    removeChip: string;
    activeFilters: string;
    collapsedFilters: (_count: number) => string;
    back: (_parentLabel: string) => string;
    drillDown: (_optionLabel: string) => string;
    dateTitle?: string;
    untilDate?: string;
    dateRange?: string;
    fromPrefix?: string;
    untilPrefix?: string;
  };
  selection?: {
    selected: (_count: number) => React.ReactNode;
    clear: string;
  };
}

export interface ColumnDef<T> {
  id: string;
  header: React.ReactNode | ((_props: { column: ColumnDef<T> }) => React.ReactNode);
  cell: (_row: T) => React.ReactNode;
  dataLabel?: string;
  isCardHeader?: boolean;
  filter?: DataTableColumnFilter;
  hasFilter?: boolean;
  sortable?: boolean;
  filterButtonAriaLabel?: string;
  onFilterClick?: (
    _event: React.MouseEvent<HTMLButtonElement>,
    _buttonRef: React.RefObject<HTMLButtonElement | null>
  ) => void;
  className?: string;
  width?: number | string;
  minWidth?: number | string;
  align?: "start" | "center" | "end";
}

export interface DataTableProps<T> {
  /** Row data */
  data: T[];
  /** Column definitions */
  columns: ColumnDef<T>[];
  /** Localised labels */
  labels: DataTableLabels;
  /** date-fns locale */
  locale?: Locale;
  /** Date chip locale code @default "en-US" */
  dateLocaleCode?: string;
  /** Active filter values */
  filterValues?: DataTableFilterValues;
  /** onChange handler for filters */
  onFilterChange?: (_next: DataTableFilterValues) => void;
  /** Enable row selection @default false */
  enableRowSelection?: boolean;
  /** Selected row IDs */
  selectedRowIds?: Set<string>;
  /** onChange handler for selection */
  onSelectionChange?: (_selectedIds: Set<string>) => void;
  /** Bulk action buttons */
  bulkActions?: React.ReactNode;
  /** Custom row ID getter */
  getRowId?: (_row: T) => string;
  /** Column display order */
  columnOrder?: string[];
  /** Mobile layout strategy @default "cards" */
  responsive?: "cards" | "scroll";
  /** onClick handler for rows */
  onRowClick?: (_row: T) => void;
  /** Row action menu items */
  rowActions?: DataTableRowAction<T>[] | ((_row: T) => React.ReactNode);
  /** Active sort column ID */
  sortField?: string;
  /** Active sort direction */
  sortDirection?: "asc" | "desc";
  /** onChange handler for sorting */
  onSortChange?: (_field: string, _direction: "asc" | "desc") => void;
  /** Table class name */
  className?: string;
  /** Wrapper class name */
  wrapperClassName?: string;
}

export interface FilterButtonProps {
  onClick: (
    _event: React.MouseEvent<HTMLButtonElement>,
    _ref: React.RefObject<HTMLButtonElement | null>
  ) => void;
  ariaLabel: string;
  active?: boolean;
}

function FilterButton({ onClick, ariaLabel, active }: FilterButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      aria-expanded={active || undefined}
      className={
        active
          ? `${styles.headerFilterBtn} ${styles.headerFilterBtnActive}`
          : styles.headerFilterBtn
      }
      onClick={(event) => {
        event.stopPropagation();
        onClick(event, ref);
      }}>
      <FiFilter size={14} />
    </button>
  );
}

const EMPTY_SET = new Set<string>();

function flattenCascadeLabels(options: CascadeFilterOption[], map = new Map<string, string>()) {
  for (const opt of options) {
    if (!opt.children || opt.children.length === 0) {
      map.set(opt.id, opt.label);
    } else {
      flattenCascadeLabels(opt.children, map);
    }
  }
  return map;
}

function hasRowActions(nodes: React.ReactNode): boolean {
  return Array.isArray(nodes) ? nodes.length > 0 : Boolean(nodes);
}

function resolveRowActionNodes<T>(actions: DataTableRowAction<T>[], row: T): React.ReactNode[] {
  const expanded: DataTableRowAction<T>[] = [];
  for (const entry of actions) {
    if (entry.type === "divider") {
      expanded.push(entry);
      continue;
    }
    if (entry.hidden?.(row)) continue;
    if (entry.dividerBefore) {
      expanded.push({ type: "divider", id: `${entry.id}-divider-before` });
    }
    expanded.push(entry);
  }

  const normalized: DataTableRowAction<T>[] = [];
  for (const entry of expanded) {
    if (entry.type === "divider") {
      if (normalized.length === 0) continue;
      if (normalized[normalized.length - 1]?.type === "divider") continue;
      normalized.push(entry);
    } else {
      normalized.push(entry);
    }
  }
  if (normalized[normalized.length - 1]?.type === "divider") {
    normalized.pop();
  }

  return normalized.map((entry, idx) => {
    if (entry.type === "divider") {
      return (
        <DropdownMenu.Divider key={entry.id ?? `divider-after-${normalized[idx - 1]?.id ?? idx}`} />
      );
    }
    return (
      <DropdownMenu.Item
        key={entry.id}
        icon={entry.icon}
        destructive={entry.variant === "danger"}
        disabled={entry.disabled?.(row)}
        onClick={() => entry.onClick(row)}>
        {entry.label}
      </DropdownMenu.Item>
    );
  });
}

export function DataTable<T>({
  data,
  columns,
  labels,
  locale,
  dateLocaleCode = "en-US",
  filterValues,
  onFilterChange,
  enableRowSelection = false,
  selectedRowIds = EMPTY_SET,
  onSelectionChange,
  bulkActions,
  getRowId,
  columnOrder,
  responsive = "cards",
  onRowClick,
  rowActions,
  sortField,
  sortDirection,
  onSortChange,
  className,
  wrapperClassName,
}: DataTableProps<T>) {
  const [contextMenuState, setContextMenuState] = useState<{
    row: T;
    point: { x: number; y: number };
    dialog: Element | null;
  } | null>(null);
  const [openFilterColId, setOpenFilterColId] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const activeFilterButtonRef = useRef<HTMLButtonElement | null>(null);

  const orderedColumns = useMemo(() => {
    if (!columnOrder) return columns;
    const colMap = new Map(columns.map((col) => [col.id, col]));
    return columnOrder
      .map((id) => colMap.get(id))
      .filter((col): col is ColumnDef<T> => col !== undefined);
  }, [columns, columnOrder]);

  const filterableColumns = useMemo(
    () =>
      orderedColumns.filter((col): col is ColumnDef<T> & { filter: DataTableColumnFilter } =>
        Boolean(col.filter)
      ),
    [orderedColumns]
  );

  const renderRowActions = useMemo(() => {
    if (!rowActions) return undefined;
    if (typeof rowActions === "function") return rowActions;
    return (row: T) => resolveRowActionNodes(rowActions, row);
  }, [rowActions]);

  const visibleColumns = useMemo(() => {
    if (!renderRowActions) return orderedColumns;

    const actionsCol: ColumnDef<T> = {
      id: "actions",
      header: "",
      width: 50,
      cell: (row: T) => {
        const actions = renderRowActions(row);
        if (!hasRowActions(actions)) return null;
        return (
          <DropdownMenu align="end">
            <DropdownMenu.Trigger>
              <Button
                type="button"
                variant="ghost"
                color="neutral"
                icon
                aria-label={labels.actions}
                onClick={(e) => e.stopPropagation()}>
                <FiMoreVertical size={16} />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content
              align="end"
              mobileTitle={labels.actions}
              closeLabel={labels.close}>
              {actions}
            </DropdownMenu.Content>
          </DropdownMenu>
        );
      },
    };

    return [...orderedColumns, actionsCol];
  }, [orderedColumns, renderRowActions, labels.actions, labels.close]);

  const cardHeaderIndex = useMemo(() => {
    const idx = visibleColumns.findIndex((column) => column.isCardHeader);
    return idx !== -1 ? idx : 0;
  }, [visibleColumns]);

  const rowIds = useMemo(
    () => data.map((row, index) => (getRowId ? getRowId(row) : String(index))),
    [data, getRowId]
  );

  const isAllSelected = rowIds.length > 0 && rowIds.every((id) => selectedRowIds.has(id));
  const isSomeSelected = selectedRowIds.size > 0 && !isAllSelected;

  const handleSelectAll = () => {
    if (!onSelectionChange) return;
    onSelectionChange(isAllSelected ? new Set() : new Set(rowIds));
  };

  const handleSelectRow = (rowId: string) => {
    if (!onSelectionChange) return;
    const next = new Set(selectedRowIds);
    if (next.has(rowId)) {
      next.delete(rowId);
    } else {
      next.add(rowId);
    }
    onSelectionChange(next);
  };
  const categoriesState = useMemo(() => filterValues?.categories ?? {}, [filterValues?.categories]);
  const dateRangeState = filterValues?.dateRange;

  const updateCategoryFilter = (colId: string, nextValues: string[]) => {
    onFilterChange?.({
      ...filterValues,
      categories: {
        ...categoriesState,
        [colId]: nextValues,
      },
    });
  };

  const updateDateFilter = (nextDateRange: DateRange) => {
    onFilterChange?.({
      ...filterValues,
      dateRange: nextDateRange,
    });
  };

  const clearAllFilters = () => {
    const clearedCategories: Record<string, string[]> = {};
    for (const col of filterableColumns) {
      if (col.filter.type !== "date-range") {
        clearedCategories[col.id] = [];
      }
    }
    onFilterChange?.({
      categories: clearedCategories,
      dateRange: { start: null, end: null },
    });
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    for (const col of filterableColumns) {
      if (col.filter.type === "date-range") {
        if (dateRangeState?.start || dateRangeState?.end) count += 1;
      } else {
        count += (categoriesState[col.id] ?? []).length;
      }
    }
    return count;
  }, [filterableColumns, categoriesState, dateRangeState]);

  const toolbarFilterGroups = useMemo<FilterGroup[]>(() => {
    return filterableColumns
      .filter((col) => col.filter.type !== "date-range")
      .map((col) => {
        const title =
          col.filter.title ??
          col.dataLabel ??
          (typeof col.header === "string" ? col.header : col.id);
        const values = categoriesState[col.id] ?? [];

        let labelLookup: Map<string, string> | undefined;
        if (col.filter.type === "multi-select") {
          labelLookup = new Map(
            col.filter.options.map((opt) =>
              typeof opt === "string" ? [opt, opt] : [opt.value, opt.label]
            )
          );
        } else if (col.filter.type === "cascade") {
          labelLookup = flattenCascadeLabels(col.filter.options);
        }

        return {
          id: col.id,
          label: title,
          values,
          getDisplayValue: labelLookup ? (val: string) => labelLookup.get(val) ?? val : undefined,
        };
      })
      .filter((group) => group.values.length > 0);
  }, [filterableColumns, categoriesState]);

  const drawerCategories = useMemo<TableFilterCategory[]>(() => {
    return filterableColumns
      .filter((col) => col.filter.type !== "date-range")
      .map((col) => {
        const title =
          col.filter.title ??
          col.dataLabel ??
          (typeof col.header === "string" ? col.header : col.id);
        const selected = categoriesState[col.id] ?? [];

        if (col.filter.type === "cascade") {
          return {
            id: col.id,
            title,
            cascadeOptions: col.filter.options,
            selected,
          };
        }

        return {
          id: col.id,
          title,
          options: col.filter.type === "multi-select" ? col.filter.options : undefined,
          selected,
        };
      });
  }, [filterableColumns, categoriesState]);

  const hasDateFilter = filterableColumns.some((col) => col.filter.type === "date-range");
  const filterLabels = labels.filters;

  const activeFilterCol = openFilterColId
    ? filterableColumns.find((col) => col.id === openFilterColId)
    : undefined;

  const showToolbar =
    Boolean(
      filterLabels && (activeFilterCount > 0 || (enableRowSelection && selectedRowIds.size > 0))
    ) || Boolean(labels.selection && enableRowSelection && selectedRowIds.size > 0);

  const table = (
    <Table className={className} wrapperClassName={wrapperClassName} responsive={responsive}>
      <TableHead>
        <TableRow>
          {enableRowSelection && (
            <TableHeaderCell
              className={styles.checkboxCol}
              onClick={(event) => event.stopPropagation()}>
              <Checkbox
                aria-label={labels.selectAll}
                checked={isAllSelected || isSomeSelected}
                indeterminate={isSomeSelected}
                onChange={handleSelectAll}
              />
            </TableHeaderCell>
          )}

          {visibleColumns.map((column) => {
            const colStyle: React.CSSProperties | undefined =
              column.width !== undefined || column.minWidth !== undefined
                ? {
                    ...(column.width !== undefined ? { width: column.width } : {}),
                    ...(column.minWidth !== undefined ? { minWidth: column.minWidth } : {}),
                  }
                : undefined;
            const rawHeader =
              typeof column.header === "function" ? column.header({ column }) : column.header;

            const isSorted = Boolean(column.sortable && sortField === column.id);
            const nextDirection: "asc" | "desc" =
              isSorted && sortDirection === "asc" ? "desc" : "asc";

            const renderedHeader = column.sortable ? (
              <button
                type="button"
                className={styles.headerSortBtn}
                onClick={(event) => {
                  event.stopPropagation();
                  onSortChange?.(column.id, nextDirection);
                }}>
                <span>{rawHeader}</span>
                <span className={styles.sortIconWrapper}>
                  {isSorted ? (
                    sortDirection === "asc" ? (
                      <LuArrowUp size={14} className={styles.sortIconActive} />
                    ) : (
                      <LuArrowDown size={14} className={styles.sortIconActive} />
                    )
                  ) : (
                    <LuArrowUpDown size={14} className={styles.sortIconInactive} />
                  )}
                </span>
              </button>
            ) : (
              rawHeader
            );

            const hasDeclarativeFilter = Boolean(column.filter);
            const hasManualFilter = Boolean(column.hasFilter && column.onFilterClick);
            const colLabel =
              column.dataLabel ?? (typeof column.header === "string" ? column.header : column.id);
            const filterAriaLabel = column.filterButtonAriaLabel ?? labels.filter(colLabel);
            const isFilterActive = hasDeclarativeFilter
              ? column.filter?.type === "date-range"
                ? Boolean(dateRangeState?.start || dateRangeState?.end)
                : (categoriesState[column.id]?.length ?? 0) > 0
              : false;

            return (
              <TableHeaderCell
                key={column.id}
                className={column.className}
                data-align={column.align}
                style={colStyle}>
                {hasDeclarativeFilter || hasManualFilter ? (
                  <div className={styles.headerWithFilter} data-align={column.align}>
                    {renderedHeader}
                    <FilterButton
                      active={isFilterActive}
                      ariaLabel={filterAriaLabel}
                      onClick={(event, ref) => {
                        if (hasDeclarativeFilter) {
                          activeFilterButtonRef.current = ref.current;
                          setOpenFilterColId((prev) => (prev === column.id ? null : column.id));
                        } else {
                          column.onFilterClick?.(event, ref);
                        }
                      }}
                    />
                  </div>
                ) : (
                  renderedHeader
                )}
              </TableHeaderCell>
            );
          })}
        </TableRow>
      </TableHead>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell
              className={styles.emptyStateCell}
              colSpan={visibleColumns.length + (enableRowSelection ? 1 : 0)}>
              {labels.empty}
            </TableCell>
          </TableRow>
        ) : (
          data.map((row, rowIndex) => {
            const rowId = rowIds[rowIndex];
            const isSelected = selectedRowIds.has(rowId);

            return (
              <TableRow
                key={rowId}
                selected={isSelected}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onContextMenu={
                  renderRowActions
                    ? (event) => {
                        if (!hasRowActions(renderRowActions(row))) return;
                        event.preventDefault();
                        setContextMenuState({
                          row,
                          point: { x: event.clientX, y: event.clientY },
                          dialog: event.currentTarget.closest("dialog"),
                        });
                      }
                    : undefined
                }
                className={onRowClick ? styles.rowClickable : undefined}>
                {enableRowSelection && (
                  <TableCell
                    className={styles.checkboxCol}
                    data-selection
                    onClick={(event) => event.stopPropagation()}>
                    <Checkbox
                      aria-label={labels.selectRow(rowId)}
                      checked={isSelected}
                      onChange={() => handleSelectRow(rowId)}
                    />
                  </TableCell>
                )}

                {visibleColumns.map((column, colIndex) => {
                  const label =
                    column.dataLabel ??
                    (typeof column.header === "string" ? column.header : undefined);
                  const isHeader = colIndex === cardHeaderIndex;

                  return (
                    <TableCell
                      key={column.id}
                      className={column.className}
                      data-actions={column.id === "actions" || undefined}
                      dataLabel={label}
                      isCardHeader={isHeader}
                      data-align={column.align}>
                      {column.cell(row)}
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className={styles.root}>
      {filterableColumns.length > 0 && filterLabels && (
        <div className={styles.mobileFilterBar}>
          <Button
            type="button"
            variant="outline"
            color="neutral"
            size="sm"
            onClick={() => setMobileDrawerOpen(true)}>
            <FiFilter size={14} />
            <span>{filterLabels.mobileTrigger}</span>
            {activeFilterCount > 0 && (
              <Badge variant="primary" size="sm">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </div>
      )}

      {showToolbar && (
        <TableToolbar
          filters={
            filterLabels && activeFilterCount > 0
              ? {
                  dateFilter:
                    hasDateFilter && (dateRangeState?.start || dateRangeState?.end)
                      ? {
                          start: dateRangeState.start,
                          end: dateRangeState.end,
                          fromPrefix: filterLabels.fromPrefix ?? "",
                          untilPrefix: filterLabels.untilPrefix ?? "",
                          locale: dateLocaleCode,
                          onRemove: () => updateDateFilter({ start: null, end: null }),
                        }
                      : undefined,
                  filterGroups: toolbarFilterGroups,
                  onRemoveValue: (groupId, value) => {
                    const current = categoriesState[groupId] ?? [];
                    updateCategoryFilter(
                      groupId,
                      current.filter((item) => item !== value)
                    );
                  },
                  onClearAll: clearAllFilters,
                  label: filterLabels.activeFilters,
                  clearLabel: filterLabels.clear,
                  removeLabel: filterLabels.removeChip,
                  closeLabel: labels.close,
                  collapsedLabel: filterLabels.collapsedFilters,
                }
              : undefined
          }
          selection={
            enableRowSelection && selectedRowIds.size > 0 && labels.selection
              ? {
                  count: selectedRowIds.size,
                  label: labels.selection.selected(selectedRowIds.size),
                  clearLabel: labels.selection.clear,
                  onClear: () => onSelectionChange?.(new Set()),
                  actions: bulkActions,
                }
              : undefined
          }
        />
      )}

      {table}

      {activeFilterCol && filterLabels && activeFilterCol.filter.type === "multi-select" && (
        <TableFilterMultiSelect
          isOpen
          onClose={() => setOpenFilterColId(null)}
          buttonRef={activeFilterButtonRef}
          title={
            activeFilterCol.filter.title ??
            activeFilterCol.dataLabel ??
            (typeof activeFilterCol.header === "string"
              ? activeFilterCol.header
              : activeFilterCol.id)
          }
          options={activeFilterCol.filter.options}
          selected={categoriesState[activeFilterCol.id] ?? []}
          onChange={(next) => updateCategoryFilter(activeFilterCol.id, next)}
          clearLabel={filterLabels.clear}
          applyLabel={filterLabels.apply}
          closeLabel={labels.close}
          showFooter
        />
      )}

      {activeFilterCol && filterLabels && activeFilterCol.filter.type === "cascade" && (
        <TableFilterCascade
          isOpen
          onClose={() => setOpenFilterColId(null)}
          buttonRef={activeFilterButtonRef}
          title={
            activeFilterCol.filter.title ??
            activeFilterCol.dataLabel ??
            (typeof activeFilterCol.header === "string"
              ? activeFilterCol.header
              : activeFilterCol.id)
          }
          options={activeFilterCol.filter.options}
          selected={categoriesState[activeFilterCol.id] ?? []}
          onChange={(next) => updateCategoryFilter(activeFilterCol.id, next)}
          labels={{
            back: filterLabels.back,
            drillDown: filterLabels.drillDown,
            close: labels.close,
          }}
        />
      )}

      {activeFilterCol &&
        filterLabels &&
        locale &&
        activeFilterCol.filter.type === "date-range" && (
          <TableFilterDate
            isOpen
            onClose={() => setOpenFilterColId(null)}
            buttonRef={activeFilterButtonRef}
            dateRange={dateRangeState ?? { start: null, end: null }}
            onChange={updateDateFilter}
            titleLabel={filterLabels.dateTitle ?? activeFilterCol.filter.title ?? ""}
            untilDateLabel={filterLabels.untilDate ?? ""}
            rangeLabel={filterLabels.dateRange ?? ""}
            clearLabel={filterLabels.clear}
            applyLabel={filterLabels.apply}
            drawerTitle={
              activeFilterCol.filter.title ?? filterLabels.dateTitle ?? filterLabels.drawerTitle
            }
            closeLabel={labels.close}
            locale={locale}
            showFooter
          />
        )}

      {filterableColumns.length > 0 && filterLabels && locale && (
        <TableFiltersDrawer
          isOpen={mobileDrawerOpen}
          onClose={() => setMobileDrawerOpen(false)}
          title={filterLabels.drawerTitle}
          closeAriaLabel={labels.close}
          dateRange={hasDateFilter ? (dateRangeState ?? { start: null, end: null }) : undefined}
          dateFilterTitle={filterLabels.dateTitle}
          untilDateLabel={filterLabels.untilDate}
          rangeLabel={filterLabels.dateRange}
          clearLabel={filterLabels.clear}
          applyLabel={filterLabels.apply}
          locale={locale}
          backAriaLabel={filterLabels.back}
          drillDownAriaLabel={filterLabels.drillDown}
          categories={drawerCategories}
          onApply={(result) => {
            onFilterChange?.({
              categories: result.categories,
              dateRange: result.dateRange,
            });
          }}
        />
      )}

      {renderRowActions && contextMenuState && (
        <Popover
          isOpen
          onClose={() => setContextMenuState(null)}
          anchorPoint={contextMenuState.point}
          portalContainer={contextMenuState.dialog}
          mobileDrawerTitle={labels.actions}
          closeLabel={labels.close}
          width="auto">
          <div
            role="menu"
            className={dropdownStyles.menuList}
            onClick={() => setContextMenuState(null)}>
            {renderRowActions(contextMenuState.row)}
          </div>
        </Popover>
      )}
    </div>
  );
}

export { getCascadeLeafIds };
