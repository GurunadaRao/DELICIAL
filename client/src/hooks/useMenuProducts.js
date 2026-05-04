import { useEffect, useState } from "react";
import { productService } from "../services/productService";

export const useMenuProducts = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const items = await productService.getMenuProducts();
        setMenuItems(items);
      } catch {
        setError("Could not load menu items right now.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return { menuItems, loading, error };
};
