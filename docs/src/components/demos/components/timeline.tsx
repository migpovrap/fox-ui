"use client";

import React, { useState } from "react";
import { Button, Stack, Timeline, TimelineItem } from "@migpovrap/fox-ui";
import { FaExclamationTriangle } from "react-icons/fa";
import type { PlaygroundEntry } from "@/components/demos/types";

type OrderFlowType = "standard" | "express" | "deadline_alert";

const FLOW_OPTIONS: Array<{ id: OrderFlowType; label: string; totalSteps: number }> = [
  { id: "standard", label: "Standard Order (4 Steps)", totalSteps: 4 },
  { id: "express", label: "Express Pickup (2 Steps)", totalSteps: 2 },
  { id: "deadline_alert", label: "Pickup Deadline Alert", totalSteps: 4 },
];

const FLOW_STEPS: Record<
  OrderFlowType,
  Array<{ title: string; subtitle: string; isAlert?: boolean; icon?: React.ReactNode }>
> = {
  standard: [
    { title: "Pending", subtitle: "Order placed" },
    { title: "Paid", subtitle: "Payment confirmed" },
    { title: "Ready", subtitle: "Available for pickup" },
    { title: "Delivered", subtitle: "Collected successfully" },
  ],
  express: [
    { title: "Pending", subtitle: "Validating order" },
    { title: "Confirmed", subtitle: "Ready at counter" },
  ],
  deadline_alert: [
    { title: "Pending", subtitle: "May 14" },
    { title: "Paid", subtitle: "May 15" },
    {
      title: "Ready",
      subtitle: "Expiring soon!",
      isAlert: true,
      icon: <FaExclamationTriangle size={14} />,
    },
    { title: "Delivered", subtitle: "Awaiting pickup" },
  ],
};

function TimelineDemo() {
  const [flow, setFlow] = useState<OrderFlowType>("standard");
  const [step, setStep] = useState(1);

  const totalSteps = FLOW_OPTIONS.find((option) => option.id === flow)?.totalSteps ?? 4;

  return (
    <div style={{ width: "100%", maxWidth: 820 }}>
      <Stack gap="md" direction="column">
        <Stack gap="sm" direction="row" justify="center" wrap>
          {FLOW_OPTIONS.map((opt) => (
            <Button
              key={opt.id}
              size="sm"
              variant={flow === opt.id ? "solid" : "outline"}
              color="primary"
              onClick={() => {
                setFlow(opt.id);
                if (opt.id === "express") setStep((prev) => Math.min(prev, 2));
                else if (opt.id === "deadline_alert") setStep(3);
              }}>
              {opt.label}
            </Button>
          ))}
        </Stack>

        <div style={{ padding: "2rem 1rem 0.5rem" }}>
          <Timeline currentStep={flow === "deadline_alert" ? 3 : step} totalSteps={totalSteps}>
            {FLOW_STEPS[flow].map((item, idx) => {
              const itemStep = idx + 1;
              const isCompleted = flow === "deadline_alert" ? itemStep < 3 : step >= itemStep;
              const isActive = flow === "deadline_alert" ? itemStep === 3 : step === itemStep;
              return (
                <TimelineItem
                  key={item.title}
                  title={item.title}
                  subtitle={item.subtitle}
                  completed={isCompleted}
                  active={isActive}
                  isAlert={item.isAlert}
                  icon={item.icon}
                />
              );
            })}
          </Timeline>
        </div>

        {flow !== "deadline_alert" && (
          <Stack direction="row" gap="md" justify="center" style={{ paddingTop: "0.5rem" }}>
            <Button
              size="sm"
              variant="outline"
              disabled={step <= 0}
              onClick={() => setStep((prev) => Math.max(0, prev - 1))}>
              Previous Step
            </Button>
            <Button
              size="sm"
              variant="solid"
              color="primary"
              disabled={step >= totalSteps}
              onClick={() => setStep((prev) => Math.min(totalSteps, prev + 1))}>
              Next Step ({step}/{totalSteps})
            </Button>
          </Stack>
        )}
      </Stack>
    </div>
  );
}

export const demo: PlaygroundEntry = {
  id: "timeline",
  title: "Timeline",
  controls: [],
  render: () => <TimelineDemo />,
  formatCode: () =>
    `import { Timeline, TimelineItem } from "@migpovrap/fox-ui";\n\n<Timeline currentStep={2} totalSteps={3}>\n  <TimelineItem title="Created" completed />\n  <TimelineItem title="In Progress" active />\n  <TimelineItem title="Done" />\n</Timeline>`,
};
