import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TranslationService } from '../../services/translation.service';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;
  let translation: TranslationService;

  beforeEach(async () => {
    localStorage.removeItem('lang');
    await TestBed.configureTestingModule({
      imports: [AboutComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    translation = TestBed.inject(TranslationService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the section eyebrow and title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(translation.data().about.eyebrow);
    expect(compiled.textContent).toContain(translation.data().about.title);
  });

  it('should render skill categories', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    for (const category of translation.data().about.skillCategories) {
      expect(compiled.textContent).toContain(category.title);
    }
  });

  it('should update texts when language switches to Spanish', () => {
    translation.setLanguage('es');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(' Sobre mí  Desarrollo frontend para aplicaciones empresariales complejas  Angular, TypeScript y RxJS aplicados al desarrollo de soluciones escalables y de alto rendimiento.  01  Desarrollo Frontend  Angular  TypeScript  JavaScript  RxJS  Angular Signals  Ionic  02  Arquitectura Frontend  Arquitectura Modular  Componentes Reutilizables  Componentes Standalone  Gestión de Estado  NgRx  03  Ingeniería y Calidad  Optimización de Rendimiento  Detección de Cambios  Testing Automatizado  Jest  Diseño Responsivo  04  Integración y Herramientas de Desarrollo  APIs REST  Integración con IFrame  Storybook  Git  Flujos de CI/CD Educación e Idiomas C  Certificación Oficial de Angular (Nivel 2)  ↗  E  Técnico Superior en Desarrollo de Aplicaciones Web (DAW)  ADA ITS Sevilla · 2018 - 2020  Español  Nativo  Inglés  B2 - Competencia profesional ');
  });
});

