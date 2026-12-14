import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { BarChart, Card, Stack, Text, type BarChartItem } from "@migpovrap/fox-ui";

const WEEKLY_DATA: BarChartItem[] = [
  { id: "mon", label: "Mon", value: 24, secondaryValue: 6, ariaLabel: "Monday: 30" },
  { id: "tue", label: "Tue", value: 41, secondaryValue: 9, ariaLabel: "Tuesday: 50" },
  { id: "wed", label: "Wed", value: 35, secondaryValue: 5, ariaLabel: "Wednesday: 40" },
  { id: "thu", label: "Thu", value: 52, secondaryValue: 8, ariaLabel: "Thursday: 60" },
  { id: "fri", label: "Fri", value: 48, secondaryValue: 12, ariaLabel: "Friday: 60" },
  { id: "sat", label: "Sat", value: 18, secondaryValue: 4, ariaLabel: "Saturday: 22" },
  { id: "sun", label: "Sun", value: 12, secondaryValue: 2, ariaLabel: "Sunday: 14" },
];

export function BarChartDemo() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const focusedBar = WEEKLY_DATA.find((bar) => bar.id === (activeId ?? selectedId));

  return (
    <DemoPage
      title="BarChart"
      description="Interactive vertical stacked bar chart with optional hover inspection and click-to-filter.">
      <DemoPage.Card
        title="Weekly Activity (Hover & Click to Filter)"
        description="Hover to inspect a day or click a bar to toggle selection.">
        <Stack gap="md">
          <Card>
            <Card.Header
              title="Daily Throughput"
              description={focusedBar ? focusedBar.ariaLabel : "Peak day: Thursday & Friday (60)"}
            />
            <Card.Body>
              <BarChart
                data={WEEKLY_DATA}
                activeId={activeId}
                onActiveChange={setActiveId}
                selectedId={selectedId}
                onSelect={(bar) => setSelectedId((prev) => (prev === bar.id ? null : bar.id))}
              />
            </Card.Body>
          </Card>
          <Text>
            {selectedId ? `Filtered by: ${selectedId}` : "No day filter selected (click a bar)."}
          </Text>
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
