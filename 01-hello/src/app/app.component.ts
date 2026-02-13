import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { FormsModule } from '@angular/forms';
import { LifeCycleDemoComponent } from './life-cycle-demo/life-cycle-demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HomeComponent, LoginComponent, FormsModule, LifeCycleDemoComponent],

  templateUrl: './app.component.html',
  //template:`<h1> I am App Component </h1>`, 
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Favorite company';
  isDisabled: boolean = true;
}
