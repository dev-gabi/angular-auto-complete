import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AboutContent } from '../models/about-content.model';

@Injectable({
  providedIn: 'root'
})
export class AboutService {

  http = inject(HttpClient);

  getAboutContent(): Observable<AboutContent> {
    return this.http.get<AboutContent>('https://jsonplaceholder.typicode.com/posts/1');
  }
}
