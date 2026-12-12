import { DemoPage } from "../components/DemoPage";
import { EmptyState, Button } from "@migpovrap/fox-ui";

export default function EmptyStateDemo() {
  return (
    <DemoPage
      title="EmptyState"
      description="Documentation and examples for the EmptyState component.">
      <DemoPage.Card title="Basic">
        <EmptyState
          title="No Data Available"
          description="Try adjusting your filters or creating a new entry."
          action={<Button variant="primary">Create Entry</Button>}
        />
      </DemoPage.Card>
    </DemoPage>
  );
}
