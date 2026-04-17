import { Post } from "@/domain/entities/Post";
import { IPostRepository } from "../repositories/PostRepository";

export class fetchPostsUseCase {
  constructor(private repo: IPostRepository) {}

  async excute(): Promise<Post[]> {
    return this.repo.getPosts();
  }
}
