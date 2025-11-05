import { TestBed } from '@angular/core/testing';

import { TimeTracker } from './time-tracker';

describe('TimeTracker', () => {
  let service: TimeTracker;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TimeTracker);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
