import { TestBed } from '@angular/core/testing';

import { BaseeHttp } from './basee-http';

describe('BaseeHttp', () => {
  let service: BaseeHttp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BaseeHttp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
