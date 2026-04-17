import { TodoRepository } from "../repositories/TodoRepository";

export class fetchTodosUseCase {
  constructor(private repo: TodoRepository) {}

  async excute() {
    return this.repo.getTodos();
  }
}
