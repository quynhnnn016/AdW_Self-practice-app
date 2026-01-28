import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductCard } from './components/product-card/product-card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from './services/product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductCard, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('my-app');

  productService = inject(ProductService);

  newProductName: string = '';

  addProduct() {
    if (this.newProductName.trim()) {
      this.productService.addProduct(this.newProductName);

      this.newProductName = '';
    }
  }

  removeProduct(name: string) {
    this.productService.removeProduct(name);
  }

  handleLike(name: string) {
    this.productService.handleLike(name);
  }
}


