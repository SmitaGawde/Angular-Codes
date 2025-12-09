import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobilenotificationComponent } from './mobilenotification.component';

describe('MobilenotificationComponent', () => {
  let component: MobilenotificationComponent;
  let fixture: ComponentFixture<MobilenotificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobilenotificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MobilenotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
