import { ElementType, ComponentPropsWithRef } from "react";

export interface ColourfulTextProps extends ComponentPropsWithRef<"span"> {
  /** Text */
  text: string;
  /** CSS colours in order */
  colours?: string[];
  /** Colourise by word instead of individual graphemes @default false */
  chunk?: boolean;
  /** Underlying element or component to render @default "span" */
  as?: ElementType;
}

interface TextSegment {
  id: string;
  text: string;
  colour: string;
}

const DEFAULT_COLOURS = ["var(--ui-primary)", "var(--ui-secondary)"];

const getGraphemes = (str: string): string[] => {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return [...str];
};

export function ColourfulText({
  text,
  colours = DEFAULT_COLOURS,
  chunk = true,
  as: Component = "h1",
  className,
  style,
  ref,
  ...props
}: ColourfulTextProps) {
  const palette = colours.length > 0 ? colours : DEFAULT_COLOURS;
  const chars = getGraphemes(text);
  const segments: TextSegment[] = [];

  if (chunk) {
    const chunkSize = Math.max(1, Math.ceil(chars.length / palette.length));
    let colourIdx = 0;
    for (let charIndex = 0; charIndex < chars.length; charIndex += chunkSize) {
      const segText = chars.slice(charIndex, charIndex + chunkSize).join("");
      segments.push({
        id: `chunk-${charIndex}-${segText}`,
        text: segText,
        colour: palette[colourIdx % palette.length],
      });
      colourIdx++;
    }
  } else {
    chars.forEach((char, charIndex) => {
      segments.push({
        id: `char-${charIndex}-${char}`,
        text: char,
        colour: palette[charIndex % palette.length],
      });
    });
  }

  return (
    <Component ref={ref} className={className} style={style} {...props}>
      {segments.map((segment) => (
        <span key={segment.id} style={{ color: segment.colour }}>
          {segment.text}
        </span>
      ))}
    </Component>
  );
}
