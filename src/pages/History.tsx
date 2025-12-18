import { movementsService } from '../services/movements.service';
import type { Movement } from '../types/Movement';
import PageLayout from "../components/layout/PageLayout";

export default function History() {
  const movements: Movement[] = movementsService.getAll();

  return (
  <PageLayout title="Histórico de Movimentações">
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Histórico de Movimentações</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Data</th>
              <th className="p-2 text-left">Item</th>
              <th className="p-2 text-left">Tipo</th>
              <th className="p-2 text-left">Qtd</th>
              <th className="p-2 text-left">Responsável</th>
              <th className="p-2 text-left">Obs.</th>
            </tr>
          </thead>

          <tbody>
            {movements.map((movement) => (
              <tr key={movement.id} className="border-t">
                <td className="p-2">
                  {new Date(movement.date).toLocaleDateString()}
                </td>

                <td className="p-2">{movement.itemId}</td>

                <td className="p-2">
                  {movement.type === 'in' ? 'Entrada' : 'Saída'}
                </td>

                <td className="p-2">{movement.quantity}</td>

                <td className="p-2">{movement.responsible}</td>

                <td className="p-2">{movement.reason ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
</PageLayout>
  );
}
