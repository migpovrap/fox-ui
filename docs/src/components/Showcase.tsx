"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiEdit2 as Pencil,
  FiExternalLink as ExternalLink,
  FiEye as Eye,
  FiGlobe,
  FiLayers,
  FiPlus as Plus,
  FiTable,
  FiTrash2 as Trash2,
} from "react-icons/fi";
import { FaGithub, FaNpm, FaReact } from "react-icons/fa";
import styles from "@/styles/pages/Home.module.css";
import {
  Alert,
  Avatar,
  Badge,
  BentoGrid,
  Button,
  Carousel,
  ConfirmDialog,
  CopyButton,
  DataTable,
  DateInput,
  Input,
  Modal,
  Navbar,
  SearchInput,
  Select,
  Stack,
  Text,
  Toaster,
  type ColumnDef,
  type DataTableFilterValues,
  type DataTableLabels,
} from "@migpovrap/fox-ui";
import { enUS } from "date-fns/locale";

export function FloatingNav({ basePath }: { basePath: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar
      fixed
      className={
        visible ? `${styles.floatingNav} ${styles.floatingNavVisible}` : styles.floatingNav
      }>
      <Navbar.Brand>
        <Link href="/">
          <Stack direction="row" align="center" gap="sm">
            <img
              src={`${basePath}/fox-icon.png`}
              alt="Fox UI"
              width={24}
              height={24}
              className={styles.navLogo}
            />
            <span className={styles.navBrandText}>Fox UI</span>
          </Stack>
        </Link>
      </Navbar.Brand>

      <Navbar.Links>
        <Link href="/docs" className={styles.navLink}>
          Docs
        </Link>
        <Link href="/docs/primitives/button" className={styles.navLink}>
          Components
        </Link>
      </Navbar.Links>

      <Navbar.Actions>
        <a
          href="https://github.com/migpovrap/fox-ui"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className={styles.navLink}>
          <FaGithub size={16} />
          <span className={styles.navActionLabel}>GitHub</span>
        </a>
        <a
          href="https://www.npmjs.com/package/@migpovrap/fox-ui"
          target="_blank"
          rel="noreferrer"
          aria-label="npm"
          className={styles.navLink}>
          <FaNpm size={20} />
          <span className={styles.navActionLabel}>npm</span>
        </a>
      </Navbar.Actions>
    </Navbar>
  );
}

const FEATURE_ICONS = [FaReact, FiLayers, FiGlobe, FiTable] as const;

export function FeaturesBento({
  features,
}: {
  features: { title: string; description: string }[];
}) {
  return (
    <BentoGrid gap="md">
      {features.map(({ title, description }, index) => {
        const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
        return (
          <BentoGrid.Item
            key={title}
            title={title}
            description={description}
            imageFit="contain"
            imageBackground="var(--ui-primary-subtle)"
            image={
              <div className={styles.bentoIconWrap}>
                <Icon size={52} />
              </div>
            }
          />
        );
      })}
    </BentoGrid>
  );
}

export function ShowcaseCarousel() {
  return (
    <Carousel
      slidesPerView={1}
      showArrows="auto"
      showDots={false}
      labels={{
        previous: "Previous project",
        next: "Next project",
        pagination: "Showcase projects",
      }}>
      <Carousel.FeatureCard
        imageClassName={styles.showcaseMedia}
        title="NEIIST Website"
        description="The complete NEIIST web application — member & mandate management, analytics dashboards, shop, and admin workflows — is built with @migpovrap/fox-ui."
        image={
          <img
            src="https://neiist.tecnico.ulisboa.pt/pt/opengraph-image"
            alt="NEIIST Website OpenGraph Preview"
            className={styles.showcaseImg}
          />
        }
        actions={
          <a href="https://neiist.tecnico.ulisboa.pt" target="_blank" rel="noreferrer">
            <Button variant="solid" color="primary" size="sm">
              Visit NEIIST
              <ExternalLink size={14} />
            </Button>
          </a>
        }
      />
    </Carousel>
  );
}

export function HeroInstallPill() {
  return (
    <CopyButton.Field
      value="pnpm add @migpovrap/fox-ui"
      prefix="$"
      copyLabel="Copy install command"
      size="sm"
    />
  );
}

interface MemberRow {
  id: string;
  name: string;
  email: string;
  region: "North" | "South" | "Remote";
  plan: string;
  date: string;
  status: "active" | "pending" | "cancelled";
  total: number;
}

interface ConfirmState {
  title: string;
  message: string;
  confirmLabel: string;
  isDestructive?: boolean;
  onConfirm: () => void;
}

const REGIONS: MemberRow["region"][] = ["North", "South", "Remote"];
const PLANS = [
  "Pro Plan (Team)",
  "Pro Plan (Enterprise)",
  "Starter Plan (Basic)",
  "Starter Plan (Plus)",
];
const DEPARTMENTS = ["Engineering", "Design", "Operations"];
const ROLES = ["Lead", "Member", "Admin"];

const INITIAL_MEMBERS: MemberRow[] = [
  {
    id: "1",
    name: "John Doe",
    email: "costa@example.com",
    region: "North",
    plan: "Pro Plan (Team)",
    date: "2026-05-18",
    status: "active",
    total: 45,
  },
  {
    id: "2",
    name: "Jane Doe",
    email: "silva@example.com",
    region: "South",
    plan: "Starter Plan (Basic)",
    date: "2026-05-19",
    status: "pending",
    total: 20,
  },
  {
    id: "3",
    name: "John Smith",
    email: "martins@example.com",
    region: "Remote",
    plan: "Pro Plan (Enterprise)",
    date: "2026-05-20",
    status: "active",
    total: 120,
  },
  {
    id: "4",
    name: "Jane Smith",
    email: "raposo@example.com",
    region: "North",
    plan: "Starter Plan (Plus)",
    date: "2026-05-22",
    status: "cancelled",
    total: 35,
  },
];

const STATUS_BADGE: Record<MemberRow["status"], "success" | "warning" | "danger"> = {
  active: "success",
  pending: "warning",
  cancelled: "danger",
};

const DATA_TABLE_LABELS: DataTableLabels = {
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
};

const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const toOptions = (values: readonly string[]) => values.map((value) => ({ value, label: value }));

function runSimulatedAction(
  loadingMessage: string,
  onComplete: () => void,
  successMessage: string,
  description?: string
) {
  const toastId = Alert.loading(loadingMessage, { closeLabel: "Close" });
  setTimeout(() => {
    Alert.dismiss(toastId);
    onComplete();
    Alert.success(successMessage, { description, closeLabel: "Close" });
  }, 600);
}

export function Showcase() {
  const [members, setMembers] = useState<MemberRow[]>(INITIAL_MEMBERS);
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState<DataTableFilterValues>({});
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const [detailMember, setDetailMember] = useState<MemberRow | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);

  const [newMember, setNewMember] = useState<{
    name: string;
    email: string;
    region: MemberRow["region"];
    plan: string;
    startDate: Date | undefined;
  }>({
    name: "",
    email: "",
    region: "North",
    plan: PLANS[0],
    startDate: new Date("2026-05-25"),
  });

  const [roleForm, setRoleForm] = useState({
    memberId: INITIAL_MEMBERS[0].id,
    dept: DEPARTMENTS[0],
    role: ROLES[0],
  });

  const openAssignRoleFor = (member: MemberRow) => {
    setRoleForm((prev) => ({ ...prev, memberId: member.id }));
    setAssignModalOpen(true);
  };

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const regionFilter = filterValues.categories?.region ?? [];
    const planFilter = filterValues.categories?.plan ?? [];
    const statusFilter = filterValues.categories?.status ?? [];
    const dateRange = filterValues.dateRange;

    const list = members.filter((member) => {
      if (normalizedQuery) {
        const hit =
          member.name.toLowerCase().includes(normalizedQuery) ||
          member.email.toLowerCase().includes(normalizedQuery) ||
          member.plan.toLowerCase().includes(normalizedQuery) ||
          member.region.toLowerCase().includes(normalizedQuery);
        if (!hit) return false;
      }
      if (regionFilter.length > 0 && !regionFilter.includes(member.region)) return false;
      if (planFilter.length > 0 && !planFilter.includes(member.plan)) return false;
      if (statusFilter.length > 0 && !statusFilter.includes(member.status)) return false;
      if (dateRange?.start && new Date(member.date) < dateRange.start) return false;
      if (dateRange?.end && new Date(member.date) > dateRange.end) return false;
      return true;
    });

    return [...list].sort((first, second) => {
      if (sortField === "total") {
        return sortDirection === "asc" ? first.total - second.total : second.total - first.total;
      }
      const cmp = String(first[sortField as keyof MemberRow] ?? "").localeCompare(
        String(second[sortField as keyof MemberRow] ?? "")
      );
      return sortDirection === "asc" ? cmp : -cmp;
    });
  }, [members, query, filterValues, sortField, sortDirection]);

  const handleAddMember = (event: React.FormEvent) => {
    event.preventDefault();
    const name = newMember.name.trim();
    const email = newMember.email.trim();
    if (!name || !email) return;

    setAddModalOpen(false);
    const { region, plan, startDate } = newMember;
    const total = plan.includes("Enterprise") ? 120 : plan.includes("Team") ? 45 : 20;

    runSimulatedAction(
      `Adding ${name}...`,
      () => {
        setMembers((prev) => [
          {
            id: String(Date.now()),
            name,
            email,
            region,
            plan,
            date: (startDate ?? new Date()).toISOString().slice(0, 10),
            status: "active",
            total,
          },
          ...prev,
        ]);
        setNewMember((prev) => ({ ...prev, name: "", email: "" }));
      },
      `${name} added`
    );
  };

  const columns: ColumnDef<MemberRow>[] = [
    {
      id: "name",
      header: "Name",
      sortable: true,
      isCardHeader: true,
      cell: (row) => (
        <Stack direction="row" align="center" gap="sm">
          <Avatar size="sm" fallback={initialsOf(row.name)} />
          <div>
            <Text size="sm">{row.name}</Text>
            <Text size="sm" variant="muted">
              {row.email}
            </Text>
          </div>
        </Stack>
      ),
    },
    {
      id: "region",
      header: "Region",
      sortable: true,
      filter: { type: "multi-select", title: "Filter Region", options: REGIONS },
      cell: (row) => row.region,
    },
    {
      id: "plan",
      header: "Plan",
      filter: {
        type: "cascade",
        title: "Filter Plan",
        options: [
          {
            id: "pro",
            label: "Pro Plan",
            children: toOptions(["Pro Plan (Team)", "Pro Plan (Enterprise)"]).map((option) => ({
              id: option.value,
              label: option.label,
            })),
          },
          {
            id: "starter",
            label: "Starter Plan",
            children: toOptions(["Starter Plan (Basic)", "Starter Plan (Plus)"]).map((option) => ({
              id: option.value,
              label: option.label,
            })),
          },
        ],
      },
      cell: (row) => row.plan,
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
        options: ["active", "pending", "cancelled"],
      },
      cell: (row) => (
        <Badge variant={STATUS_BADGE[row.status]} size="sm">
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
    <div className={styles.windowFrame}>
      <div className={styles.windowBar}>
        <Stack direction="row" align="center" gap="sm">
          <span className={`${styles.dot} ${styles.dotDanger}`} />
          <span className={`${styles.dot} ${styles.dotWarning}`} />
          <span className={`${styles.dot} ${styles.dotSuccess}`} />
        </Stack>
        <span className={styles.windowTitle}>Workspace Demo</span>
        <div className={styles.windowSpacer} />
      </div>

      <div className={styles.windowBody}>
        <Stack gap="md">
          <Stack direction="row" align="center" gap="sm" wrap>
            <div className={styles.searchWrap}>
              <SearchInput
                value={query}
                onChange={setQuery}
                placeholder="Search name, email, region, or plan..."
                clearLabel="Clear search"
              />
            </div>
            <Button size="sm" variant="solid" color="primary" onClick={() => setAddModalOpen(true)}>
              <Plus size={15} />
              Add Member
            </Button>
          </Stack>

          <DataTable<MemberRow>
            data={filteredAndSorted}
            columns={columns}
            locale={enUS}
            responsive="cards"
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
                onClick={() =>
                  setConfirmState({
                    title: "Delete Selected Records",
                    message: `Are you sure you want to remove ${selectedIds.size} selected record(s)?`,
                    confirmLabel: "Delete",
                    isDestructive: true,
                    onConfirm: () => {
                      const count = selectedIds.size;
                      setConfirmState(null);
                      runSimulatedAction(
                        `Removing ${count} record(s)...`,
                        () => {
                          setMembers((prev) =>
                            prev.filter((member) => !selectedIds.has(member.id))
                          );
                          setSelectedIds(new Set());
                        },
                        `${count} record(s) removed`
                      );
                    },
                  })
                }>
                <Trash2 size={14} />
                Remove Selected
              </Button>
            }
            rowActions={[
              {
                id: "view",
                label: "View details",
                icon: <Eye size={14} />,
                onClick: setDetailMember,
              },
              {
                id: "assign",
                label: "Edit Role",
                icon: <Pencil size={14} />,
                onClick: openAssignRoleFor,
              },
              {
                id: "delete",
                label: "Delete",
                icon: <Trash2 size={14} />,
                variant: "danger",
                dividerBefore: true,
                onClick: (row) =>
                  setConfirmState({
                    title: "Delete Record",
                    message: `Are you sure you want to remove ${row.name} (${row.plan})?`,
                    confirmLabel: "Delete",
                    isDestructive: true,
                    onConfirm: () => {
                      setConfirmState(null);
                      runSimulatedAction(
                        `Removing ${row.name}...`,
                        () => {
                          setMembers((prev) => prev.filter((member) => member.id !== row.id));
                          setSelectedIds((prev) => {
                            const next = new Set(prev);
                            next.delete(row.id);
                            return next;
                          });
                        },
                        `${row.name} removed`,
                        "Workspace record updated."
                      );
                    },
                  }),
              },
            ]}
            labels={DATA_TABLE_LABELS}
          />
        </Stack>
      </div>

      <Modal
        open={Boolean(detailMember)}
        onClose={() => setDetailMember(null)}
        title="Member Details"
        closeLabel="Close modal"
        size="md">
        {detailMember && (
          <>
            <Modal.Body>
              <Stack gap="md">
                <Stack direction="row" align="center" gap="sm">
                  <Avatar size="lg" fallback={initialsOf(detailMember.name)} />
                  <div>
                    <Text>{detailMember.name}</Text>
                    <Text size="sm" variant="muted">
                      {detailMember.email}
                    </Text>
                  </div>
                </Stack>
                <div className={`${styles.twoCol} ${styles.detailBox}`}>
                  <div>
                    <div className={styles.detailLabel}>Region &amp; Plan</div>
                    <div className={styles.detailValue}>
                      {detailMember.region} · {detailMember.plan}
                    </div>
                  </div>
                  <div>
                    <div className={styles.detailLabel}>Billing Total</div>
                    <div className={styles.detailValue}>
                      ${detailMember.total} · {detailMember.status}
                    </div>
                  </div>
                </div>
              </Stack>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="outline" color="neutral" onClick={() => setDetailMember(null)}>
                Close
              </Button>
              <Button
                variant="solid"
                color="primary"
                onClick={() => {
                  const target = detailMember;
                  setDetailMember(null);
                  openAssignRoleFor(target);
                }}>
                Edit Role
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>

      <Modal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title="Edit Role"
        subtitle="Update a member's role and team"
        closeLabel="Close modal"
        size="md">
        <Modal.Body>
          <Stack gap="md">
            <Select
              label="Member"
              value={roleForm.memberId}
              onChange={(memberId) => setRoleForm((prev) => ({ ...prev, memberId }))}
              closeLabel="Close"
              options={members.map((member) => ({
                value: member.id,
                label: `${member.name} (${member.email})`,
              }))}
            />
            <Select
              label="Department"
              value={roleForm.dept}
              onChange={(dept) => setRoleForm((prev) => ({ ...prev, dept }))}
              closeLabel="Close"
              options={toOptions(DEPARTMENTS)}
            />
            <Select
              label="Role"
              value={roleForm.role}
              onChange={(role) => setRoleForm((prev) => ({ ...prev, role }))}
              closeLabel="Close"
              options={toOptions(ROLES)}
            />
          </Stack>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="ghost" color="primary" onClick={() => setAssignModalOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="solid"
            color="primary"
            onClick={() =>
              setConfirmState({
                title: "Save Changes",
                message: "Are you sure you want to save these changes?",
                confirmLabel: "Save",
                onConfirm: () => {
                  setConfirmState(null);
                  setAssignModalOpen(false);
                  const target = members.find((member) => member.id === roleForm.memberId);
                  runSimulatedAction(
                    "Saving role assignment...",
                    () => {},
                    "Role assignment saved",
                    target
                      ? `${target.name} assigned ${roleForm.role} in ${roleForm.dept}.`
                      : undefined
                  );
                },
              })
            }>
            Save Assignment
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Member"
        closeLabel="Close modal"
        size="md">
        <form onSubmit={handleAddMember}>
          <Modal.Body>
            <Stack gap="md">
              <Input
                label="Name"
                placeholder="e.g. John Doe"
                value={newMember.name}
                onChange={(event) =>
                  setNewMember((prev) => ({ ...prev, name: event.target.value }))
                }
                required
                requiredMessage="Please enter a name"
              />
              <Input
                type="email"
                label="Email"
                placeholder="e.g. john@example.com"
                value={newMember.email}
                onChange={(event) =>
                  setNewMember((prev) => ({ ...prev, email: event.target.value }))
                }
                required
                requiredMessage="Please enter an email"
              />
              <div className={styles.twoCol}>
                <Select
                  label="Region"
                  value={newMember.region}
                  onChange={(val) =>
                    setNewMember((prev) => ({ ...prev, region: val as MemberRow["region"] }))
                  }
                  closeLabel="Close"
                  options={toOptions(REGIONS)}
                />
                <Select
                  label="Plan"
                  value={newMember.plan}
                  onChange={(plan) => setNewMember((prev) => ({ ...prev, plan }))}
                  closeLabel="Close"
                  options={toOptions(PLANS)}
                />
              </div>
              <DateInput
                value={newMember.startDate}
                onChange={(startDate) => setNewMember((prev) => ({ ...prev, startDate }))}
                locale={enUS}
                mobileDrawerTitle="Start Date"
                closeLabel="Close"
              />
            </Stack>
          </Modal.Body>
          <Modal.Footer>
            <Button
              type="button"
              variant="outline"
              color="neutral"
              onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="solid" color="primary">
              Add Member
            </Button>
          </Modal.Footer>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(confirmState)}
        onCancel={() => setConfirmState(null)}
        onConfirm={() => confirmState?.onConfirm()}
        isDestructive={confirmState?.isDestructive}
        title={confirmState?.title ?? ""}
        message={confirmState?.message ?? ""}
        confirmLabel={confirmState?.confirmLabel ?? "Confirm"}
        cancelLabel="Cancel"
        closeLabel="Close"
      />

      <Toaster position="bottom-right" />
    </div>
  );
}
