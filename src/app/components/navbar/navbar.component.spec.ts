
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { NavbarComponent } from './navbar.component';
import { TranslationService } from '../../services/translation.service';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let translation: TranslationService;

  const originalInnerHeight = window.innerHeight;
  const originalScrollY = window.scrollY;
  const originalDocumentScrollHeight = document.documentElement.scrollHeight;
  const originalBodyScrollHeight = document.body.scrollHeight;

  beforeEach(async () => {
    localStorage.removeItem('lang');

    await TestBed.configureTestingModule({
      imports: [NavbarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    translation = TestBed.inject(TranslationService);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();

    Object.defineProperty(window, 'innerHeight', {
      value: originalInnerHeight,
      configurable: true
    });

    Object.defineProperty(window, 'scrollY', {
      value: originalScrollY,
      configurable: true
    });

    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: originalDocumentScrollHeight,
      configurable: true
    });

    if (document.body) {
      Object.defineProperty(document.body, 'scrollHeight', {
        value: originalBodyScrollHeight,
        configurable: true
      });
    }

    fixture.destroy();
  });

  function initializeComponent(): void {
    component.ngAfterViewInit();

    // Evita que el periodo de gracia afecte a los tests de scroll.
    component['initializedAt'] = Date.now() - 1000;
  }

  function setScrollPosition(
    scrollY: number,
    innerHeight = 1000,
    documentHeight = 10000
  ): void {
    Object.defineProperty(window, 'scrollY', {
      value: scrollY,
      configurable: true
    });

    Object.defineProperty(window, 'innerHeight', {
      value: innerHeight,
      configurable: true
    });

    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: documentHeight,
      configurable: true
    });

    Object.defineProperty(document.body, 'scrollHeight', {
      value: documentHeight,
      configurable: true
    });
  }

  function mockSections(
    sections: Record<string, { top: number; bottom: number } | null>
  ): void {
    jest.spyOn(document, 'getElementById').mockImplementation((id: string) => {
      const section = sections[id];

      if (!section) {
        return null;
      }

      return {
        getBoundingClientRect: () => ({
          top: section.top,
          bottom: section.bottom
        })
      } as HTMLElement;
    });
  }

  function flagButtons() {
    return fixture.debugElement
      .queryAll(By.css('button[type="button"]'))
      .filter(button =>
        button.nativeElement.getAttribute('aria-label') === 'Switch to English' ||
        button.nativeElement.getAttribute('aria-label') === 'Cambiar a Español'
      );
  }

  function activeFlagLabels(): string[] {
    return flagButtons()
      .filter(button => button.nativeElement.classList.contains('active'))
      .map(button => button.nativeElement.getAttribute('aria-label'));
  }

  describe('creation and rendering', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should render nav items from translation data', () => {
      fixture.detectChanges();

      const links = fixture.debugElement.queryAll(By.css('nav a'));

      expect(links.length).toBe(
        translation.data().navbar.navItems.length
      );
    });

    it('should expose the current language', () => {
      expect(component.currentLang).toBe(translation.language());
    });

    it('should mark #home as active by default', () => {
      expect(component.isActive('#home')).toBe(true);
      expect(component.isActive('#about')).toBe(false);
    });

    it('should return true only for the active section', () => {
      component['setActiveSection']('#about');

      expect(component.isActive('#about')).toBe(true);
      expect(component.isActive('#home')).toBe(false);
    });
  });

  describe('mobile menu', () => {
    it('should toggle the mobile menu open and closed', () => {
      expect(component.isMenuOpen()).toBe(false);

      component.toggleMenu();
      expect(component.isMenuOpen()).toBe(true);

      component.toggleMenu();
      expect(component.isMenuOpen()).toBe(false);
    });

    it('should render the mobile menu when opened', () => {
      component.toggleMenu();
      fixture.detectChanges();

      expect(
        fixture.debugElement.query(By.css('[class*="md:hidden"]'))
      ).toBeTruthy();
    });

    it('should close the menu', () => {
      component.toggleMenu();
      component.closeMenu();

      expect(component.isMenuOpen()).toBe(false);
    });
  });

  describe('navigation', () => {
    it('should scroll to a section and close the menu', () => {
      const scrollIntoView = jest.fn();

      jest.spyOn(document, 'getElementById').mockReturnValue({
        scrollIntoView
      } as unknown as HTMLElement);

      const preventDefault = jest.fn();
      const event = { preventDefault } as unknown as MouseEvent;

      component.toggleMenu();
      component.scrollToSection(event, '#about');

      expect(preventDefault).toHaveBeenCalled();
      expect(document.getElementById).toHaveBeenCalledWith('about');
      expect(scrollIntoView).toHaveBeenCalledWith({
        behavior: 'smooth'
      });
      expect(component.activeSection()).toBe('#about');
      expect(component.isMenuOpen()).toBe(false);
    });

    it('should handle navigation when the section does not exist', () => {
      jest.spyOn(document, 'getElementById').mockReturnValue(null);

      const preventDefault = jest.fn();
      const event = { preventDefault } as unknown as MouseEvent;

      component.toggleMenu();
      component.scrollToSection(event, '#missing');

      expect(preventDefault).toHaveBeenCalled();
      expect(component.activeSection()).toBe('#missing');
      expect(component.isMenuOpen()).toBe(false);
    });

    it('should set the active section without updating it when already active', () => {
      const activeSection = component.activeSection;

      component['setActiveSection']('#home');

      expect(component.activeSection).toBe(activeSection);
      expect(component.activeSection()).toBe('#home');
    });
  });

  describe('language', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should mark only the English flags as active initially', () => {
      expect(translation.language()).toBe('en');

      const active = activeFlagLabels();

      expect(active.length).toBe(2);
      expect(active.every(label => label === 'Switch to English')).toBe(true);

      const englishButtons = flagButtons().filter(
        button => button.nativeElement.getAttribute('aria-label') === 'Switch to English'
      );

      const spanishButtons = flagButtons().filter(
        button => button.nativeElement.getAttribute('aria-label') === 'Cambiar a Español'
      );

      expect(englishButtons.length).toBe(2);
      expect(spanishButtons.length).toBe(2);

      englishButtons.forEach(button => {
        expect(button.nativeElement.classList).toContain('active');
      });

      spanishButtons.forEach(button => {
        expect(button.nativeElement.classList).not.toContain('active');
      });
    });

    it('should move the active class to Spanish after switching language', () => {
      component.setLanguage('es');
      fixture.detectChanges();

      expect(translation.language()).toBe('es');

      const active = activeFlagLabels();

      expect(active.length).toBe(2);
      expect(active.every(label => label === 'Cambiar a Español')).toBe(true);

      const englishButtons = flagButtons().filter(
        button => button.nativeElement.getAttribute('aria-label') === 'Switch to English'
      );

      const spanishButtons = flagButtons().filter(
        button => button.nativeElement.getAttribute('aria-label') === 'Cambiar a Español'
      );

      englishButtons.forEach(button => {
        expect(button.nativeElement.classList).not.toContain('active');
      });

      spanishButtons.forEach(button => {
        expect(button.nativeElement.classList).toContain('active');
      });
    });

    it('should close the menu after changing language', () => {
      component.toggleMenu();
      component.setLanguage('es');

      expect(translation.language()).toBe('es');
      expect(component.isMenuOpen()).toBe(false);
    });

    it('should switch to Spanish through the language button', () => {
      const spanishButton = flagButtons().find(
        button => button.nativeElement.getAttribute('aria-label') === 'Cambiar a Español'
      );

      spanishButton?.nativeElement.click();

      expect(translation.language()).toBe('es');
    });
  });

  describe('initialization and destruction', () => {
    it('should register scroll and resize listeners outside Angular', () => {
      const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
      const scrollToSpy = jest.spyOn(window, 'scrollTo').mockImplementation(() => { });

      component.ngAfterViewInit();

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'scroll',
        expect.any(Function),
        { passive: true }
      );

      expect(addEventListenerSpy).toHaveBeenCalledWith(
        'resize',
        expect.any(Function),
        { passive: true }
      );

      expect(scrollToSpy).toHaveBeenCalledWith({
        top: 0,
        behavior: 'instant'
      });
    });

    it('should remove scroll and resize listeners on destroy', () => {
      const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

      component.ngAfterViewInit();
      component.ngOnDestroy();

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        'scroll',
        expect.any(Function)
      );

      expect(removeEventListenerSpy).toHaveBeenCalledWith(
        'resize',
        expect.any(Function)
      );
    });

    it('should cancel a pending animation frame on destroy', () => {
      const cancelSpy = jest.spyOn(window, 'cancelAnimationFrame');

      component['scrollFrameId'] = 42;
      component.ngOnDestroy();

      expect(cancelSpy).toHaveBeenCalledWith(42);
      expect(component['scrollFrameId']).toBe(0);
    });

    it('should not cancel an animation frame when none is pending', () => {
      const cancelSpy = jest.spyOn(window, 'cancelAnimationFrame');

      component['scrollFrameId'] = 0;
      component.ngOnDestroy();

      expect(cancelSpy).not.toHaveBeenCalled();
    });

    it('should not initialize when window is undefined', () => {
      const originalWindow = globalThis.window;

      Object.defineProperty(globalThis, 'window', {
        value: undefined,
        writable: true,
        configurable: true
      });

      expect(() => component.ngAfterViewInit()).not.toThrow();

      Object.defineProperty(globalThis, 'window', {
        value: originalWindow,
        writable: true,
        configurable: true
      });
    });

    it('should not destroy browser listeners when window is undefined', () => {
      const originalWindow = globalThis.window;

      Object.defineProperty(globalThis, 'window', {
        value: undefined,
        writable: true,
        configurable: true
      });

      expect(() => component.ngOnDestroy()).not.toThrow();

      Object.defineProperty(globalThis, 'window', {
        value: originalWindow,
        writable: true,
        configurable: true
      });
    });
  });

  describe('scroll scheduling', () => {
    it('should schedule a scroll update using requestAnimationFrame', () => {
      const callback = jest.fn();
      const requestSpy = jest
        .spyOn(window, 'requestAnimationFrame')
        .mockImplementation((cb: FrameRequestCallback) => {
          callback.mockImplementation(() => cb(0));
          return 123;
        });

      const scrollSpy = jest.spyOn(component, 'onWindowScroll');

      component['scheduleScrollUpdate']();

      expect(requestSpy).toHaveBeenCalled();
      expect(component['scrollFrameId']).toBe(123);

      callback();

      expect(component['scrollFrameId']).toBe(0);
      expect(scrollSpy).toHaveBeenCalled();
    });

    it('should not schedule another frame when one is already pending', () => {
      const requestSpy = jest.spyOn(window, 'requestAnimationFrame');

      component['scrollFrameId'] = 1;
      component['scheduleScrollUpdate']();

      expect(requestSpy).not.toHaveBeenCalled();
    });
  });

  describe('scroll initialization grace period', () => {
    it('should ignore scroll updates during the initialization grace period', () => {
      component['initializedAt'] = Date.now();

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#home');
    });

    it('should process scroll updates after the grace period', () => {
      component['initializedAt'] = Date.now() - 1000;

      setScrollPosition(1000);
      mockSections({
        home: { top: -1000, bottom: 100 },
        about: { top: 100, bottom: 800 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#about');
    });
  });

  describe('active section detection', () => {
    beforeEach(() => {
      initializeComponent();
      setScrollPosition(1000);
    });

    it('should select the section containing the viewport anchor', () => {
      mockSections({
        home: { top: -1000, bottom: -100 },
        about: { top: 100, bottom: 800 },
        experience: { top: 900, bottom: 1500 },
        projects: { top: 1600, bottom: 2200 },
        contact: { top: 2300, bottom: 3000 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#about');
    });

    it('should select the last section that has passed the viewport anchor', () => {
      mockSections({
        home: { top: -2000, bottom: -1000 },
        about: { top: -900, bottom: -100 },
        experience: { top: 400, bottom: 900 },
        projects: { top: 1000, bottom: 1500 },
        contact: { top: 1600, bottom: 2200 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#about');
    });
    it('should fall back to #home when no section has passed the anchor', () => {
      mockSections({
        home: { top: 500, bottom: 1500 },
        about: { top: 1600, bottom: 2000 },
        experience: { top: 2100, bottom: 2600 },
        projects: { top: 2700, bottom: 3200 },
        contact: { top: 3300, bottom: 3800 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#home');
    });

    it('should skip sections that do not exist', () => {
      mockSections({
        home: null,
        about: { top: 100, bottom: 800 },
        experience: { top: 900, bottom: 1500 },
        projects: { top: 1600, bottom: 2200 },
        contact: { top: 2300, bottom: 3000 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#about');
    });

    it('should skip elements without getBoundingClientRect', () => {
      jest.spyOn(document, 'getElementById').mockReturnValue({
        offsetTop: 100
      } as HTMLElement);

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#home');
    });

    it('should not update the active section when it is already correct', () => {
      component['setActiveSection']('#about');

      mockSections({
        home: { top: -1000, bottom: -100 },
        about: { top: 100, bottom: 800 },
        experience: { top: 900, bottom: 1500 },
        projects: { top: 1600, bottom: 2200 },
        contact: { top: 2300, bottom: 3000 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#about');
    });
  });

  describe('document bottom detection', () => {
    beforeEach(() => {
      initializeComponent();
    });

    it('should select the last navigation section when reaching the document bottom', () => {
      setScrollPosition(2200, 800, 3000);

      component.onWindowScroll();

      const lastItem = translation.data().navbar.navItems.at(-1);

      expect(component.activeSection()).toBe(lastItem?.href);
    });

    it('should not select the last section when the document is not scrollable', () => {
      setScrollPosition(0, 800, 800);

      mockSections({
        home: { top: 0, bottom: 1000 },
        about: { top: 1100, bottom: 1600 },
        experience: { top: 1700, bottom: 2200 },
        projects: { top: 2300, bottom: 2800 },
        contact: { top: 2900, bottom: 3400 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#home');
    });

    it('should not select the last section when not close enough to the bottom', () => {
      setScrollPosition(2100, 800, 3000);

      mockSections({
        home: { top: -2100, bottom: -1100 },
        about: { top: -1000, bottom: -100 },
        experience: { top: 100, bottom: 700 },
        projects: { top: 800, bottom: 1400 },
        contact: { top: 1500, bottom: 2100 }
      });

      component.onWindowScroll();

      expect(component.activeSection()).toBe('#experience');
    });

    it('should use zero when document body is null', () => {
      const originalBody = document.body;

      try {
        Object.defineProperty(document, 'body', {
          value: null,
          configurable: true
        });

        Object.defineProperty(document.documentElement, 'scrollHeight', {
          value: 3000,
          configurable: true
        });

        Object.defineProperty(window, 'innerHeight', {
          value: 800,
          configurable: true
        });

        Object.defineProperty(window, 'scrollY', {
          value: 0,
          configurable: true
        });

        mockSections({
          home: { top: 0, bottom: 1000 },
          about: { top: 1100, bottom: 1600 },
          experience: { top: 1700, bottom: 2200 },
          projects: { top: 2300, bottom: 2800 },
          contact: { top: 2900, bottom: 3400 }
        });

        expect(() => component.onWindowScroll()).not.toThrow();
        expect(component.activeSection()).toBe('#home');
      } finally {
        Object.defineProperty(document, 'body', {
          value: originalBody,
          configurable: true
        });
      }
    });
  });

  describe('SSR scenarios', () => {
    const originalWindow = globalThis.window;

    afterEach(() => {
      Object.defineProperty(globalThis, 'window', {
        value: originalWindow,
        writable: true,
        configurable: true
      });
    });

    it('should handle ngAfterViewInit when window is undefined', () => {
      Object.defineProperty(globalThis, 'window', {
        value: undefined,
        writable: true,
        configurable: true
      });

      expect(() => component.ngAfterViewInit()).not.toThrow();
    });

    it('should handle ngOnDestroy when window is undefined', () => {
      Object.defineProperty(globalThis, 'window', {
        value: undefined,
        writable: true,
        configurable: true
      });

      expect(() => component.ngOnDestroy()).not.toThrow();
    });

    it('should handle onWindowScroll when window is undefined', () => {
      Object.defineProperty(globalThis, 'window', {
        value: undefined,
        writable: true,
        configurable: true
      });

      expect(() => component.onWindowScroll()).not.toThrow();
    });
  });
});
