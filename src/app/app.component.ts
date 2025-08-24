import { Component } from '@angular/core';
import { AppSquareComponent } from "./square.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppSquareComponent],  // 👈 import standalone component
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'myapp2';
}