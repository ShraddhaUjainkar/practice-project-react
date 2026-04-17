import { IPostRepository } from "@/domain/repositories/PostRepository";
import { Post } from "@/domain/entities/Post";

export class BeeceptorPostRepository implements IPostRepository {
  private url = "https://dummy-json.mock.beeceptor.com/posts";
  private userUrl = "https://dummy-json.mock.beeceptor.com/users";
  async getPosts(): Promise<Post[]> {
    const [postsRes, usersRes] = await Promise.all([
      fetch(this.url),
      fetch(this.userUrl),
    ]);
    if (!postsRes.ok || !usersRes.ok) {
      throw new Error("Failed to fetch feed data");
    }
    const posts = await postsRes.json();
    const users = await usersRes.json();
    return posts.map((post: any) => {
      const postUser = users.find((u: any) => u.id === post.userId);
      return {
        id: post.id,
        title: post.title,
        body: post.body,
        userId: post.userId,
        link: post.link,
        comment_count: post.comment_count,
        user: postUser || {
          name: "Unknown User",
          photo: "/default-avatar.png",
        },
      };
    });
  }
}
