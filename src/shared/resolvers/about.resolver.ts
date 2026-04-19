import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { map, Observable, of } from 'rxjs';
import { AboutService } from '../../about/services/about.service';

export const aboutResolver: ResolveFn<Observable<string> | undefined> = (route, state) => {
  const aboutService = inject(AboutService);
  const content = aboutService.getAboutContent().pipe(map((res) => res.body));

  if (content) return content;
  return undefined;
};
