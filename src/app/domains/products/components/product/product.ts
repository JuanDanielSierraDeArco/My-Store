import { Component, EventEmitter, Input, Output } from '@angular/core';

import { CommonModule } from '@angular/common'; 


@Component({
  selector: 'app-product',
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input({required: true}) imge: string = '';
  @Input({required: true}) price: number = 0;
  @Input({required: true})  title: String = '';

  @Output() addToCart = new EventEmitter();

  addToCartHandler(){
    console.log('click from the child');
    this.addToCart.emit('Hola este es un msg desde el hijo ' + this.title);
  }

}
