import React, { useState } from "react";
import { DemoPage } from "../components/DemoPage";
import { Textarea, Stack } from "@migpovrap/fox-ui";

export const TextareaDemo = () => {
  const [val, setVal] = useState("");

  const TEXTAREA_ITEMS: Array<React.ComponentProps<typeof Textarea>> = [
    {
      label: "Mensagem de Contacto",
      placeholder: "Escreve a tua mensagem aqui...",
      helperText: "Máximo de 500 caracteres",
      required: true,
      requiredMessage: "A mensagem é obrigatória.",
      value: val,
      onChange: (e) => setVal(e.target.value),
    },
    {
      label: "Comentário com Erro",
      placeholder: "Campo obrigatório...",
      error: "Este campo não pode ficar vazio",
      defaultValue: "",
    },
    {
      label: "Desativado",
      disabled: true,
      defaultValue: "Este campo encontra-se desativado.",
    },
  ];

  return (
    <DemoPage title="Textarea" description="Documentation and examples for the Textarea component.">
      <DemoPage.Card
        title="Textarea"
        description="Multi-line accessible input with helper text and validation states.">
        <Stack gap="md" style={{ maxWidth: "28.125rem" }}>
          {TEXTAREA_ITEMS.map((item) => (
            <Textarea key={item.label} {...item} />
          ))}
        </Stack>
      </DemoPage.Card>
    </DemoPage>
  );
};
