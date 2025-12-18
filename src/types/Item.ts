export type ItemCategory =
  | 'material'
  | 'ferramenta'
  | 'consumivel'
  | 'outros';

export interface Item {
  /** Identificador único */
  id: string;

  /** Nome exibido do item */
  name: string;

  /** Descrição opcional */
  description?: string;

  /** Categoria para filtros e organização */
  category: ItemCategory;

  /** Unidade de medida (ex: un, kg, m, cx) */
  unit: string;

  /** Quantidade mínima desejada (alerta) */
  minStock?: number;

  /** Se o item está ativo no sistema */
  active: boolean;

  /** Datas de controle */
  createdAt: string; // ISO date
  updatedAt?: string;
}
import { itemsMock } from '../services/items.mock';

console.log(itemsMock);