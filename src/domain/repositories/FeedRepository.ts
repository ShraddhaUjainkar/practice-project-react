import type { Post } from "@/domain/entities/Post";

export interface FeedRepository {
  listFeedPosts(): Promise<Post[]>;
}

