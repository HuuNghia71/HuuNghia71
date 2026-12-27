import { Component, HostListener, signal } from '@angular/core';
import { PROFILE_DATA } from '../../core/data/profile.data';
import { ProjectItem } from '../../core/models/profile.model';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { ProjectArchitectureComponent } from './project-architecture/project-architecture';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ScrollRevealDirective, ProjectArchitectureComponent],
  templateUrl: './projects.html',
})
export class ProjectsComponent {
  readonly projects = PROFILE_DATA.projects;
  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly activeTab = signal<'architecture' | 'screenshots'>('architecture');

  openDetails(project: ProjectItem): void {
    this.selectedProject.set(project);
    this.activeTab.set('architecture');
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeDetails(): void {
    this.selectedProject.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedProject()) {
      this.closeDetails();
    }
  }
}
