import type { ProductDTO, Result } from "../data/types";

const MOCK_PRODUCTS: ProductDTO[] = [
  {
    id: "0",
    name: "Hamburger Đặc Biệt",
    description: "Premium craft hamburger with juicy wagyu patty, melted cheddar, fresh lettuce, and house-made special sauce.",
    price: 89000,
    image: "/grilled.png",
    modelUrl: "/hamburger.glb",
    tags: ["3D Preview", "New"]
  },
  {
    id: "1",
    name: "Bánh Mì Thịt Nướng",
    description: "Flame-grilled pork marinated in lemongrass, topped with fresh herbs and our signature artisan pate.",
    price: 45000,
    image: "/grilled.png",
    tags: ["Best Seller", "Signature"]
  },
  {
    id: "2",
    name: "Bánh Mì Heo Quay",
    description: "Crispy roasted pork belly with crackling skin, balanced with pickled daikon and rich soy-garlic glaze.",
    price: 55000,
    image: "/roasted.png",
    tags: ["Crispy", "Premium"]
  },
  {
    id: "3",
    name: "Bánh Mì Đặc Biệt",
    description: "The classic cold cut symphony: Jambon, Chả lụa, Headcheese layered with rich house-made mayonnaise.",
    price: 65000,
    image: "/cold_cuts.png",
    tags: ["Classic", "Rich"]
  }
];

export const productService = {
  getProducts: async (): Promise<Result<ProductDTO[]>> => {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, data: MOCK_PRODUCTS });
      }, 800);
    });
  }
};
