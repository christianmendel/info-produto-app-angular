import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-image-carrossel',
  templateUrl: './image-carrossel.component.html',
  styleUrls: ['./image-carrossel.component.css'],
})
export class ImageCarrosselComponent implements OnInit {
  ngOnInit() {
    this.showSlide(this.currentIndex);

    this.autoSlide();
  }

  @Input() resultsPeople: any[] = [];

  currentIndex = 0;

  showSlide(index: number) {
    this.currentIndex = index;
  }

  autoSlide() {
    setInterval(() => {
      this.clickRight();
    }, 5000);
  }

  clickRight() {
    this.currentIndex = (this.currentIndex + 1) % this.resultsPeople.length;
  }

  clickLeft() {
    this.currentIndex =
      (this.currentIndex - 1 + this.resultsPeople.length) %
      this.resultsPeople.length;
  }
}
