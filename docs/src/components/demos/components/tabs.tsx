"use client";

import { useState } from "react";
import { Avatar, Badge, Stack, StatGroup, Tabs, Text, ToggleSwitch } from "@migpovrap/fox-ui";
import { FiLayers, FiSettings, FiUsers } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

function TabsPreview({
  align,
  size,
  fullWidth,
}: {
  align: "start" | "center" | "end";
  size: "sm" | "md" | "lg";
  fullWidth: boolean;
}) {
  const [tab, setTab] = useState("overview");
  const [autoSync, setAutoSync] = useState(true);

  return (
    <div style={{ width: "100%", maxWidth: 640 }}>
      <Tabs
        value={tab}
        onChange={setTab}
        align={align}
        size={size}
        fullWidth={fullWidth}
        tabs={[
          {
            id: "overview",
            name: "Overview",
            icon: <FiLayers size={16} />,
            content: (
              <StatGroup
                variant="accented"
                columns={3}
                items={[
                  {
                    id: "components",
                    label: "Primitives",
                    value: "55",
                    color: "var(--ui-primary)",
                    featured: true,
                  },
                  { id: "tokens", label: "CSS Tokens", value: "42", color: "var(--ui-info)" },
                  { id: "status", label: "Build", value: "Passing", color: "var(--ui-success)" },
                ]}
              />
            ),
          },
          {
            id: "members",
            name: "Members",
            icon: <FiUsers size={16} />,
            content: (
              <Stack gap="sm">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar size="sm" fallback="JD" />
                    <div>
                      <Text size="sm" style={{ margin: 0, fontWeight: 600 }}>
                        John Doe
                      </Text>
                      <Text size="sm" variant="muted" style={{ margin: 0 }}>
                        Maintainer
                      </Text>
                    </div>
                  </div>
                  <Badge variant="primary" size="sm">
                    Admin
                  </Badge>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar size="sm" fallback="JN" />
                    <div>
                      <Text size="sm" style={{ margin: 0, fontWeight: 600 }}>
                        Jane Doe
                      </Text>
                      <Text size="sm" variant="muted" style={{ margin: 0 }}>
                        Contributor
                      </Text>
                    </div>
                  </div>
                  <Badge variant="neutral" size="sm">
                    Member
                  </Badge>
                </div>
              </Stack>
            ),
          },
          {
            id: "settings",
            name: "Settings",
            icon: <FiSettings size={16} />,
            content: (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}>
                <div>
                  <Text size="sm" style={{ margin: 0, fontWeight: 600 }}>
                    Automatic Sync
                  </Text>
                  <Text size="sm" variant="muted" style={{ margin: 0 }}>
                    Keep theme tokens synchronized across packages.
                  </Text>
                </div>
                <ToggleSwitch checked={autoSync} onChange={setAutoSync} size="sm" />
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "tabs",
  title: "Tabs",
  controls: [
    {
      name: "align",
      label: "Align",
      type: "select",
      options: ["start", "center", "end"],
      defaultValue: "start",
    },
    {
      name: "size",
      label: "Size",
      type: "select",
      options: ["sm", "md", "lg"],
      defaultValue: "md",
    },
    { name: "fullWidth", label: "Full Width", type: "boolean", defaultValue: false },
  ],
  render: (props) => (
    <TabsPreview
      align={props.align as "start" | "center" | "end"}
      size={props.size as "sm" | "md" | "lg"}
      fullWidth={Boolean(props.fullWidth)}
    />
  ),
  formatCode: (props) =>
    `import { Tabs } from "@migpovrap/fox-ui";\n\n<Tabs align="${props.align}" size="${props.size}"${
      props.fullWidth ? " fullWidth" : ""
    } tabs={tabs} />`,
};
