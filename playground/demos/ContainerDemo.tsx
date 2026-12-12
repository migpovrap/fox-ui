import { DemoPage } from "../components/DemoPage";
import { Container, Stack } from "@migpovrap/fox-ui";

export default function ContainerDemo() {
  const sizes = ["sm", "md", "lg", "xl"] as const;

  return (
    <DemoPage
      title="Container"
      description="Documentation and examples for the Container component.">
      <DemoPage.Card title="Basic">
        <Stack gap="lg">
          {sizes.map((size) => (
            <Container
              key={size}
              size={size}
              style={{ background: "var(--ui-bg-hover)", padding: "2rem", borderRadius: 8 }}>
              <p style={{ margin: 0, textAlign: "center" }}>Container {size.toUpperCase()}</p>
            </Container>
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
}
