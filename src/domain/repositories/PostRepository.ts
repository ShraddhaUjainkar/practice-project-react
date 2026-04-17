import { Post } from "../entities/Post";

export interface IPostRepository {
  getPosts(): Promise<Post[]>;
}
