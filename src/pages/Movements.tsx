import { useEffect, useState } from 'react';
import type { Movement } from '../types/Movement';
import { getAllItems } from '../services/items.service';
import MovementForm from '../components/movements/MovementForm';
import { movementsService } from '../services/movements.service';
import type { MovementType } from '../types/Movement';
import PageLayout from "../components/layout/PageLayout";

export default function Movements() {
  const [type, setType] = useState<MovementType>('out');
  type MovementWithItem = Movement & {
  itemName: string;
};

  const [movements, setMovements] = useState<MovementWithItem[]>([]);

  useEffect(() => {
    const items = getAllItems();
    const itemsMap = new Map(
      items.map(item => [item.id, item.name])
    );

    const enriched = movementsMock.map(mov => ({
      ...mov,
      itemName: itemsMap.get(mov.itemId) ?? 'Item desconhecido',
    }));

    setMovements(enriched);
  }, []);

  function handleCreateMovement(data: {
    itemId: string;
    quantity: number;
    responsible: string;
    note?: string;
  }) {
    movementsService.create({
      ...data,
      type,
    });
  }

  return (
  <PageLayout title="Movimentações">
    <div className="p-6">
      {/* Cabeçalho */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Movimentações</h1>
        <p className="text-sm text-gray-500">
          Entradas e saídas de itens do almoxarifado
        </p>
      </header>

      {/* Tabela */}
      <section>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2">Data</th>
              <th className="py-2">Item</th>
              <th className="py-2">Tipo</th>
              <th className="py-2">Quantidade</th>
              <th className="py-2">Motivo</th>
            </tr>
          </thead>

          <tbody>
            {movements.map(mov => (
              <tr
                key={mov.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="py-2">
                  {new Date(mov.date).toLocaleDateString()}
                </td>
                <td className="py-2">{mov.itemName}</td>
                <td className="py-2">
                  {mov.type === 'in' ? (
                    <span className="text-green-600 font-medium">
                      Entrada
                    </span>
                  ) : (
                    <span className="text-red-500 font-medium">
                      Saída
                    </span>
                  )}
                </td>
                <td className="py-2">
                  {mov.quantity}
                </td>
                <td className="py-2 text-sm text-gray-600">
                  {mov.reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {movements.length === 0 && (
          <p className="mt-4 text-sm text-gray-500">
            Nenhuma movimentação registrada.
          </p>

        )}
      </section>
      {/* Formulário */}
      <MovementForm type={type} onSubmit={handleCreateMovement} />
    </div>
</PageLayout>
  );   
}
