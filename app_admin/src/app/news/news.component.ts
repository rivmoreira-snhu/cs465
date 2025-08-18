import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent {
newsItems = [
  {
    title: 'Travlr Expands to New Destinations',
    content: 'We’re thrilled to announce our expansion into five new tropical destinations for the upcoming travel season. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    date: '2024-06-15'
  },
  {
    title: 'Safety Protocols Updated',
    content: 'In light of recent travel advisories, we’ve updated our safety protocols. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.',
    date: '2024-07-03'
  }
];
}
