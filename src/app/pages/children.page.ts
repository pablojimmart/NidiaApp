import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NidiaStore } from '../core/nidia.store';
import { IconComponent } from '../shared/icon.component';
import { BottomSheetComponent } from '../shared/bottom-sheet.component';

@Component({
  selector: 'app-children-page',
  standalone: true,
  imports: [FormsModule, IconComponent, BottomSheetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-heading">
      <p class="eyebrow">Acompañamiento</p>
      <h1>Niños y niñas</h1>
      <p class="muted">Conoce a cada pequeño y consulta su seguimiento.</p>
    </section>

    <label class="search-box"><app-icon name="search" [size]="18" />
      <input type="search" placeholder="Buscar por nombre o aula" [ngModel]="query()" (ngModelChange)="query.set($event)" aria-label="Buscar ficha">
    </label>

    <div class="list">
      @for (c of filtered(); track c.id) {
        <button class="child-row" type="button" (click)="store.openChild(c.id)">
          <span class="avatar" [style.background]="c.color">{{ c.initials }}</span>
          <span class="child-row-info"><b>{{ c.name }}</b><small>{{ c.age }} · {{ c.group }}</small></span>
          <span class="count-badge">{{ store.recordsFor(c.id).length }}</span>
          <app-icon name="chevron" [size]="18" />
        </button>
      } @empty {
        <div class="empty-inline">No hay fichas que coincidan con la búsqueda.</div>
      }
    </div>
    <p class="chart-note center">El número indica los registros de observación de cada ficha.</p>

    <button class="fab" type="button" aria-label="Añadir niño o niña" (click)="open.set(true)"><app-icon name="plus" [size]="24" [stroke]="2.2" /></button>

    @if (open()) {
      <app-bottom-sheet label="Nueva ficha" (closed)="open.set(false)">
        <h2 class="sheet-title">Nueva ficha</h2>
        <p class="muted">Los datos se guardan solo en este dispositivo.</p>
        <form class="form" (ngSubmit)="save()">
          <label>Nombre y apellidos<input name="name" [(ngModel)]="form.name" required autocomplete="off" placeholder="Ej. Sara Ruiz"></label>
          <label>Edad<input name="age" [(ngModel)]="form.age" required autocomplete="off" placeholder="Ej. 2 años y 3 meses"></label>
          <label>Grupo<input name="group" [(ngModel)]="form.group" autocomplete="off" placeholder="Ej. Aula mariposas"></label>
          @if (error()) { <p class="form-error">Escribe al menos el nombre y la edad.</p> }
          <button class="primary block" type="submit">Guardar ficha</button>
        </form>
      </app-bottom-sheet>
    }
  `,
})
export class ChildrenPage {
  readonly store = inject(NidiaStore);
  readonly query = signal('');
  readonly open = signal(false);
  readonly error = signal(false);
  form = { name: '', age: '', group: '' };

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    return this.store.children().filter(c => `${c.name} ${c.group}`.toLowerCase().includes(q));
  });

  save(): void {
    if (!this.form.name.trim() || !this.form.age.trim()) { this.error.set(true); return; }
    this.store.addChild(this.form);
    this.form = { name: '', age: '', group: '' };
    this.error.set(false);
    this.open.set(false);
  }
}
