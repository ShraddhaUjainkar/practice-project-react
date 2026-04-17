import type { ToDo } from "../entities/ToDo";

export interface TodoRepository {
  getTodos(): Promise<ToDo[]>;
}
