import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatathroughapiComponent } from './datathroughapi.component';

describe('DatathroughapiComponent', () => {
  let component: DatathroughapiComponent;
  let fixture: ComponentFixture<DatathroughapiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatathroughapiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatathroughapiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
