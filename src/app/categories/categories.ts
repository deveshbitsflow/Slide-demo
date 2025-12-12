import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { RouterLink } from "@angular/router";
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-categories',
  imports: [Footer, RouterLink,RouterModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {

}
