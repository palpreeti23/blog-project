import { api } from "../lib/api";

// Comments and like/dislike reactions, served by our own API (server/).
class CommentService {
  async createComment({ postId, content }) {
    try {
      return await api("/comments", {
        method: "POST",
        body: { postId, content },
      });
    } catch (error) {
      console.log("commentService :: createComment :: error", error);
      throw error;
    }
  }

  // Resolves with { total, documents } (newest first).
  async getComments(postId) {
    try {
      return await api("/comments", { query: { postId } });
    } catch (error) {
      console.log("commentService :: getComments :: error", error);
      throw error;
    }
  }

  // Resolves with the deleted comment's id.
  async deleteComments(commentId) {
    try {
      const { $id } = await api(`/comments/${encodeURIComponent(commentId)}`, {
        method: "DELETE",
      });
      return $id;
    } catch (error) {
      console.log("commentService :: deleteComments :: error", error);
      throw error;
    }
  }

  // likes

  async toggleLikes({ postId, type }) {
    try {
      return await api("/likes/toggle", {
        method: "POST",
        body: { postId, type },
      });
    } catch (error) {
      console.log("commentService :: toggleLikes :: error", error);
      throw error;
    }
  }

  async likeCount({ postId, type }) {
    const { total } = await api("/likes/count", { query: { postId, type } });
    return total;
  }

  async getUserReaction({ postId }) {
    try {
      const { type } = await api("/likes/me", { query: { postId } });
      return type;
    } catch (error) {
      console.log("commentService :: getUserReaction :: error", error);
      return null;
    }
  }
}

const commentService = new CommentService();
export default commentService;
