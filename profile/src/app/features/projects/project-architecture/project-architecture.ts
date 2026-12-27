import { Component, Input } from '@angular/core';
import { ProjectArchitectureId } from '../../../core/models/profile.model';

@Component({
  selector: 'app-project-architecture',
  standalone: true,
  templateUrl: './project-architecture.html',
  styleUrl: './project-architecture.scss',
})
export class ProjectArchitectureComponent {
  @Input({ required: true }) architectureId!: ProjectArchitectureId;
  @Input() label = 'architecture.svg';
  @Input() numberBadge?: string;
  @Input() compact = true;
}
