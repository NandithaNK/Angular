import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  caption = "Win the world"
  getGreeting(): string {
    return "Hello Angular";
  }
  onClick(): void{
    alert("You clicked a button");
  }
}
