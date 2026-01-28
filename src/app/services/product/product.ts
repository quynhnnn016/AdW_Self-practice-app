import { Component, Injectable} from '@angular/core';
import { Product } from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductService {
  
  products: Product[] = [
    {productName: 'Iphone 14 Pro Max', price: 30990000, isOutofStock: false, likes: 0},
    {productName: 'Samsung Galaxy S23 Ultra', price: 27990000, isOutofStock: true, likes: 0},
    {productName: 'Xiaomi Mi 13 Pro', price: 19990000, isOutofStock: false, likes: 0}
  ];

  newProductName: string = '';

  removeProduct(name: string) {
    this.products = this.products.filter(product => product.productName !== name);
  }

  handleLike(productName: string) {
    const product = this.products.find(x => x.productName === productName);
    if (product) {product.likes++;}
  }

  addProduct(name: string) {
    const newP: Product = {
      productName: name,
      price: 100000,
      isOutofStock: false,
      likes: 0
    };
    this.products.push(newP);
    this.newProductName = '';
  }
}
