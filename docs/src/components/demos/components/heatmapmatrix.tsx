import { Card, ColourSwatch, HeatmapMatrix } from "@migpovrap/fox-ui";
import { FiMail, FiMessageSquare, FiPhone } from "react-icons/fi";
import { DemoSection, DemoStack } from "@/components/demos/DemoSection";
import type { PlaygroundEntry } from "@/components/demos/types";

const MATRIX: Record<string, Record<string, number>> = {
  navy: { xs: 2, s: 8, m: 15, l: 11, xl: 4 },
  forest: { xs: 0, s: 5, m: 9, l: 6, xl: 2 },
  sand: { xs: 1, s: 3, m: 4, l: 2, xl: 0 },
};

const SUPPORT_MATRIX: Record<string, Record<string, number>> = {
  chat: { mon: 42, tue: 58, wed: 51, thu: 64, fri: 39 },
  email: { mon: 28, tue: 34, wed: 22, thu: 19, fri: 15 },
  phone: { mon: 12, tue: 18, wed: 9, thu: 14, fri: 6 },
};

function HeatmapMatrixDemo() {
  return (
    <DemoStack wide>
      <DemoSection
        title="Variant Allocation Matrix"
        description="Uses discrete data-level buckets and transposes automatically on narrow containers.">
        <Card>
          <Card.Header title="Distribution by Colour & Size" description="72 items total" />
          <Card.Body>
            <HeatmapMatrix
              cornerLabel="Colour"
              transposedCornerLabel="Size"
              totalLabel="Total"
              rows={[
                {
                  id: "navy",
                  label: "Navy",
                  leading: <ColourSwatch colour="#1e3a8a" size="sm" ariaLabel="Navy" />,
                  total: 40,
                },
                {
                  id: "forest",
                  label: "Forest",
                  leading: <ColourSwatch colour="#166534" size="sm" ariaLabel="Forest" />,
                  total: 22,
                },
                {
                  id: "sand",
                  label: "Sand",
                  leading: <ColourSwatch colour="#d6c7a9" size="sm" ariaLabel="Sand" />,
                  total: 10,
                },
              ]}
              cols={[
                { id: "xs", label: "XS", total: 3 },
                { id: "s", label: "S", total: 16 },
                { id: "m", label: "M", total: 28 },
                { id: "l", label: "L", total: 19 },
                { id: "xl", label: "XL", total: 6 },
              ]}
              getValue={(rowId, colId) => MATRIX[rowId]?.[colId] ?? 0}
              grandTotal={72}
            />
          </Card.Body>
        </Card>
      </DemoSection>

      <DemoSection
        title="Support Volume with Icons"
        description="Leading slots accept any ReactNode, such as icons, avatars, or badges.">
        <Card>
          <Card.Header title="Tickets by Channel & Weekday" description="431 tickets total" />
          <Card.Body>
            <HeatmapMatrix
              cornerLabel="Channel"
              transposedCornerLabel="Day"
              totalLabel="Total"
              rows={[
                {
                  id: "chat",
                  label: "Live Chat",
                  leading: <FiMessageSquare size={15} />,
                  total: 254,
                },
                { id: "email", label: "Email", leading: <FiMail size={15} />, total: 118 },
                { id: "phone", label: "Phone", leading: <FiPhone size={15} />, total: 59 },
              ]}
              cols={[
                { id: "mon", label: "Mon", total: 82 },
                { id: "tue", label: "Tue", total: 110 },
                { id: "wed", label: "Wed", total: 82 },
                { id: "thu", label: "Thu", total: 97 },
                { id: "fri", label: "Fri", total: 60 },
              ]}
              getValue={(rowId, colId) => SUPPORT_MATRIX[rowId]?.[colId] ?? 0}
              grandTotal={431}
            />
          </Card.Body>
        </Card>
      </DemoSection>
    </DemoStack>
  );
}

export const demo: PlaygroundEntry = {
  id: "heatmapmatrix",
  title: "HeatmapMatrix",
  controls: [],
  render: () => <HeatmapMatrixDemo />,
  formatCode: () =>
    `import { HeatmapMatrix } from "@migpovrap/fox-ui";\n\n<HeatmapMatrix cornerLabel="Colour" totalLabel="Total" grandTotal={72} rows={rows} cols={cols} getValue={getValue} />`,
};
