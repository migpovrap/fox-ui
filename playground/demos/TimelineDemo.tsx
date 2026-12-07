import React, { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Timeline, TimelineItem, Button, Stack } from "@miguelraposo/fox-ui";
import { FaExclamationTriangle } from "react-icons/fa";

type OrderFlowType = "standard" | "express" | "deadline_alert";

const FLOW_OPTIONS: Array<{ id: OrderFlowType; label: string; totalSteps: number }> = [
  { id: "standard", label: "Standard Order (4 Steps)", totalSteps: 4 },
  { id: "express", label: "Express Pickup (2 Steps)", totalSteps: 2 },
  { id: "deadline_alert", label: "Pickup Deadline Alert", totalSteps: 4 },
];

interface TimelineStepConfig {
  title: string;
  subtitle: string;
  isAlert?: boolean;
  icon?: React.ReactNode;
}

const FLOW_STEPS: Record<OrderFlowType, TimelineStepConfig[]> = {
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

export const TimelineDemo = () => {
  const [flow, setFlow] = useState<OrderFlowType>("standard");
  const [step, setStep] = useState(2);

  const totalSteps = FLOW_OPTIONS.find((f) => f.id === flow)?.totalSteps ?? 4;

  const handleFlowChange = (newFlow: OrderFlowType) => {
    setFlow(newFlow);
    if (newFlow === "express") {
      setStep(Math.min(step, 2));
    } else if (newFlow === "deadline_alert") {
      setStep(3);
    }
  };

  const progress = (step / totalSteps) * 100;

  return (
    <>
      <PageHeader
        title="Timeline"
        description="Documentation and examples for the Timeline and TimelineItem components."
      />

      <DemoCard
        title="Order Progress Tracker"
        description="Tracks multi-step order progression supporting standard orders, express pickup, and deadline alerts.">
        <Stack gap="md" direction="column">
          <Stack gap="sm" direction="row" wrap>
            {FLOW_OPTIONS.map(({ id, label }) => (
              <Button
                key={id}
                size="sm"
                variant={flow === id ? "solid" : "outline"}
                color="primary"
                onClick={() => handleFlowChange(id)}>
                {label}
              </Button>
            ))}
          </Stack>

          <div style={{ padding: "2.5rem 1rem 1rem" }}>
            <Timeline progress={flow === "deadline_alert" ? 75 : progress}>
              {FLOW_STEPS[flow].map((item, index) => {
                const itemStep = index + 1;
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
            <Stack direction="row" gap="md" justify="center" style={{ paddingTop: "1rem" }}>
              <Button
                size="sm"
                variant="outline"
                disabled={step <= 0}
                onClick={() => setStep((currentStep) => Math.max(0, currentStep - 1))}>
                Previous Step
              </Button>
              <Button
                size="sm"
                disabled={step >= totalSteps}
                onClick={() => setStep((currentStep) => Math.min(totalSteps, currentStep + 1))}>
                Next Step ({step}/{totalSteps})
              </Button>
            </Stack>
          )}
        </Stack>
      </DemoCard>
    </>
  );
};
