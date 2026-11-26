import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NidiaStore } from '../core/nidia.store';
import { IconComponent } from '../shared/icon.component';
import { BottomSheetComponent } from '../shared/bottom-sheet.component';

@Component({
  selector: 'app-messages-page',
  standalone: true,
  imports: [FormsModule, IconComponent, BottomSheetComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-heading">
      <p class="eyebrow">Trabajo en red</p>
      <h1>Comunicación</h1>
      <p class="muted">Un espacio para mantener a todos los referentes conectados.</p>
    </section>

    <div class="message-list">
      @for (m of store.messages(); track m.id) {
        <article class="panel message">
          <span class="avatar small mint-avatar">{{ m.initials }}</span>
          <div class="message-body">
            <div class="message-head"><b>{{ m.from }}</b><small>{{ m.date }}</small></div>
            <span class="soft-tag">{{ m.to }}</span>
            <p>{{ m.text }}</p>
          </div>
        </article>
      }
    </div>
    <p class="chart-note center">Mensajes de demostración. Se guardan solo en este dispositivo y no se envían a nadie.</p>

    <button class="fab" type="button" aria-label="Nuevo mensaje" (click)="open.set(true)"><app-icon name="plus" [size]="24" [stroke]="2.2" /></button>

    @if (open()) {
      <app-bottom-sheet label="Nuevo mensaje" (closed)="open.set(false)">
        <h2 class="sheet-title">Nuevo mensaje</h2>
        <form class="form" (ngSubmit)="send()">
          <label>Destinatario
            <input name="to" list="dest" [(ngModel)]="to" placeholder="Familia, profesional..." autocomplete="off">
            <datalist id="dest"><option value="Equipo educativo"></option>
              @for (c of store.children(); track c.id) { <option [value]="'Familia de ' + c.name.split(' ')[0]"></option> }
            </datalist>
          </label>
          <label>Mensaje<textarea name="text" rows="4" [(ngModel)]="text" placeholder="Escribe un mensaje de seguimiento..."></textarea></label>
          <button class="primary block" type="submit" [disabled]="!text.trim()"><app-icon name="send" [size]="17" /> Guardar mensaje</button>
        </form>
      </app-bottom-sheet>
    }
  `,
})
export class MessagesPage {
  readonly store = inject(NidiaStore);
  readonly open = signal(false);
  to = '';
  text = '';

  send(): void {
    if (!this.text.trim()) return;
    this.store.sendMessage(this.to, this.text);
    this.to = ''; this.text = '';
    this.open.set(false);
  }
}
