import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NidiaStore } from '../core/nidia.store';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-progress-page',
  standalone: true,
  imports: [DatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-heading">
      <p class="eyebrow">Observación continua</p>
      <h1>Evolución y seguimiento</h1>
      <p class="muted">Consulta los registros y avances observados.</p>
    </section>

    <div class="h-scroll avatars" role="tablist" aria-label="Seleccionar ficha">
      @for (c of store.children(); track c.id) {
        <button type="button" role="tab" class="avatar-pick" [class.on]="c.id === store.selectedChildId()" [attr.aria-selected]="c.id === store.selectedChildId()" (click)="store.selectedChildId.set(c.id)">
          <span class="avatar" [style.background]="c.color">{{ c.initials }}</span>
          <small>{{ c.name.split(' ')[0] }}</small>
        </button>
      }
    </div>

    @if (store.currentChild(); as child) {
      <div class="panel profile-card">
        <span class="avatar lg" [style.background]="child.color">{{ child.initials }}</span>
        <div><b>{{ child.name }}</b><small>{{ child.age }} · {{ child.group }}</small></div>
        <span class="soft-tag">{{ records().length }} obs.</span>
      </div>
    }

    <div class="dash-grid">
      <article class="panel">
        <div class="panel-head"><div><h2>Áreas de desarrollo</h2><p>Registros por área</p></div></div>
        <div class="area-bars">
          @for (a of store.childAreaStats(); track a.name) {
            <div><div class="bar-label"><span>{{ a.name }}</span><b>{{ a.value }}</b></div><div class="bar-track"><div class="bar-fill" [style.width.%]="a.value ? (a.value / max()) * 100 : 0" [style.background]="a.color"></div></div></div>
          }
        </div>
        <p class="chart-note">Recuento de actividades registradas, no una puntuación de desarrollo.</p>
      </article>

      <article class="panel">
        <div class="panel-head"><div><h2>Registros de observación</h2><p>Resultados de actividades realizadas</p></div></div>
        <ol class="timeline">
          @for (r of records(); track r.id) {
            <li>
              <div class="tl-head"><b>{{ store.activityName(r.activityId) }}</b><span class="result-pill" [attr.data-result]="r.result">{{ r.result }}</span></div>
              <small>{{ r.date | date:'d MMM, y' }}</small>
              <p>{{ r.note || 'Sin nota adicional' }}</p>
            </li>
          } @empty {
            <div class="empty-inline">Aún no hay observaciones para esta ficha.</div>
          }
        </ol>
      </article>
    </div>

    <button class="primary block" type="button" (click)="store.go('activities')"><app-icon name="plus" [size]="18" /> Nuevo registro</button>
  `,
})
export class ProgressPage {
  readonly store = inject(NidiaStore);
  readonly records = computed(() =>
    [...this.store.recordsFor(this.store.selectedChildId())].sort((a, b) => b.date.localeCompare(a.date)));
  readonly max = computed(() => Math.max(5, ...this.store.childAreaStats().map(a => a.value)));
}
