import { Injectable } from '@angular/core';
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

@Injectable({
  providedIn: 'root', // Service tersedia di seluruh aplikasi
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop Asus', price: 12000000, category: 'Electronics', inStock: true },
    { id: 2, name: 'Mouse Logitech', price: 250000, category: 'Accessories', inStock: true },
    { id: 3, name: 'Keyboard Mechanical', price: 850000, category: 'Accessories', inStock: false },
    { id: 4, name: 'Monitor LG 24"', price: 2500000, category: 'Electronics', inStock: true },
    { id: 5, name: 'Headset Gaming', price: 650000, category: 'Accessories', inStock: true },
  ];

  constructor() {
    console.log('ProductService initialized');
  }
  // Ambil semua produk
  getAllProducts(): Product[] {
    return this.products;
  }
  // Ambil produk berdasarkan ID
  getProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
  // Ambil produk berdasarkan kategori
  getProductsByCategory(category: string): Product[] {
    return this.products.filter((product) => product.category === category);
  }
  // Ambil produk yang tersedia (in stock)
  getAvailableProducts(): Product[] {
    return this.products.filter((product) => product.inStock);
  }
  // Tambah produk baru
  addProduct(product: Product): void {
    this.products.push(product);
  }
  // Update produk
  updateProduct(id: number, updatedProduct: Partial<Product>): boolean {
    const index = this.products.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], ...updatedProduct };
      return true;
    }
    return false;
  }
  // Hapus produk
  deleteProduct(id: number): boolean {
    const index = this.products.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
      return true;
    }
    return false;
  }
  // Hitung total harga produk
  getTotalPrice(): number {
    return this.products.reduce((total, product) => total + product.price, 0);
  }
}
