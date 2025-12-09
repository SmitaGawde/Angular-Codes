import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatathroughpromiseComponent } from './datathroughpromise.component';

describe('DatathroughpromiseComponent', () => {
  let component: DatathroughpromiseComponent;
  let fixture: ComponentFixture<DatathroughpromiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatathroughpromiseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatathroughpromiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
