import { Avatar, Badge, DetailCard, ProfileCard } from "@migpovrap/fox-ui";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import type { PlaygroundEntry } from "@/components/demos/types";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const demo: PlaygroundEntry = {
  id: "profilecard",
  title: "Profile & Detail Cards",
  controls: [
    {
      name: "mode",
      label: "Card Type",
      type: "select",
      options: ["both", "profile", "detail"],
      defaultValue: "both",
    },
    { name: "title", label: "Title", type: "text", defaultValue: "Design System Core" },
    { name: "subtitle", label: "Subtitle", type: "text", defaultValue: "Product Designer" },
  ],
  render: (props) => {
    const profileSection = (
      <div style={{ width: 190 }}>
        <ProfileCard
          title="John Doe"
          subtitle={String(props.subtitle)}
          image={
            <img
              src={`${basePath}/fox-icon.png`}
              alt="Fox UI"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          }
          overlayActions={
            <>
              <a
                href="https://github.com/migpovrap"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                style={{ color: "#ffffff", display: "inline-flex", padding: 6 }}>
                <FiGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/miguelpraposo"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                style={{ color: "#ffffff", display: "inline-flex", padding: 6 }}>
                <FiLinkedin size={20} />
              </a>
              <a
                href="mailto:miguel.raposo@tecnico.ulisboa.pt"
                aria-label="Email"
                style={{ color: "#ffffff", display: "inline-flex", padding: 6 }}>
                <FiMail size={20} />
              </a>
            </>
          }
          overlayCaption="@migpovrap"
        />
      </div>
    );

    const detailSection = (
      <div style={{ width: "100%", maxWidth: 640 }}>
        <DetailCard
          avatar={<Avatar size="md" fallback="FX" />}
          title={String(props.title)}
          identifier="@migpovrap/fox-ui"
          badge={
            <Badge variant="primary" size="sm">
              Active
            </Badge>
          }
          metadata={[
            { label: "Framework", value: "React 19" },
            { label: "Styling", value: "CSS Modules" },
          ]}
        />
      </div>
    );

    if (props.mode === "profile") return profileSection;
    if (props.mode === "detail") return detailSection;

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          width: "100%",
          maxWidth: 680,
        }}>
        {profileSection}
        {detailSection}
      </div>
    );
  },
  formatCode: (props) =>
    props.mode === "detail"
      ? `import { DetailCard, Avatar, Badge } from "@migpovrap/fox-ui";\n\n<DetailCard\n  avatar={<Avatar size="md" fallback="FX" />}\n  title="${props.title}"\n  identifier="@migpovrap/fox-ui"\n  badge={<Badge variant="primary" size="sm">Active</Badge>}\n/>`
      : `import { ProfileCard } from "@migpovrap/fox-ui";\n\n<ProfileCard title="John Doe" subtitle="${props.subtitle}" image={<img src="/fox-icon.png" alt="Fox UI" />} />`,
};
