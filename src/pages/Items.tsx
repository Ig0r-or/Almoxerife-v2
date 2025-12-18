import { useEffect, useState } from 'react';
import type { Item } from '../types/Item';
import { getAllItems } from '../services/items.service';
import PageLayout from "../components/layout/PageLayout";


export default function Items() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const data = getAllItems();
    setItems(data);
  }, []);

  return (
  <PageLayout title="Itens">
    <div className="p-6">
      {/* Cabeçalho */}
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Itens</h1>
        <p className="text-sm text-gray-500">
          Gerencie os itens do almoxarifado
        </p>
      </header>

      {/* Lista */}
      <section>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2">Nome</th>
              <th className="py-2">Categoria</th>
              <th className="py-2">Unidade</th>
              <th className="py-2">Estoque mínimo</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {items.map(item => (
              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >
                <td className="py-2">{item.name}</td>
                <td className="py-2 capitalize">{item.category}</td>
                <td className="py-2">{item.unit}</td>
                <td className="py-2">
                  {item.minStock ?? '-'}
                </td>
                <td className="py-2">
                  {item.active ? (
                    <span className="text-green-600 font-medium">
                      Ativo
                    </span>
                  ) : (
                    <span className="text-red-500 font-medium">
                      Inativo
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {items.length === 0 && (
          <p className="mt-4 text-sm text-gray-500">
            Nenhum item cadastrado.
          </p>
        )}
      </section>
    </div>
</PageLayout>
  );
}
