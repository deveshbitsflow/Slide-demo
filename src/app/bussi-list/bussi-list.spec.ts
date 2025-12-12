import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BussiList } from './bussi-list';

describe('BussiList', () => {
  let component: BussiList;
  let fixture: ComponentFixture<BussiList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BussiList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BussiList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
