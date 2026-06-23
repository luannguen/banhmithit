export interface ProductDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
}

export interface Result<T> {
  success: boolean;
  data?: T;
  error?: string;
}
