import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
import { GoogleMapsModule } from '@angular/google-maps';
@Component({
  selector: 'app-map-component',
  standalone:true,
  imports: [RouterLink,RouterModule,GoogleMapsModule],
  templateUrl: './map-component.html',
  styleUrl: './map-component.css',
})
export class MapComponent {
  
  center = {
  lat: 28.6195001,
  lng: 77.4384001
};

marker = {
  position: {
    lat: 28.6195001,
    lng: 77.4384001
  },
  title: 'BitsFlow Technologies – Ghaziabad'
};
}


