import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-action',
  templateUrl: './button-action.component.html',
  styleUrls: ['./button-action.component.css'],
})
export class ButtonActionComponent {
  @Input() title = '';

  click() {
    window.location.href = 'https://bit.ly/3SkuWMO';
  }
}
