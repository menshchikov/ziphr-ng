import { Component } from '@angular/core';
import {MenuComponent} from "./components/menu/menu.component";
import {RouterOutlet} from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [
    RouterOutlet,
    MenuComponent,
  ]
})
export class AppComponent {
  title = 'ziphr';
}
