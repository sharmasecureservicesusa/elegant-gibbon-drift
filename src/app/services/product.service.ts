import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Nordic Lounge Chair',
      price: 249,
      category: 'Furniture',
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
      tag: 'Bestseller'
    },
    {
      id: 2,
      name: 'Ceramic Table Lamp',
      price: 89,
      category: 'Lighting',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80'
    },
    {
      id: 3,
      name: 'Minimal Wall Clock',
      price: 59,
      category: 'Decor',
      image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&q=80',
      tag: 'New'
    },
    {
      id: 4,
      name: 'Linen Throw Pillow',
      price: 39,
      category: 'Decor',
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&q=80'
    },
    {
      id: 5,
      name: 'Oak Side Table',
      price: 179,
      category: 'Furniture',
      image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&q=80'
    },
    {
      id: 6,
      name: 'Pendant Light',
      price: 129,
      category: 'Lighting',
      image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&q=80',
      tag: 'New'
    },
    {
      id: 7,
      name: 'Woven Basket Set',
      price: 49,
      category: 'Decor',
      image: 'https://images.unsplash.com/photo-1595408076683-5d0c643e4f11?w=600&q=80'
    },
    {
      id: 8,
      name: 'Velvet Sofa',
      price: 899,
      category: 'Furniture',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
      tag: 'Bestseller'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getCategories(): string[] {
    return ['All', ...new Set(this.products.map((p) => p.category))];
  }

  getProductById(id: number): Product | undefined {
    return this.products.find((p) => p.id === id);
  }
}