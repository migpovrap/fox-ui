import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { DemoCard } from "../components/DemoCard";
import { Button, InputDialog, DateInput, Stack } from "@miguelraposo/fox-ui";
import { format, parse } from "date-fns";
import { enUS } from "date-fns/locale";

export const InputDialogDemo = () => {
  const [openText, setOpenText] = useState(false);
  const [openDate, setOpenDate] = useState(false);
  const [value, setValue] = useState("");
  const [dateValue, setDateValue] = useState("");

  return (
    <>
      <PageHeader
        title="InputDialog"
        description="Modal prompt dialog with a default Input or a custom renderControl slot."
      />

      <DemoCard
        title="Text Input Dialog"
        code={`<InputDialog
  open={open}
  title="Rename Folder"
  label="Folder Name"
  confirmLabel="Confirm"
  cancelLabel="Cancel"
  closeLabel="Close"
  onCancel={() => setOpen(false)}
  onConfirm={(val) => setValue(val)}
/>`}>
        <Stack direction="row" gap="md" align="center" wrap>
          <Button onClick={() => setOpenText(true)}>Rename Folder</Button>
          <span>Value: {value}</span>
        </Stack>
        <InputDialog
          open={openText}
          title="Rename Folder"
          label="Folder Name"
          initialValue="My Folder"
          confirmLabel="Confirm"
          cancelLabel="Cancel"
          closeLabel="Close"
          onCancel={() => setOpenText(false)}
          onConfirm={(next) => {
            setValue(next);
            setOpenText(false);
          }}
        />
      </DemoCard>

      <DemoCard
        title="Custom Control Slot (DateInput)"
        description="Compose any control such as DateInput inside InputDialog via renderControl."
        code={`<InputDialog
  open={openDate}
  title="Select Date"
  label="Event Date"
  confirmLabel="Confirm"
  cancelLabel="Cancel"
  closeLabel="Close"
  renderControl={({ value, onChange }) => (
    <DateInput
      value={value ? parse(value, "yyyy-MM-dd", new Date(0)) : undefined}
      onChange={(d) => onChange(d ? format(d, "yyyy-MM-dd") : "")}
      locale={enUS}
      mobileDrawerTitle="Select Date"
      closeLabel="Close"
    />
  )}
  onCancel={() => setOpenDate(false)}
  onConfirm={(val) => setDateValue(val)}
/>`}>
        <Stack direction="row" gap="md" align="center" wrap>
          <Button onClick={() => setOpenDate(true)}>Pick a Date</Button>
          {dateValue && <span>Date: {dateValue}</span>}
        </Stack>
        <InputDialog
          open={openDate}
          title="Select Date"
          label="Event Date"
          confirmLabel="Confirm"
          cancelLabel="Cancel"
          closeLabel="Close"
          renderControl={({ value: val, onChange }) => (
            <DateInput
              value={val ? parse(val, "yyyy-MM-dd", new Date(0)) : undefined}
              onChange={(date) => onChange(date ? format(date, "yyyy-MM-dd") : "")}
              placeholder="DD/MM/YYYY"
              locale={enUS}
              mobileDrawerTitle="Select Date"
              closeLabel="Close"
            />
          )}
          onCancel={() => setOpenDate(false)}
          onConfirm={(next) => {
            setDateValue(next);
            setOpenDate(false);
          }}
        />
      </DemoCard>
    </>
  );
};
