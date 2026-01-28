import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: Product;

  @Output() onDelete = new EventEmitter<string>();

  @Output() onLike = new EventEmitter<string>();

  onBuy() {
    alert(`Bạn đã mua thành công` + ` ` + this.product.productName);
  }

  deleteMe() {
    this.onDelete.emit(this.product.productName);
  }

  like() {
    this.onLike.emit(this.product.productName);
  }
}

