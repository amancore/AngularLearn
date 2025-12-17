import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Admin } from './pages/admin/admin';
import { User } from './pages/user/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Admin,User], // imported the class of the Admin component
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app');
}
