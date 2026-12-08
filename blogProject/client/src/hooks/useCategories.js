import { useEffect, useState } from "react";
import categoryService from "../services/category";

/** Categories from the API: { categories, loading, error }. */
export default function useCategories() {
  const [state, setState] = useState({ categories: [], loading: true, error: null });

  useEffect(() => {
    let active = true;
    categoryService
      .getCategories()
      .then((categories) => active && setState({ categories, loading: false, error: null }))
      .catch((error) => active && setState({ categories: [], loading: false, error }));
    return () => {
      active = false;
    };
  }, []);

  return state;
}
