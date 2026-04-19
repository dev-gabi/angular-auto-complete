import { TestBed } from '@angular/core/testing';

import { IndtroductionService } from './indtroduction.service';

describe('IndtroductionService', () => {
  let service: IndtroductionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IndtroductionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
