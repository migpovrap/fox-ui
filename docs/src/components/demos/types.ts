import type { ReactNode } from "react";

export type SelectOptionItem = string | { value: string; label: string };

export type ControlDef =
  | {
      name: string;
      label: string;
      type: "select";
      options: readonly SelectOptionItem[];
      defaultValue: string;
    }
  | {
      name: string;
      label: string;
      type: "boolean";
      defaultValue: boolean;
    }
  | {
      name: string;
      label: string;
      type: "text";
      defaultValue: string;
      maxLength?: number;
    }
  | {
      name: string;
      label: string;
      type: "number";
      defaultValue: number;
      min?: number;
      max?: number;
      step?: number;
    }
  | {
      name: string;
      label: string;
      type: "color";
      defaultValue: string;
    };

export interface PlaygroundEntry {
  id: string;
  title: string;
  controls: ControlDef[];
  render: (props: Record<string, unknown>) => ReactNode;
  formatCode: (props: Record<string, unknown>) => string;
}

export function getDefaultProps(controls: ControlDef[]): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const ctrl of controls) {
    result[ctrl.name] = ctrl.defaultValue;
  }
  return result;
}
