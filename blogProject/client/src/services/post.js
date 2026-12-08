import { api, apiUrl } from "../lib/api";

// Posts and images, served by our own API (server/). Images are stored on
// Cloudinary; the API hands back an id that getFilePreview turns into a URL.
class PostService {
  // posts

  async createPost({ title, content, status, featuredImage, slug, category }) {
    try {
      return await api("/posts", {
        method: "POST",
        body: { title, content, status, featuredImage, slug, category },
      });
    } catch (error) {
      console.log("postService :: createPost :: error", error);
      throw error;
    }
  }

  async updatePostData(
    postId,
    { title, content, status, featuredImage, category, slug },
  ) {
    try {
      return await api(`/posts/${encodeURIComponent(postId)}`, {
        method: "PATCH",
        body: { title, content, status, featuredImage, category, slug },
      });
    } catch (error) {
      console.log("postService :: updatePostData :: error", error);
      throw error;
    }
  }

  async getPost(postId) {
    try {
      return await api(`/posts/${encodeURIComponent(postId)}`);
    } catch (error) {
      console.log("postService :: getPost :: error", error);
      throw error;
    }
  }

  // getPosts()   -> active posts only
  // getPosts([]) -> every post
  async getPosts(filters = { status: "active" }) {
    try {
      return await api("/posts", {
        query: Array.isArray(filters) ? undefined : filters,
      });
    } catch (error) {
      console.log("postService :: getPosts :: error", error);
      throw error;
    }
  }

  // Resolves with the deleted post's id.
  async deletePostData(postId) {
    try {
      const { $id } = await api(`/posts/${encodeURIComponent(postId)}`, {
        method: "DELETE",
      });
      return $id;
    } catch (error) {
      console.log("postService :: deletePostData :: error", error);
      throw error;
    }
  }

  // images

  async uploadfile(file) {
    try {
      const form = new FormData();
      form.append("file", file);
      return await api("/files", { method: "POST", body: form });
    } catch (error) {
      console.log("postService :: uploadFile :: error", error);
      throw error;
    }
  }

  async deletefile(fileId) {
    try {
      await api(`/files/${encodeURIComponent(fileId)}`, { method: "DELETE" });
      return true;
    } catch (error) {
      console.log("postService :: deleteFile :: error", error);
      throw error;
    }
  }

  getFilePreview(fileId) {
    return fileId ? apiUrl(`/files/${encodeURIComponent(fileId)}/view`) : undefined;
  }
}

const appwriteService = new PostService();
export default appwriteService;
