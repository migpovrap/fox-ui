import { ProfileCard, DetailCard, Badge, DropdownMenu, Button, Stack } from "@miguelraposo/fox-ui";
import { FiEdit, FiMail, FiMoreHorizontal, FiShare2 } from "react-icons/fi";
import { DemoCard } from "../components/DemoCard";
import { PageHeader } from "../components/PageHeader";
import { PropsTable } from "../components/PropsTable";

function GeometricArtwork({ from, to, initials }: { from: string; to: string; initials: string }) {
  return (
    <svg viewBox="0 0 240 266" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`grad-${initials}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="240" height="266" fill={`url(#grad-${initials})`} />
      <circle cx="190" cy="56" r="54" fill="rgba(255,255,255,0.12)" />
      <circle cx="48" cy="220" r="68" fill="rgba(255,255,255,0.1)" />
      <text
        x="120"
        y="148"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="64"
        fontWeight="600"
        fontFamily="inherit">
        {initials}
      </text>
    </svg>
  );
}

export function ProfileCardDemo() {
  return (
    <Stack gap="lg">
      <PageHeader
        title="ProfileCard & DetailCard"
        description="Domain-agnostic profile card primitive with image-agnostic ReactNode support and hover overlay slots."
      />

      <DemoCard
        title="ProfileCard"
        description="Pass any ReactNode (such as <img>, <svg>, or next/image) to image, plus optional overlayActions and overlayCaption."
        code={`<ProfileCard
  title="Alice Silva"
  subtitle="Product Designer"
  image={<svg aria-hidden="true" viewBox="0 0 240 266">...</svg>}
  overlayActions={<Button variant="ghost" size="icon" aria-label="Email"><FiMail /></Button>}
  overlayCaption="@alice"
/>`}>
        <Stack direction="row" gap="lg" wrap>
          <ProfileCard
            title="Alice Silva"
            subtitle="Product Designer"
            image={<GeometricArtwork from="#ea580c" to="#fb923c" initials="AS" />}
            overlayActions={
              <>
                <Button variant="ghost" size="icon" aria-label="Send email">
                  <FiMail size={20} color="#fff" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Share profile">
                  <FiShare2 size={20} color="#fff" />
                </Button>
              </>
            }
            overlayCaption="@alice"
          />
          <ProfileCard
            title="Bruno Costa"
            subtitle="Frontend Engineer"
            image={<GeometricArtwork from="#0891b2" to="#10b981" initials="BC" />}
          />
        </Stack>
      </DemoCard>

      <DemoCard title="DetailCard" description="Horizontal detail card with actions menu.">
        <DetailCard
          title="Design System Core"
          identifier="@miguelraposo/fox-ui"
          badge={<Badge variant="primary">Active</Badge>}
          image={<GeometricArtwork from="#ea580c" to="#c2410c" initials="FX" />}
          actions={
            <DropdownMenu align="end">
              <DropdownMenu.Trigger>
                <Button variant="ghost" color="neutral" size="icon" aria-label="Actions">
                  <FiMoreHorizontal size={16} />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content align="end" closeLabel="Close">
                <DropdownMenu.Item icon={<FiEdit size={14} />}>Edit</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          }
        />
      </DemoCard>

      <PropsTable
        props={[
          { name: "title", type: "ReactNode", required: true, description: "Primary heading" },
          {
            name: "subtitle",
            type: "ReactNode",
            description: "Secondary role or description",
          },
          {
            name: "image",
            type: "ReactNode",
            description: "Image element (img, next/image, svg)",
          },
          {
            name: "overlayActions",
            type: "ReactNode",
            description: "Actions shown on hover/focus",
          },
          {
            name: "overlayCaption",
            type: "ReactNode",
            description: "Caption shown below overlay actions",
          },
        ]}
      />
    </Stack>
  );
}
