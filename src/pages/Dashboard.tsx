import { movementsService } from '../services/movements.service';
import type { Movement } from '../types/Movement';
import PageLayout from "../components/layout/PageLayout";

export default function Dashboard() {
  const movements: Movement[] = movementsService.getAll();

  const recentMovements = [...movements]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
  <PageLayout title="Dashboard">
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      {/* Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Movimentações</p>
          <p className="text-2xl font-bold">{movements.length}</p>
        </div>

        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Última Movimentação</p>
          <p className="text-sm">
            {movements.length > 0
              ? new Date(movements[0].date).toLocaleDateString()
              : '—'}
          </p>
        </div>

        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Status</p>
          <p className="text-sm">Sistema operacional</p>
        </div>
      </div>

      {/* Movimentações recentes */}
      <div>
        <h2 className="font-semibold mb-2">Movimentações Recentes</h2>

        <ul className="space-y-2">
          {recentMovements.map((movement) => (
            <li
              key={movement.id}
              className="border p-3 rounded flex justify-between"
            >
              <span>
                {movement.type === 'in' ? 'Entrada' : 'Saída'} — {movement.itemId}
              </span>

              <span className="text-sm text-gray-500">
                {new Date(movement.date).toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
</PageLayout>
  );
}
