import type { Movement } from "../types/Movement";

export const movementsMock: Movement[] = [
  {
    id: "1",
    itemId: "1",
    type: "out",
    quantity: 5,
    responsible: "João",
    reason: "Uso interno",
    date: new Date().toISOString(),
  },
];
