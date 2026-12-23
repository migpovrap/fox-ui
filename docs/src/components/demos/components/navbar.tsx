import { Badge, Button, Card, Heading, Navbar, Text } from "@migpovrap/fox-ui";
import { FaGithub, FaNpm } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

export const demo: PlaygroundEntry = {
  id: "navbar",
  title: "Navbar",
  controls: [{ name: "blur", label: "Transparency Blur", type: "boolean", defaultValue: true }],
  render: (props) => (
    <div
      style={{
        width: "100%",
        maxWidth: 920,
        height: 400,
        overflowY: "auto",
        borderRadius: "var(--ui-radius-lg)",
        border: "1px solid var(--ui-border)",
        background: "var(--ui-bg)",
        boxShadow: "var(--ui-shadow-md)",
      }}>
      <Navbar sticky blur={Boolean(props.blur)}>
        <Navbar.Brand>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 24,
              height: 24,
              borderRadius: 6,
              background: "var(--ui-primary)",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
            }}>
            F
          </span>
          <span>Fox UI</span>
        </Navbar.Brand>

        <Navbar.Links>
          <a href="#preview-docs">Docs</a>
          <a href="#preview-components">Components</a>
        </Navbar.Links>

        <Navbar.Actions>
          <a
            href="#github"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}>
            <FaGithub size={15} />
            <span>GitHub</span>
          </a>
          <a
            href="#npm"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}>
            <FaNpm size={18} />
            <span>npm</span>
          </a>
        </Navbar.Actions>
      </Navbar>

      <div style={{ padding: "3rem 2rem 2rem", textAlign: "center" }}>
        <Badge variant="primary" size="sm">
          Scroll to preview blur
        </Badge>
        <Heading level={1} style={{ margin: "0.75rem 0 0.5rem" }}>
          Fox UI
        </Heading>
        <Text variant="muted" style={{ margin: "0 auto 1.25rem", maxWidth: 420 }}>
          React 19 UI library built with CSS Modules and CSS custom properties.
        </Text>
        <div style={{ display: "inline-flex", gap: 10 }}>
          <Button size="sm" variant="solid" color="primary">
            Get Started <FiArrowRight size={14} />
          </Button>
          <Button size="sm" variant="ghost" color="neutral">
            Explore Components
          </Button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          padding: "1rem 2rem 3rem",
        }}>
        {[
          {
            title: "React 19 & RSC-Safe",
            text: "Presentational primitives emit zero client code.",
          },
          {
            title: "CSS Modules & @layer ui",
            text: "Overrides in globals.css always win cleanly.",
          },
          { title: "Strict i18n Props", text: "Explicit labels and date-fns Locale objects." },
          { title: "Declarative DataTable", text: "Sorting, filtering, selection, and row menus." },
        ].map((item) => (
          <Card key={item.title} variant="flat" style={{ background: "var(--ui-surface)" }}>
            <Card.Body>
              <Heading level={4} style={{ margin: "0 0 0.25rem", fontSize: 14 }}>
                {item.title}
              </Heading>
              <Text size="sm" variant="muted" style={{ margin: 0 }}>
                {item.text}
              </Text>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  ),
  formatCode: (props) =>
    `import { Navbar } from "@migpovrap/fox-ui";\n\n<Navbar${
      props.blur ? "" : " blur={false}"
    }>\n  <Navbar.Brand>Fox UI</Navbar.Brand>\n  <Navbar.Links>\n    <a href="/docs">Docs</a>\n    <a href="/docs/primitives/button">Components</a>\n  </Navbar.Links>\n  <Navbar.Actions>\n    <a href="https://github.com/migpovrap/fox-ui">GitHub</a>\n  </Navbar.Actions>\n</Navbar>`,
};
