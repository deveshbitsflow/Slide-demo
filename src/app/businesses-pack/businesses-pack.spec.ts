import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessesPack } from './businesses-pack';

describe('BusinessesPack', () => {
  let component: BusinessesPack;
  let fixture: ComponentFixture<BusinessesPack>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessesPack]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessesPack);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
