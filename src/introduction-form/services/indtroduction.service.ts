import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { IntroductionDataResponse } from '../models/introduction-data-response.model';

@Injectable({
  providedIn: 'root'
})
export class IndtroductionService {

  httpClient = inject(HttpClient);
  api = 'https://dummyjson.com/quotes';
  apiResponse = of(['tel-aviv', 'jerusalem', 'tel-mond']);


  getStepData(stepNum: number) {
    return this.httpClient.get<IntroductionDataResponse>(`${this.api}/${stepNum}`)
  }

  getFilteredCities(filter: string): Observable<string[] | undefined> {
    if (!filter) return of(undefined);

    return this.apiResponse.pipe(map(res => res.filter(c => c.includes(filter))));
  }

  getInitialCities() {
    return this.apiResponse;
  }
}
