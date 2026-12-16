import { Component, signal } from '@angular/core';
import { useTranslation } from '../../services/translation.service';
import { replaceYearsPlaceholder } from '../../core/data/cv-data';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly data = useTranslation().data;
  readonly resolveText = replaceYearsPlaceholder;

  readonly expandedCategory = signal<string | null>(null);

  readonly selectedSkill = signal<{ name: string; description: string } | null>(null);

  toggleCategory(title: string): void {
    this.expandedCategory() === title ? this.expandedCategory.set(null) : this.expandedCategory.set(title);
  }

  isCategoryExpanded(title: string): boolean {
    return this.expandedCategory() === title;
  }

  isSkillSelected(skillName: string): boolean {
    return this.selectedSkill()?.name === skillName;
  }

  selectSkill(skill: { name: string; description: string }): void {
    this.selectedSkill.set(skill);
  }

  getSkillIcon(skill: string): string {
    const icons: Record<string, string> = {
      Angular: `
        <svg class="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>`,
      TypeScript: `
        <svg class="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <path d="M7 8l5 5 5-5"/>
          <path d="M12 13V21"/>
        </svg>`,
      JavaScript: `
        <svg class="w-4 h-4 text-yellow-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18"/>
          <path d="M7 8l5 5 5-5M7 16l5-5 5 5"/>
        </svg>`,
      RxJS: `
        <svg class="w-4 h-4 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 2v20M2 12h20"/>
        </svg>`,
      'Angular Signals': `
        <svg class="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
          <circle cx="12" cy="12" r="1" fill="currentColor"/>
        </svg>`,
      Ionic: `
        <svg class="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
        </svg>`,
      Jest: `
        <svg class="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.391 2.86 8.12 6.84 9.58l.52-1.02c-1.79-.87-2.94-2.73-2.94-4.78 0-1.61.99-3.01 2.44-3.64 1.29-.55 2.73-.18 3.66.67.66.56.96 1.43.48 2.27-.46.8-1.36 1.32-2.36 1.32-.48 0-.94-.17-1.31-.48-.75-.64-1.13-1.58-.96-2.58.18-1.04 1.04-1.84 2.12-1.84.87 0 1.58.57 1.9 1.36l-.52 1.02c-.33-.16-.69-.24-1.06-.24-.48 0-.87.29-1.06.73s.1.83.48 1.36c.39.53.98.87 1.64.87.48 0 .87-.24 1.16-.61.58-.74.92-1.65.92-2.67 0-1.35-.81-2.51-2.01-2.98-1.18-.46-2.47-.18-3.34.79-.88 1.01-1.16 2.34-.54 3.55.43.84 1.29 1.36 2.24 1.36.29 0 .58-.06.86-.17.58-.24 1.06-.72 1.36-1.29l.52 1.02c-.48.94-1.29 1.58-2.3 1.58-.87 0-1.64-.48-2.12-1.29-.48-.81-.73-1.77-.73-2.78 0-1.09.43-2.12 1.21-2.81.79-.69 1.77-1.09 2.81-1.09 1.17 0 2.24.58 2.9 1.46.42.55.62 1.25.51 2.01-.11.76-.69 1.36-1.46 1.58-.58.17-1.17.29-1.77.29/>
        </svg>`,
      NgRx: `
        <svg class="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>
          <path d="M7 12h10M12 7v10"/>
        </svg>`,
      Storybook: `
        <svg class="w-4 h-4 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>`,
    };
    return icons[skill] || '';
  }

  getCategoryIcon(iconName: string): string {
    const icons: Record<string, string> = {
      code: `
        <svg class="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>`,
      layers: `
        <svg class="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polygon points="12 17 2 22 12 27 22 22"/>
          <polyline points="2 7 12 12 22 7"/>
          <polyline points="2 22 12 27 22 22"/>
        </svg>`,
      'shield-check': `
        <svg class="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7 c0 6 8 10 8 10"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>`,
      link: `
        <svg class="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.73"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.73"/>
        </svg>`,
    };
    return icons[iconName] || '';
  }
}

