import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-meals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meals.component.html',
  styleUrl: './meals.component.css'
})
export class MealsComponent {
meals = [
  {
    name: 'Continental Breakfast',
    description: 'Includes fresh pastries, fruits, cereals, and coffee or tea.',
    price: '$12.99'
  },
  {
    name: 'Italian Pasta Buffet',
    description: 'Selection of penne, spaghetti, and linguine with classic sauces like marinara, alfredo, and pesto.',
    price: '$19.99'
  },
  {
    name: 'Seafood Dinner',
    description: 'Fresh catch of the day served with roasted vegetables and wild rice.',
    price: '$28.50'
  }
];

}

