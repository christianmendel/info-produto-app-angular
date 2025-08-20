import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list-line-point-scroll',
  templateUrl: './list-line-point-scroll.component.html',
  styleUrls: ['./list-line-point-scroll.component.css'],
})
export class ListLinePointScrollComponent {
  @Input() backgroundPoint = 'white';
  @Input() listScrollItems: any;
  @Input() item: any;
}
