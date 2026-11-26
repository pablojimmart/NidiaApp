import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, input, output } from '@angular/core';
import { IconComponent } from './icon.component';

/**
 * Hoja inferior (bottom sheet) para móvil. En pantallas grandes se muestra
 * como diálogo centrado (ver media queries en styles.css).
 */
@Component({
  selector: 'app-bottom-sheet',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="sheet-backdrop" (click)="closed.emit()"></div>
    <section class="sheet" role="dialog" aria-modal="true" [attr.aria-label]="label()">
      <div class="sheet-handle" aria-hidden="true"></div>
      <button class="sheet-close" type="button" aria-label="Cerrar" (click)="closed.emit()"><app-icon name="close" [size]="20" /></button>
      <div class="sheet-body"><ng-content /></div>
    </section>
  `,
})
export class BottomSheetComponent implements OnInit, OnDestroy {
  readonly label = input('Detalle');
  readonly closed = output<void>();

  @HostListener('document:keydown.escape') onEsc(): void { this.closed.emit(); }

  ngOnInit(): void { document.body.classList.add('no-scroll'); }
  ngOnDestroy(): void { document.body.classList.remove('no-scroll'); }
}
