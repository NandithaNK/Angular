import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

     caption= 'Win the world';
    
   getGreeting(): string {
    return 'Hello, Angular 17!';
  }
  onClick(): void {
    alert
}

}