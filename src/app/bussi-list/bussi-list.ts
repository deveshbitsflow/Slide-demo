import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bussi-list',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './bussi-list.html',
  styleUrl: './bussi-list.css',
})
export class BussiList {

  showModal = true;

  formData = {
    name: '',
    contact: '',
    email: '',
    businessName: '',
    website: '',
    category: '',
    subCategory: ''
  };

  closeModal() {
    this.showModal = false;
    this.resetForm();
  }

  resetForm() {
    this.formData = {
      name: '',
      contact: '',
      email: '',
      businessName: '',
      website: '',
      category: '',
      subCategory: ''
    };
  }
 
}

