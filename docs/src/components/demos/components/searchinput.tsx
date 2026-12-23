"use client";

import { useState } from "react";
import { SearchInput } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

function SearchInputPreview({ placeholder }: { placeholder: string }) {
  const [query, setQuery] = useState("");
  return (
    <div style={{ width: "100%", maxWidth: 340 }}>
      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder={placeholder}
        clearLabel="Clear search"
      />
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "searchinput",
  title: "SearchInput",
  controls: [
    {
      name: "placeholder",
      label: "Placeholder",
      type: "text",
      defaultValue: "Search components...",
    },
  ],
  render: (props) => <SearchInputPreview placeholder={String(props.placeholder)} />,
  formatCode: (props) =>
    `import { SearchInput } from "@migpovrap/fox-ui";\n\n<SearchInput value={query} onChange={setQuery} placeholder="${props.placeholder}" clearLabel="Clear" />`,
};
