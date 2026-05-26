import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../services/product.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  availableProducts: Product[] = [];
  totalPrice: number = 0;
  // Inject ProductService via constructor
  constructor(private productService: ProductService) {
    console.log('ProductListComponent created');
  }
  ngOnInit(): void {
    // Ambil data dari service saat component di-initialize
    this.loadProducts();
  }
  loadProducts(): void {
    this.products = this.productService.getAllProducts();
    this.availableProducts = this.productService.getAvailableProducts();
    this.totalPrice = this.productService.getTotalPrice();
  }
  deleteProduct(id: number): void {
    if (confirm('Yakin ingin menghapus produk ini?')) {
      this.productService.deleteProduct(id);
      this.loadProducts(); // Refresh data
    }
  }
}
