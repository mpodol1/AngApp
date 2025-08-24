import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: true, 
  template: `
    <button class="square">{{ value }}</button>
    <h1>Hello from Square Component</h1>
  `,
  styles: [`
    .square {
      width: 60px;
      height: 60px;
      font-size: 24px;
      margin: 2px;
      background: #fff;
      border: 1px solid #999;
      cursor: pointer;
    }
  `]
})
export class AppSquareComponent {
  @Input() value: string | null = null;
}