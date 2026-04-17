import { Post } from "@/domain/entities/Post";
import { ToDo } from "@/domain/entities/ToDo";

export class DummyFeedApi {
  async getTodos(): Promise<ToDo[]> {
    const response = await fetch("https://dummy-json.mock.beeceptor.com/todos");
    return response.json();
  }
}
