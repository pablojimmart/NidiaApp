import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NidiaStore } from '../core/nidia.store';
import { AGES, RESULTS } from '../core/data';
import { Activity, Result } from '../core/models';
import { IconComponent } from '../shared/icon.component';
import { BottomSheetComponent } from '../shared/bottom-sheet.component';

@Component({
  selector: 'app-activities-page',
  standalone: true,
  imports: [FormsModule, IconComponent, BottomSheetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-heading">
      <p class="eyebrow">Aprender jugando</p>
      <h1>Biblioteca de actividades</h1>
      <p class="muted">Propuestas para observar el desarrollo a través del juego.</p>
    </section>

    <div class="sticky-filters">
      <label class="search-box"><app-icon name="search" [size]="18" />
        <input type="search" placeholder="Buscar actividad..." [ngModel]="search()" (ngModelChange)="search.set($event)" aria-label="Buscar actividad">
      </label>
      <div class="chips" role="group" aria-label="Filtrar por área">
        <button type="button" class="chip" [class.on]="area() === 'Todas'" (click)="area.set('Todas')">Todas</button>
        @for (a of store.areas; track a) {
          <button type="button" class="chip" [attr.data-area]="a" [class.on]="area() === a" (click)="area.set(a)">{{ a }}</button>
        }
      </div>
      <div class="chips" role="group" aria-label="Filtrar por edad">
        <button type="button" class="chip small" [class.on]="age() === 'Todas'" (click)="age.set('Todas')">Todas las edades</button>
        @for (g of ages; track g) {
          <button type="button" class="chip small" [class.on]="age() === g" (click)="age.set(g)">{{ g }}</button>
        }
      </div>
    </div>

    <p class="result-count">{{ filtered().length }} {{ filtered().length === 1 ? 'actividad' : 'actividades' }}</p>

    <div class="activity-grid">
      @for (a of filtered(); track a.id) {
        <article class="activity-card" (click)="open(a)">
          <div class="activity-card-top"><span class="area-tag" [attr.data-area]="a.area">{{ a.area }}</span><span class="duration"><app-icon name="clock" [size]="13" /> {{ a.duration }}</span></div>
          <h3>{{ a.title }}</h3>
          <p>{{ a.goal }}</p>
          <div class="activity-foot"><span class="activity-meta">{{ a.age }} · Individual o pequeño grupo</span><span class="go-btn"><app-icon name="chevron" [size]="18" /></span></div>
        </article>
      } @empty {
        <div class="empty-inline">No hay actividades que coincidan con los filtros.
          <button class="text-btn" type="button" (click)="clear()">Quitar filtros</button></div>
      }
    </div>

    @if (store.activeActivity(); as act) {
      <app-bottom-sheet [label]="act.title" (closed)="store.activeActivity.set(null)">
        <span class="area-tag" [attr.data-area]="act.area">{{ act.area }}</span>
        <h2 class="sheet-title">{{ act.title }}</h2>
        <p class="muted">{{ act.goal }}</p>
        <div class="modal-meta"><span><app-icon name="users" [size]="14" /> {{ act.age }}</span><span><app-icon name="clock" [size]="14" /> {{ act.duration }}</span></div>

        <h3 class="sheet-sub">¿Cómo se realiza?</h3>
        <ol class="steps">
          @for (s of act.steps; track $index) { <li><span>{{ $index + 1 }}</span>{{ s }}</li> }
        </ol>

        <form class="record-form form" (ngSubmit)="save()">
          <h3 class="sheet-sub">Registrar observación</h3>
          <label>Niño/a
            <select name="child" [(ngModel)]="childId">
              @for (c of store.children(); track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
            </select>
          </label>
          <fieldset class="result-picker">
            <legend>Resultado</legend>
            @for (r of results; track r) {
              <button type="button" class="result-opt" [attr.data-result]="r" [class.on]="result === r" (click)="result = r">{{ r }}</button>
            }
          </fieldset>
          <label>Observaciones
            <textarea name="note" rows="3" [(ngModel)]="note" placeholder="Describe lo que has observado, sin interpretaciones diagnósticas..."></textarea>
          </label>
          <button class="primary block" type="submit"><app-icon name="check" [size]="18" /> Guardar observación</button>
        </form>
      </app-bottom-sheet>
    }
  `,
})
export class ActivitiesPage {
  readonly store = inject(NidiaStore);
  readonly ages = AGES;
  readonly results = RESULTS;
  readonly search = signal('');
  readonly area = signal<string>('Todas');
  readonly age = signal<string>('Todas');

  childId = 1;
  result: Result = 'En proceso';
  note = '';

  readonly filtered = computed(() => {
    const q = this.search().toLowerCase();
    return this.store.activities.filter(a =>
      (this.area() === 'Todas' || a.area === this.area()) &&
      (this.age() === 'Todas' || a.age === this.age()) &&
      `${a.title} ${a.goal} ${a.area}`.toLowerCase().includes(q));
  });

  open(a: Activity): void {
    this.childId = this.store.selectedChildId();
    this.result = 'En proceso';
    this.note = '';
    this.store.activeActivity.set(a);
  }

  save(): void { this.store.saveRecord(Number(this.childId), this.result, this.note); }

  clear(): void { this.search.set(''); this.area.set('Todas'); this.age.set('Todas'); }
}
