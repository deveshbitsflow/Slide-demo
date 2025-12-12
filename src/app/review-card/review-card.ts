import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-review-card',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './review-card.html',
  styleUrl: './review-card.css',
})
export class ReviewCard {
currentIndex = 0;
cardWidth = 380; 


cards = [
  {
    name: "Spring",
    rating: 4.5,
    business: "Boot",
    categories: [
      { label: "data", value: 4.0 },
      { label: "Clarity", value: 4.0 },
      { label: "Technical ", value: 4.0 },
      { label: "Study", value: 4.0 },
      { label: "XYZ", value: 5.0 },
      { label: "XYZ", value: 5.0 }
    ],
    date: "xx/mm/2025"
  },
  {
    name: "JPA",
    rating: 3.5,
    business: "DATA BASE",
    categories: [
      { label: "CARD", value: 5.0 },
      { label: "Infrastructure", value: 2.0 },
      { label: "Colums", value: 4.0 },
      { label: "XYZ", value: 3.0 },
      { label: "Entry Process", value: 3.0 },
      { label: "XYZ", value: 3.0 }
    ],
    date: "DD/MM/2025"
  },
  {
    name: "RS",
    rating: 5.0,
    business: "XYZ",
    categories: [
      { label: "Hygiene", value: 5.0 },
      { label: "Food Quality", value: 5.0 },
      { label: "Accessibility", value: 5.0 },
      { label: "Service Quality", value: 5.0 },
      { label: "Pricing", value: 5.0 },
      { label: "Value For Money", value: 5.0 }
    ],
    date: "01/12/2025"
  }
];


ngOnInit() {

  this.cards = [...this.cards, ...this.cards];

  setInterval(() => this.next(), 3000);
}

next() {
  this.currentIndex++;


  if (this.currentIndex >= this.cards.length ) {
    
   
    setTimeout(() => {

    
      this.disableTransition();

     
      this.currentIndex = 0;

    
      this.enableTransition();

    }, ); 
  }
}

disableTransition() {
  const track = document.querySelector('.slider-track') as HTMLElement;
  track.style.transition = "none";
}

enableTransition() {
  setTimeout(() => {
    const track = document.querySelector('.slider-track') as HTMLElement;
    track.style.transition = "transform 0.6s ease";
  });
}


}
