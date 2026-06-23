import { useState, useEffect } from "react";
import { productService } from "../services/productService";
import type { ProductDTO } from "../data/types";

export const useProducts = () => {
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      const result = await productService.getProducts();
      if (result.success && result.data) {
        setProducts(result.data);
      } else {
        setError(result.error || "Failed to fetch products");
      }
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  return { products, isLoading, error };
};
