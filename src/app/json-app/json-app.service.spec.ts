/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { JsonAppService } from './json-app.service';

describe('Service: JsonApp', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [JsonAppService]
    });
  });

  it('should ...', inject([JsonAppService], (service: JsonAppService) => {
    expect(service).toBeTruthy();
  }));
});
