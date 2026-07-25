export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  tag?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}