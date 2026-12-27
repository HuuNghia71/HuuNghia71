import { Component, OnInit, inject } from '@angular/core';
import { PROFILE_DATA } from './core/data/profile.data';
import { ScrollSpyService } from './core/services/scroll-spy.service';
import { AboutComponent } from './features/about/about';
import { ContactComponent } from './features/contact/contact';
import { HeroComponent } from './features/hero/hero';
import { ProjectsComponent } from './features/projects/projects';
import { SkillsComponent } from './features/skills/skills';
import { FooterComponent } from './layout/footer/footer';
import { NavbarComponent } from './layout/navbar/navbar';
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top';
import { CircuitRailsComponent } from './shared/components/circuit-rails/circuit-rails';
import { CursorGlowComponent } from './shared/components/cursor-glow/cursor-glow';
import { ToastComponent } from './shared/components/toast/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
    BackToTopComponent,
    CircuitRailsComponent,
    CursorGlowComponent,
    ToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly scrollSpy = inject(ScrollSpyService);

  ngOnInit(): void {
    this.scrollSpy.init(PROFILE_DATA.navItems.map((item) => item.id));
  }
}
