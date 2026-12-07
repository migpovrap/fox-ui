import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Radio, RadioGroup } from "@miguelraposo/fox-ui";

const PLANS: Array<{
  value: string;
  label: string;
  description: string;
}> = [
  {
    value: "starter",
    label: "Starter Plan",
    description: "Everything you need for small projects",
  },
  {
    value: "pro",
    label: "Pro Plan",
    description: "Advanced analytics and team collaboration",
  },
];

const PAYMENT_METHODS: Array<{
  value: string;
  label: string;
}> = [
  { value: "card", label: "Credit Card" },
  { value: "transfer", label: "Bank Transfer" },
  { value: "invoice", label: "Monthly Invoice" },
];

export const RadioDemo = () => {
  const [selectedPlan, setSelectedPlan] = useState("starter");
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <>
      <PageHeader
        title="Radio & RadioGroup"
        description="Documentation and examples for the Radio and RadioGroup components."
      />

      <DemoCard
        title="Radio Group (Column)"
        description="Controlled radio selection with descriptive subtitles.">
        <RadioGroup label="Select your Plan" value={selectedPlan} onChange={setSelectedPlan}>
          {PLANS.map(({ value, label, description }) => (
            <Radio key={value} value={value} label={label} description={description} />
          ))}
        </RadioGroup>
      </DemoCard>

      <DemoCard title="Radio Group (Row)" description="Horizontal layout for compact forms.">
        <RadioGroup
          direction="row"
          label="Payment Method"
          value={paymentMethod}
          onChange={setPaymentMethod}>
          {PAYMENT_METHODS.map(({ value, label }) => (
            <Radio key={value} value={value} label={label} />
          ))}
        </RadioGroup>
      </DemoCard>
    </>
  );
};
