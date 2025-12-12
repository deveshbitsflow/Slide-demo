import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';



import { FormsModule } from '@angular/forms';

import { Home } from "./home/home";
import { RouterOutlet } from '@angular/router';
import { Brands } from './brands/brands';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule, Navbar,   FormsModule,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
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

  ngOnInit(): void {
    setInterval(() => this.next(), 3000); 
  }


prev() {
  
  if (this.currentIndex > 0) {
    this.currentIndex--;
  } else {
    this.currentIndex = this.images.length - 1;
  }
}

next() {

  if (this.currentIndex < this.images.length - 1) {
    this.currentIndex++;
  } else {
    this.currentIndex = 0;
  }
}

}
