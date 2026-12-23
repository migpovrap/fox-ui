"use client";

import React, { useState } from "react";
import { Button, PageIndicator } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function PageIndicatorPreview({ count }: { count: number }) {
  const [active, setActive] = useState(0);
  const clamped = Math.min(active, count - 1);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Button
        size="sm"
        variant="outline"
        color="neutral"
        disabled={clamped === 0}
        onClick={() => setActive(Math.max(0, clamped - 1))}>
        Previous
      </Button>
      <PageIndicator
        count={count}
        activeIndex={clamped}
        onSelect={setActive}
        labels={{
          navigation: "Page indicator",
          page: (index: number) => `Page ${index + 1}`,
        }}
      />
      <Button
        size="sm"
        variant="outline"
        color="neutral"
        disabled={clamped >= count - 1}
        onClick={() => setActive(Math.min(count - 1, clamped + 1))}>
        Next
      </Button>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "pageindicator",
  title: "PageIndicator",
  controls: [
    { name: "count", label: "Page Count", type: "number", defaultValue: 5, min: 2, max: 10 },
  ],
  render: (props) => <PageIndicatorPreview count={Number(props.count || 5)} />,
  formatCode: (props) =>
    `import { PageIndicator } from "@migpovrap/fox-ui";\n\n<PageIndicator count={${props.count}} activeIndex={active} onSelect={setActive} labels={labels} />`,
};
