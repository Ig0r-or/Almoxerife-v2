import type { Item } from '../types/Item';

export const itemsMock: Item[] = [
  {
    id: 'item-001',
    name: 'Bloquinhos',
    description: 'Blocos de notas para anotações rápidas',
    category: 'consumivel',
    unit: 'un',
    minStock: 50,
    active: true,
    createdAt: '2024-01-10T10:00:00.000Z',
  },
  {
    id: 'item-002',
    name: 'Capacete de Segurança',
    description: 'Capacete EPI com ajuste interno',
    category: 'material',
    unit: 'un',
    minStock: 20,
    active: true,
    createdAt: '2024-01-12T14:30:00.000Z',
  },
  {
    id: 'item-003',
    name: 'Chave de Fenda',
    description: 'Ferramenta manual – ponta chata',
    category: 'ferramenta',
    unit: 'un',
    active: true,
    createdAt: '2024-02-01T09:15:00.000Z',
  },
  {
    id: 'item-004',
    name: 'Cabo Elétrico 2,5mm',
    description: 'Rolo de cabo elétrico flexível',
    category: 'material',
    unit: 'm',
    minStock: 100,
    active: true,
    createdAt: '2024-02-05T11:45:00.000Z',
  },
  {
    id: 'item-005',
    name: 'Sacola Ecológica',
    description: 'Sacola reutilizável feita de material reciclado',
    category: 'consumivel',
    unit: 'un',
    minStock: 200,
    active: false, // exemplo de item desativado
    createdAt: '2023-12-20T08:00:00.000Z',
  },
];
