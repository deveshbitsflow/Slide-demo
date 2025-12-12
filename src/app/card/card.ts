import { Component } from '@angular/core';
 import { MatCardModule } from '@angular/material/card';
  import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [MatCardModule,CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
   images = [
    'https://picsum.photos/id/62/400/300',
    'https://picsum.photos/id/83/400/300',
    'https://picsum.photos/id/466/400/300',
    'https://picsum.photos/id/965/400/300',
    'https://picsum.photos/id/982/400/300',
    'https://picsum.photos/id/1043/400/300',
    'https://picsum.photos/id/738/400/300'
  ];

 currentIndex = 0;
singleMove = 415;

ngOnInit() {
  
  this.images = [...this.images, ...this.images];

  setInterval(() => this.next(), 4000);
}

next() {
  this.currentIndex++;

 
  if (this.currentIndex >= this.images.length / 2) {
    setTimeout(() => {
   
     
    },); 
  }
}



}
