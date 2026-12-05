import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Badge, Stack, type BadgeVariant } from "@miguelraposo/fox-ui";

const BADGES: Array<{
  variant: BadgeVariant;
  label: string;
  removable?: boolean;
}> = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "success", label: "Success" },
  { variant: "warning", label: "Warning" },
  { variant: "danger", label: "Danger" },
  { variant: "info", label: "Info" },
  { variant: "neutral", label: "Neutral" },
  { variant: "outline", label: "Outline" },
  { variant: "primary", label: "Removable", removable: true },
];

export default function BadgeDemo() {
  return (
    <>
      <PageHeader title="Badge" description="Semantic status and label badges." />

      <DemoCard
        title="Variants"
        code={`<Badge variant="primary">Primary</Badge>\n<Badge variant="info">Info</Badge>\n<Badge variant="primary" removable removeLabel="Remove">Removable</Badge>`}>
        <Stack gap="md" direction="row" wrap>
          {BADGES.map(({ variant, label, removable }) =>
            removable ? (
              <Badge key={label} variant={variant} removable removeLabel="Remove badge">
                {label}
              </Badge>
            ) : (
              <Badge key={label} variant={variant}>
                {label}
              </Badge>
            )
          )}
        </Stack>
      </DemoCard>
    </>
  );
}
