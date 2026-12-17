import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExperienceComponent } from './experience.component';
import { TranslationService } from '../../services/translation.service';

describe('ExperienceComponent', () => {
  let component: ExperienceComponent;
  let fixture: ComponentFixture<ExperienceComponent>;
  let translation: TranslationService;

  beforeEach(async () => {
    localStorage.removeItem('lang');
    await TestBed.configureTestingModule({
      imports: [ExperienceComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceComponent);
    component = fixture.componentInstance;
    translation = TestBed.inject(TranslationService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the section eyebrow and title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(translation.data().experience.eyebrow);
    expect(compiled.textContent).toContain(translation.data().experience.title);
  });

  it('should render the current company badge and all experiences', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(translation.data().experience.currentBadge);
        for (const item of translation.data().experience.experiences) {
      expect(compiled.textContent).toContain(item.company);
    }
  });

  it('should render the description of every experience', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    for (const item of translation.data().experience.experiences) {
      expect(compiled.textContent).toContain(item.description);
    }
  });

  it('should render every achievement of every experience', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    for (const item of translation.data().experience.experiences) {
      for (const achievement of item.achievements) {
        expect(compiled.textContent).toContain(achievement);
      }
    }
  });

  it('should render every technology chip of every experience', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    for (const item of translation.data().experience.experiences) {
      for (const tech of item.technologies) {
        expect(compiled.textContent).toContain(tech);
      }
    }
  });

  it('should reflect the enriched NTT DATA responsibilities in the view', () => {
    localStorage.removeItem('lang');
    translation.setLanguage('es');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Angular 18');
    expect(compiled.textContent).toContain('Jenkins');
    expect(compiled.textContent).toContain(' Trayectoria  Experiencia laboral  Más de 6 años desarrollando soluciones frontend en entornos empresariales  Senior Frontend Engineer NTT DATA Actual  📅 07/2024 - Presente · 📍 Sevilla, España  Desarrollo y mantengo aplicaciones empresariales de contabilidad financiera y tesorería con Angular y TypeScript. Soy el único desarrollador frontend de mi proyecto actual, con autonomía en la implementación de soluciones frontend y coordinación directa con el arquitecto de software, el equipo backend y el cliente. ▹Migración de dos aplicaciones en producción desde Angular 18 y Angular 19 hasta Angular 22, manteniendo su funcionalidad durante el proceso de modernización.▹Actualización de dependencias y librerías, resolución de incompatibilidades y adaptación de componentes, formularios, Angular Signals y mecanismos de detección de cambios.▹Migración de las suites de pruebas existentes de Jasmine a Jest, incluyendo la instalación, configuración y adaptación de tests unitarios, mocks y espías.▹Implementación de mecanismos de carga progresiva y renderizado incremental para optimizar aplicaciones que gestionan conjuntos de datos de millones de registros, utilizando ChangeDetectionStrategy.OnPush y otras técnicas de optimización.▹Optimización de los procesos de exportación a Excel para mejorar su rendimiento.▹Implementación de la detección del contexto de ejecución dentro de un iframe y adaptación de la interfaz, incluyendo la ocultación de la navegación propia cuando la aplicación se integra en el entorno del cliente.▹Trabajo con autonomía técnica como único desarrollador frontend del proyecto, participando en decisiones de implementación y coordinándome con los equipos implicados. Angular  TypeScript  RxJS  Angular Signals  Jenkins  Jest  REST APIs  Frontend Developer Deloitte 📅 09/2020 - 06/2024 · 📍 Sevilla, España  Inicié mi trayectoria en Deloitte mediante una beca en septiembre de 2020, evolucionando a Junior Developer en enero de 2021 y posteriormente a Frontend Developer. Durante esta etapa trabajé en el desarrollo y mantenimiento de aplicaciones web con Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 y SCSS. Participé en la construcción de arquitecturas frontend modulares, el desarrollo de componentes reutilizables y la evolución de una librería compartida de interfaz documentada con Storybook. También trabajé en la integración con servicios backend mediante APIs REST y en colaboración con equipos multidisciplinares siguiendo metodologías ágiles. ▹Desarrollo y mantenimiento de aplicaciones web utilizando Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 y SCSS.▹Implementación de estructuras frontend modulares, priorizando la reutilización de código y la mantenibilidad de las aplicaciones.▹Desarrollo y mantenimiento de una librería compartida de componentes UI, documentada con Storybook y utilizada en diferentes aplicaciones.▹Implementación de interfaces responsivas y adaptadas a distintos dispositivos y resoluciones.▹Integración de aplicaciones frontend con servicios backend mediante APIs REST.▹Colaboración con equipos backend en la integración de aplicaciones con servicios desarrollados en Java y MySQL.▹Participación en equipos multidisciplinares y ciclos de desarrollo basados en metodologías ágiles. Angular  Ionic  Storybook  SCSS  Java  MySQL  REST APIs ');
  });
});

