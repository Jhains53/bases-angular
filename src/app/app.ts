import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./pages/components/shared/navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html'
})
export class App {
  protected title = 'Fernando Herrera';
}
