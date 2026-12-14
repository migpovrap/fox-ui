import { DemoPage } from "../components/DemoPage";
import { BarList, Card, ColourSwatch } from "@migpovrap/fox-ui";

export function BarListDemo() {
  return (
    <DemoPage
      title="BarList"
      description="Horizontal proportional bar list supporting single or stacked primary and secondary series.">
      <DemoPage.Card
        title="Traffic by Region (Stacked)"
        description="Displays confirmed and pending values with leading swatches and notes.">
        <Card>
          <Card.Header title="Regional Breakdown" />
          <Card.Body>
            <BarList
              data={[
                {
                  id: "eu",
                  label: "Europe West",
                  leading: <ColourSwatch colour="#ea580c" size="sm" ariaLabel="Europe West" />,
                  value: 420,
                  secondaryValue: 65,
                  caption: "61% of total",
                  secondaryCaption: "65 pending",
                },
                {
                  id: "na",
                  label: "North America",
                  leading: <ColourSwatch colour="#10b981" size="sm" ariaLabel="North America" />,
                  value: 240,
                  secondaryValue: 20,
                  caption: "33% of total",
                  secondaryCaption: "20 pending",
                  color: "var(--ui-success)",
                },
                {
                  id: "ap",
                  label: "Asia Pacific",
                  leading: <ColourSwatch colour="#eab308" size="sm" ariaLabel="Asia Pacific" />,
                  value: 48,
                  caption: "6% of total",
                  note: "Includes edge cache hits",
                  color: "var(--ui-warning)",
                },
              ]}
            />
          </Card.Body>
        </Card>
      </DemoPage.Card>
    </DemoPage>
  );
}
