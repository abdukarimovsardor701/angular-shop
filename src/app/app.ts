import { Component, signal } from '@angular/core';
import { Navbar } from './shared/navbar/navbar';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, Navbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('shop');
}
