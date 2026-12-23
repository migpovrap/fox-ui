import { SegmentedBar } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "segmentedbar",
  title: "SegmentedBar",
  controls: [
    { name: "size", label: "Size", type: "select", options: ["sm", "md"], defaultValue: "md" },
    { name: "showLegend", label: "Show Legend", type: "boolean", defaultValue: true },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 640 }}>
      <SegmentedBar
        title="Cloud Storage Breakdown"
        subtitle="128 GB total capacity"
        aria-label="Storage allocation"
        size={props.size as "sm" | "md"}
        showLegend={Boolean(props.showLegend)}
        data={[
          {
            id: "media",
            label: "Media",
            value: 54,
            formattedValue: "54 GB",
            shareLabel: "42%",
            color: "var(--ui-primary)",
          },
          {
            id: "backups",
            label: "Backups",
            value: 32,
            formattedValue: "32 GB",
            shareLabel: "25%",
            color: "var(--ui-success)",
          },
          {
            id: "logs",
            label: "Logs",
            value: 18,
            formattedValue: "18 GB",
            shareLabel: "14%",
            color: "var(--ui-warning)",
          },
          {
            id: "free",
            label: "Available",
            value: 24,
            formattedValue: "24 GB",
            shareLabel: "19%",
            color: "var(--ui-neutral)",
          },
        ]}
      />
    </div>
  ),
  formatCode: (props) =>
    `import { SegmentedBar } from "@migpovrap/fox-ui";\n\n<SegmentedBar size="${props.size}" showLegend={${props.showLegend}} data={data} />`,
};
