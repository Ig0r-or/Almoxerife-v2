import type { Item } from '../types/Item';
import { itemsMock } from './items.mock';

/**
 * Retorna todos os itens ativos e inativos
 */
export function getAllItems(): Item[] {
  return itemsMock;
}

/**
 * Busca um item pelo ID
 */
export function getItemById(id: string): Item | undefined {
  return itemsMock.find(item => item.id === id);
}

/**
 * Cria um novo item
 * (mockado – no futuro vira POST)
 */
export function createItem(newItem: Item): Item {
  itemsMock.push(newItem);
  return newItem;
}

/**
 * Atualiza um item existente
 */
export function updateItem(updatedItem: Item): Item | undefined {
  const index = itemsMock.findIndex(item => item.id === updatedItem.id);

  if (index === -1) return undefined;

  itemsMock[index] = {
    ...updatedItem,
    updatedAt: new Date().toISOString(),
  };

  return itemsMock[index];
}

/**
 * Desativa um item (soft delete)
 */
export function deactivateItem(id: string): boolean {
  const item = itemsMock.find(item => item.id === id);

  if (!item) return false;

  item.active = false;
  item.updatedAt = new Date().toISOString();

  return true;
}
