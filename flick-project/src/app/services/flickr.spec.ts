import { TestBed } from '@angular/core/testing';

import { Flickr } from './flickr';

describe('Flickr', () => {
  let service: Flickr;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Flickr);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
