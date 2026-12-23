import { Field, Input } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "field",
  title: "Field",
  controls: [
    { name: "label", label: "Label", type: "text", defaultValue: "Username" },
    {
      name: "description",
      label: "Description",
      type: "text",
      defaultValue: "Public handle shown on your profile.",
    },
    { name: "error", label: "Error", type: "text", defaultValue: "" },
    { name: "required", label: "Required", type: "boolean", defaultValue: true },
  ],
  render: (props) => (
    <div style={{ width: "100%", maxWidth: 340 }}>
      <Field
        label={String(props.label)}
        description={props.description ? String(props.description) : undefined}
        error={props.error ? String(props.error) : undefined}
        required={Boolean(props.required)}>
        <Input placeholder="@miguel" />
      </Field>
    </div>
  ),
  formatCode: (props) =>
    `import { Field, Input } from "@migpovrap/fox-ui";\n\n<Field label="${props.label}"${
      props.description ? ` description="${props.description}"` : ""
    }${props.error ? ` error="${props.error}"` : ""}${props.required ? " required" : ""}>\n  <Input placeholder="@miguel" />\n</Field>`,
};
