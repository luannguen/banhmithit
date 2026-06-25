export interface ProductDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  /** Optional path to a .glb 3D model file (served from /public) */
  modelUrl?: string;
  tags: string[];
}

export interface Result<T> {
  success: boolean;
  data?: T;
  error?: string;
}
