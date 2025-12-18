import { useState } from "react";
import { Button, Input, Select, Card } from "../UI";
import type { MovementType } from "../../types/Movement";

type MovementFormProps = {
  defaultType?: MovementType;
  onSubmit?: (data: {
    type: MovementType;
    itemId: string;
    quantity: number;
    responsible: string;
    note?: string;
  }) => void;
};

export default function MovementForm({
  defaultType = "out",
  onSubmit,
}: MovementFormProps) {
  const [type, setType] = useState<MovementType>(defaultType);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const data = {
      type,
      itemId: "mock-id",
      quantity: 1,
      responsible: "Usuário",
      note: "",
    };

    onSubmit?.(data);
  }

  return (
    <Card>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Tipo */}
        <Select
          label="Tipo de movimentação"
          value={type}
          onChange={(e) => setType(e.target.value as MovementType)}
          options={[
            { value: "in", label: "Entrada" },
            { value: "out", label: "Saída" },
          ]}
        />

        <div className="grid grid-cols-2 gap-4">
          <Select label="Item" />
          <Input label="Quantidade" type="number" min={1} />
        </div>

        <Input label="Responsável" />
        <Input label="Observação" />

        <div className="flex justify-end">
          <Button
            type="submit"
            variant={type === "in" ? "primary" : "danger"}
          >
            Registrar movimentação
          </Button>
        </div>
      </form>
    </Card>
  );
}
