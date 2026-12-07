import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Accordion } from "@miguelraposo/fox-ui";

interface AccordionItemData {
  value: string;
  trigger: string;
  content: string;
}

const SINGLE_ACCORDION_ITEMS: AccordionItemData[] = [
  {
    value: "item-1",
    trigger: "What is Fox UI?",
    content:
      "Fox UI is a standalone React 19 component library built with CSS Modules and CSS custom properties.",
  },
  {
    value: "item-2",
    trigger: "How do I customize the theme?",
    content:
      "Override any --ui-* CSS variable in your unlayered globals.css — @layer ui guarantees your overrides win.",
  },
  {
    value: "item-3",
    trigger: "Does it support React Server Components?",
    content:
      "Yes. Pure presentational primitives emit zero 'use client' directives so they render directly on the server.",
  },
];

const MULTIPLE_ACCORDION_ITEMS: AccordionItemData[] = [
  {
    value: "m-1",
    trigger: "Accessible Keyboard Navigation",
    content:
      "Built on native details/summary semantics with smooth CSS Grid row height transitions.",
  },
  {
    value: "m-2",
    trigger: "Zero Runtime CSS-in-JS",
    content:
      "Styles are compiled to static CSS Modules wrapped in @layer ui for predictable cascade order.",
  },
];

export const AccordionDemo = () => {
  return (
    <>
      <PageHeader
        title="Accordion"
        description="Documentation and examples for the Accordion component."
      />

      <DemoCard
        title="Single Accordion"
        description="Only one panel can be open at a time with smooth CSS Grid row transition.">
        <Accordion type="single" defaultValue="item-1">
          {SINGLE_ACCORDION_ITEMS.map(({ value, trigger, content }) => (
            <Accordion.Item key={value} value={value}>
              <Accordion.Trigger>{trigger}</Accordion.Trigger>
              <Accordion.Content>{content}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>
      </DemoCard>

      <DemoCard
        title="Multiple Accordion"
        description="Allows multiple sections to be expanded concurrently.">
        <Accordion type="multiple" defaultValue={["m-1", "m-2"]}>
          {MULTIPLE_ACCORDION_ITEMS.map(({ value, trigger, content }) => (
            <Accordion.Item key={value} value={value}>
              <Accordion.Trigger>{trigger}</Accordion.Trigger>
              <Accordion.Content>{content}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>
      </DemoCard>
    </>
  );
};
