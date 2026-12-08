import { api } from "../lib/api";

export class CategoryService {
  /** All categories, each with `postCount` (published posts). */
  async getCategories() {
    const { documents } = await api("/categories");
    return documents;
  }

  async getCategory(slug) {
    return api(`/categories/${encodeURIComponent(slug)}`);
  }
}

const categoryService = new CategoryService();

export default categoryService;
