import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UrlButtonComponent } from '../shared/components/button/url-button.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, UrlButtonComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 't';
}
