export type MovementType = 'in' | 'out';

export interface Movement {
  /** Identificador único do movimento */
  id: string;

  /** Item afetado */
  itemId: string;

  /** Tipo da movimentação */
  type: MovementType;

  /** Quantidade movimentada */
  quantity: number;

  /** Motivo da movimentação */
  responsible: string; 
  
  // nome ou id do responsável
  reason?: string;

  /** Data do movimento */
  date: string; // ISO date
}
