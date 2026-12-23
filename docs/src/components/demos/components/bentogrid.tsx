import { BentoGrid, Button, Stack } from "@migpovrap/fox-ui";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "bentogrid",
  title: "BentoGrid",
  controls: [
    {
      name: "mode",
      label: "Mode",
      type: "select",
      options: ["reveal", "swap"],
      defaultValue: "swap",
    },
    { name: "gap", label: "Gap", type: "select", options: ["sm", "md", "lg"], defaultValue: "md" },
    { name: "limitItems", label: "Limit Initial (4)", type: "boolean", defaultValue: true },
  ],
  render: (props) => {
    const mode = (props.mode as "reveal" | "swap") ?? "swap";
    const gap = (props.gap as "sm" | "md" | "lg") ?? "md";
    const limit = Boolean(props.limitItems);
    const gridProps = limit
      ? { gap, mode, initialCount: 4 as const, moreLabel: "Show more", lessLabel: "Show less" }
      : { gap, mode };

    return (
      <div style={{ width: "100%", maxWidth: 820 }}>
        <BentoGrid {...gridProps}>
          <BentoGrid.Item
            id="bento-analytics"
            title="Real-Time Analytics"
            description="Track latency, throughput, and conversion funnels across every deployment."
            imageBackground="var(--ui-primary-subtle)"
            actions={
              <Stack direction="row" gap="sm">
                <Button size="sm" variant="solid" color="primary">
                  Explore
                </Button>
                <Button size="sm" variant="outline" color="primary">
                  Docs
                </Button>
              </Stack>
            }
          />
          <BentoGrid.Item
            id="bento-components"
            title="Modular Components"
            description="Tree-shakeable React 19 primitives with zero runtime CSS-in-JS."
            imageBackground="rgba(37, 99, 235, 0.08)"
            actions={
              <Button size="sm" variant="outline" color="neutral">
                Browse
              </Button>
            }
          />
          <BentoGrid.Item
            id="bento-i18n"
            title="Compile-Time i18n"
            description="Explicit label props and date-fns locales caught by TypeScript."
            imageBackground="rgba(16, 185, 129, 0.08)"
          />
          <BentoGrid.Item
            id="bento-workflows"
            title="Declarative Workflows"
            description="Controlled DataTable, column filters, modals, and toast alerts working together."
            imageBackground="var(--ui-secondary-light)"
            actions={
              <Button size="sm" variant="outline" color="primary">
                View Demo
              </Button>
            }
          />
          <BentoGrid.Item
            id="bento-design"
            title="Design Tokens"
            description="Override --ui-* CSS custom properties with @layer ui precedence."
            imageBackground="rgba(234, 179, 8, 0.1)"
          />
          <BentoGrid.Item
            id="bento-a11y"
            title="Accessible Primitives"
            description="Keyboard navigation, focus traps, and ARIA roles built in."
            imageBackground="rgba(100, 116, 139, 0.1)"
          />
        </BentoGrid>
      </div>
    );
  },
  formatCode: (props) =>
    `import { BentoGrid, Button } from "@migpovrap/fox-ui";\n\n<BentoGrid mode="${props.mode}" gap="${props.gap}"${
      props.limitItems ? ' initialCount={4} moreLabel="Show more" lessLabel="Show less"' : ""
    }>\n  <BentoGrid.Item\n    title="Real-Time Analytics"\n    description="Track latency, throughput, and conversion funnels..."\n    actions={<Button size="sm">Explore</Button>}\n  />\n  <BentoGrid.Item title="Modular Components" description="Tree-shakeable React 19 primitives..." />\n</BentoGrid>`,
};
