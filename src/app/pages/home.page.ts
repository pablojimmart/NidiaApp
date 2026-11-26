import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NidiaStore } from '../core/nidia.store';
import { GROUP_AREA_STATS } from '../core/data';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [DatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <p class="eyebrow">{{ today | date:'EEEE, d MMMM' }}</p>
      <h1>{{ greeting }}, Laura <span class="star">✦</span></h1>
      <p class="muted">Cada pequeño avance cuenta. Aquí tienes el resumen de hoy.</p>
      <button class="primary block" type="button" (click)="store.go('activities')"><app-icon name="plus" [size]="18" /> Registrar actividad</button>
    </section>

    <div class="stat-grid">
      <button class="stat-card" type="button" (click)="store.go('children')"><span class="stat-icon lilac"><app-icon name="users" [size]="18" /></span><span class="stat-label">Niños y niñas</span><strong>{{ store.children().length }}</strong><small>En seguimiento activo</small></button>
      <button class="stat-card" type="button" (click)="store.go('progress')"><span class="stat-icon mint"><app-icon name="flower" [size]="18" /></span><span class="stat-label">Registros</span><strong>{{ store.records().length }}</strong><small>Observaciones</small></button>
      <div class="stat-card"><span class="stat-icon peach"><app-icon name="chart" [size]="18" /></span><span class="stat-label">Áreas observadas</span><strong>5</strong><small>Desarrollo integral</small></div>
      <button class="stat-card" type="button" (click)="store.go('insights')"><span class="stat-icon yellow"><app-icon name="sparkle" [size]="18" /></span><span class="stat-label">Para revisar</span><strong>{{ store.reviewCount() }}</strong><small>Observaciones recientes</small></button>
    </div>

    <button class="ai-banner" type="button" (click)="store.go('insights')">
      <span class="ai-banner-icon"><app-icon name="sparkle" [size]="20" /></span>
      <span><b>Indicadores IA</b><small>Sugerencias orientativas para tu observación</small></span>
      <app-icon name="chevron" [size]="18" />
    </button>

    <div class="dash-grid">
      <article class="panel">
        <div class="panel-head"><div><h2>Actividad reciente</h2><p>Últimas observaciones registradas</p></div><button class="text-btn" type="button" (click)="store.go('progress')">Ver todo</button></div>
        @for (r of store.recentRecords(); track r.id) {
          <div class="record-row">
            <span class="record-symbol"><app-icon name="flower" [size]="17" /></span>
            <div class="record-info"><b>{{ store.childName(r.childId) }} · {{ store.activityName(r.activityId) }}</b><small>{{ r.date | date:'d MMM, y' }}</small></div>
            <span class="result-pill" [attr.data-result]="r.result">{{ r.result }}</span>
          </div>
        } @empty {
          <div class="empty-inline">Todavía no hay registros. ¡Empieza con una actividad!</div>
        }
      </article>

      <article class="panel">
        <div class="panel-head"><div><h2>Un vistazo al grupo</h2><p>Distribución de observaciones</p></div><span class="soft-tag">Este mes</span></div>
        <div class="area-bars">
          @for (a of groupStats; track a.name) {
            <div><div class="bar-label"><span>{{ a.name }}</span><b>{{ a.value }}%</b></div><div class="bar-track"><div class="bar-fill" [style.width.%]="a.value" [style.background]="a.color"></div></div></div>
          }
        </div>
        <p class="chart-note">Datos ilustrativos del seguimiento del grupo.</p>
      </article>
    </div>

    <div class="section-heading"><div><h2>Pequeños protagonistas</h2><p>Desliza para ver sus fichas</p></div><button class="text-btn" type="button" (click)="store.go('children')">Ver todos</button></div>
    <div class="h-scroll">
      @for (c of store.children(); track c.id) {
        <button class="child-chip-card" type="button" (click)="store.openChild(c.id)">
          <span class="avatar" [style.background]="c.color">{{ c.initials }}</span>
          <b>{{ c.name }}</b><small>{{ c.age }}</small>
        </button>
      }
    </div>
  `,
})
export class HomePage {
  readonly store = inject(NidiaStore);
  readonly groupStats = GROUP_AREA_STATS;
  readonly today = new Date();
  readonly greeting = (() => { const h = this.today.getHours(); return h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'; })();
}
