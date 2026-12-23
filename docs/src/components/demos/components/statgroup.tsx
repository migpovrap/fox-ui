import { StatGroup } from "@migpovrap/fox-ui";
import { FiActivity, FiClock, FiUsers } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "statgroup",
  title: "StatGroup",
  controls: [
    {
      name: "columns",
      label: "Columns",
      type: "select",
      options: [
        { value: "2", label: "2 Cols" },
        { value: "3", label: "3 Cols" },
        { value: "4", label: "4 Cols" },
      ],
      defaultValue: "4",
    },
    {
      name: "variant",
      label: "Variant",
      type: "select",
      options: ["plain", "accented"],
      defaultValue: "accented",
    },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 780 }}>
      <StatGroup
        columns={Number(props.columns) as 2 | 3 | 4}
        variant={props.variant as "plain" | "accented"}
        items={[
          {
            id: "uptime",
            label: "System Uptime",
            value: "99.98%",
            note: "+0.04% vs last month",
            color: "var(--ui-success)",
            featured: true,
          },
          {
            id: "requests",
            label: "Requests / min",
            value: "14,280",
            note: "Peak 19,400",
            icon: <FiActivity size={14} />,
            color: "var(--ui-primary)",
          },
          {
            id: "latency",
            label: "Median Latency",
            value: "42 ms",
            note: "p95 at 118 ms",
            icon: <FiClock size={14} />,
            color: "var(--ui-warning)",
          },
          {
            id: "users",
            label: "Active Sessions",
            value: "1,842",
            note: "Across 3 regions",
            icon: <FiUsers size={14} />,
            color: "var(--ui-info)",
          },
        ]}
      />
    </div>
  ),
  formatCode: (props) =>
    `import { StatGroup } from "@migpovrap/fox-ui";\n\n<StatGroup columns={${props.columns}} variant="${props.variant}" items={items} />`,
};
