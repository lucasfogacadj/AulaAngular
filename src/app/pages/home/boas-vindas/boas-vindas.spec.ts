import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoasVindas } from './boas-vindas';

describe('BoasVindas', () => {
  let component: BoasVindas;
  let fixture: ComponentFixture<BoasVindas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoasVindas],
    }).compileComponents();

    fixture = TestBed.createComponent(BoasVindas);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the welcome message', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h2')?.textContent).toContain(component.titulo);
    expect(compiled.textContent).toContain(component.mensagem);
  });
});
