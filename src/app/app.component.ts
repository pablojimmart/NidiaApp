import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NidiaStore } from './core/nidia.store';
import { Page } from './core/models';
import { IconComponent } from './shared/icon.component';
import { BottomSheetComponent } from './shared/bottom-sheet.component';
import { HomePage } from './pages/home.page';
import { ChildrenPage } from './pages/children.page';
import { ActivitiesPage } from './pages/activities.page';
import { ProgressPage } from './pages/progress.page';
import { InsightsPage } from './pages/insights.page';
import { MessagesPage } from './pages/messages.page';

interface Tab { page: Page; label: string; icon: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IconComponent, BottomSheetComponent, HomePage, ChildrenPage, ActivitiesPage, ProgressPage, InsightsPage, MessagesPage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="app">
      <header class="appbar">
        @if (store.page() === 'home' || store.page() === 'insights') {
          <button class="brand" type="button" (click)="store.go('home')" aria-label="NIDIA, ir al inicio">
            <span class="brand-mark">n</span><span><strong>NIDIA</strong><small>Crecer acompañados</small></span>
          </button>
        } @else {
          <div class="appbar-title"><small>Espacio de trabajo</small><b>{{ store.pageTitle() }}</b></div>
        }
        <div class="appbar-actions">
          <button class="icon-btn" type="button" [class.on]="store.page() === 'insights'" aria-label="Indicadores IA" (click)="store.go('insights')"><app-icon name="sparkle" [size]="21" /><i class="dot"></i></button>
          <button class="avatar small purple" type="button" aria-label="Perfil" (click)="profile.set(true)">LM</button>
        </div>
      </header>

      <main class="content">
        @switch (store.page()) {
          @case ('home') { <app-home-page /> }
          @case ('children') { <app-children-page /> }
          @case ('activities') { <app-activities-page /> }
          @case ('progress') { <app-progress-page /> }
          @case ('insights') { <app-insights-page /> }
          @case ('messages') { <app-messages-page /> }
        }
        <footer class="foot">NIDIA · Acompañar cada paso <span>Prototipo funcional · Datos de ejemplo</span></footer>
      </main>

      <nav class="tabbar" aria-label="Navegación principal">
        @for (t of tabs; track t.page) {
          <button type="button" class="tab" [class.on]="store.page() === t.page" [attr.aria-current]="store.page() === t.page ? 'page' : null" (click)="store.go(t.page)">
            <span class="tab-icon"><app-icon [name]="t.icon" [size]="22" /></span>
            <span class="tab-label">{{ t.label }}</span>
            @if (t.page === 'children') { <em class="tab-badge">{{ store.children().length }}</em> }
          </button>
        }
      </nav>

      @if (store.toast(); as msg) {
        <div class="toast" role="status"><app-icon name="check" [size]="16" [stroke]="2.4" /> {{ msg }}</div>
      }

      @if (profile()) {
        <app-bottom-sheet label="Perfil" (closed)="profile.set(false)">
          <div class="profile-sheet">
            <span class="avatar lg purple">LM</span>
            <div><b>Laura Martín</b><small>Educadora infantil</small></div>
          </div>
          <div class="workspace"><app-icon name="pin" [size]="15" /> Centro infantil · Málaga</div>
          <div class="privacy"><app-icon name="heart" [size]="15" /> Entorno privado y seguro. Los datos se guardan solo en este dispositivo.</div>
          <button class="outline-btn" type="button" (click)="reset()"><app-icon name="reset" [size]="16" /> Restablecer datos de ejemplo</button>
        </app-bottom-sheet>
      }
    </div>
  `,
})
export class AppComponent {
  readonly store = inject(NidiaStore);
  readonly profile = signal(false);
  readonly tabs: Tab[] = [
    { page: 'home', label: 'Inicio', icon: 'home' },
    { page: 'children', label: 'Niños', icon: 'users' },
    { page: 'activities', label: 'Actividades', icon: 'blocks' },
    { page: 'progress', label: 'Evolución', icon: 'chart' },
    { page: 'messages', label: 'Mensajes', icon: 'chat' },
  ];

  reset(): void { this.store.resetDemo(); this.profile.set(false); }
}
