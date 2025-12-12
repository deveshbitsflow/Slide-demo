 import { Component } from '@angular/core';
 import { CommonModule } from '@angular/common';

  import { MatCardModule } from '@angular/material/card';
  import '@angular/localize/init';
import { Ticker } from '../ticker/ticker';
import { Card } from '../card/card';
import { ReviewCard } from "../review-card/review-card";
import { Brands } from '../brands/brands';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [MatCardModule, CommonModule, Ticker, Card, ReviewCard,Brands,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
}
