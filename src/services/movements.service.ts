import type { Movement } from "../types/Movement";
import { movementsMock } from "./movements.mock";

let movements = [...movementsMock];

export const movementsService = {
  getAll(): Movement[] {
    return movements;
  },

  create(data: Omit<Movement, "id" | "date">) {
    const newMovement: Movement = {
      ...data,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };

    movements.unshift(newMovement);
    return newMovement;
  },
};
