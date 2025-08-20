import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.css'],
})
export class CardListComponent {
  @Input() learnItems: {
    title: string;
    image: string;
    description: string;
    icon: string;
    isBonus: boolean;
  }[] = [];
}
