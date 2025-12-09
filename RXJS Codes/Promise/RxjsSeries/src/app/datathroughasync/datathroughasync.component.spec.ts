import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatathroughasyncComponent } from './datathroughasync.component';

describe('DatathroughasyncComponent', () => {
  let component: DatathroughasyncComponent;
  let fixture: ComponentFixture<DatathroughasyncComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatathroughasyncComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatathroughasyncComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
