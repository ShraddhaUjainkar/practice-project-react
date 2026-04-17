import { DummyFeedApi } from "../api/DummyFeedApi";
import type { TodoRepository } from "@/domain/repositories/TodoRepository";
import type { ToDo } from "@/domain/entities/ToDo";

export class BeeceptorTosoRepository implements TodoRepository {
  constructor(private readonly api: DummyFeedApi) {}

  async getTodos(): Promise<ToDo[]> {
    return this.api.getTodos();
  }
}
