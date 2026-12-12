import { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { Calendar, Stack, Button, type CalendarDateRange } from "@migpovrap/fox-ui";
import { pt } from "date-fns/locale";

export const CalendarDemo = () => {
  const [singleDate, setSingleDate] = useState<Date | undefined>(() => new Date());
  const [rangeDate, setRangeDate] = useState<CalendarDateRange | undefined>(() => {
    const from = new Date();
    const to = new Date(from.getTime() + 4 * 24 * 60 * 60 * 1000);
    return { from, to };
  });

  return (
    <DemoPage title="Calendar" description="Documentation and examples for the Calendar component.">
      <DemoPage.Card
        title='Single Selection (mode="single")'
        description="Select a single date using month and year dropdown navigation.">
        <Stack gap="md" align="center">
          <Calendar mode="single" selected={singleDate} onSelect={setSingleDate} locale={pt} />
          <DemoPage.Result label="Data selecionada:">
            {singleDate ? singleDate.toLocaleDateString("pt-PT") : "Nenhuma"}
          </DemoPage.Result>
          {singleDate && (
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setSingleDate(undefined)}>
              Limpar seleção
            </Button>
          )}
        </Stack>
      </DemoPage.Card>

      <DemoPage.Card
        title='Range Selection (mode="range")'
        description="Select a date interval with start and end dates.">
        <Stack gap="md" align="center">
          <Calendar mode="range" selected={rangeDate} onSelect={setRangeDate} locale={pt} />
          <DemoPage.Result label="Intervalo selecionado:">
            {rangeDate?.from ? rangeDate.from.toLocaleDateString("pt-PT") : "..."}
            {" — "}
            {rangeDate?.to ? rangeDate.to.toLocaleDateString("pt-PT") : "..."}
          </DemoPage.Result>
          {(rangeDate?.from || rangeDate?.to) && (
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setRangeDate(undefined)}>
              Limpar intervalo
            </Button>
          )}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
