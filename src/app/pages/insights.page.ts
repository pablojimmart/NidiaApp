import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NidiaStore } from '../core/nidia.store';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-insights-page',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-heading">
      <p class="eyebrow">Apoyo a la observación</p>
      <h1>Indicadores inteligentes</h1>
      <p class="muted">Una ayuda para detectar patrones y orientar el seguimiento.</p>
      <span class="ai-chip"><app-icon name="sparkle" [size]="14" /> IA asistida</span>
    </section>

    <div class="notice">
      <app-icon name="shield" [size]="22" />
      <div><b>La tecnología acompaña, el criterio profesional decide.</b>
        <p>Estos indicadores son orientativos. NIDIA no realiza diagnósticos ni sustituye la valoración de profesionales cualificados.</p></div>
    </div>

    <div class="insight-grid">
      <article class="panel insight-card">
        <span class="stat-icon lilac"><app-icon name="chart" [size]="18" /></span>
        <div><span class="soft-tag">Resumen del grupo</span><h3>Actividad de observación</h3>
          <p>Se han registrado {{ store.records().length }} observaciones en {{ store.children().length }} fichas. Mantén una observación equilibrada entre las distintas áreas.</p></div>
      </article>
      <article class="panel insight-card">
        <span class="stat-icon peach"><app-icon name="heart" [size]="18" /></span>
        <div><span class="soft-tag">Sugerencia</span><h3>Completar el contexto</h3>
          <p>Recuerda añadir notas sobre el entorno, los apoyos ofrecidos y la respuesta del niño o niña para interpretar mejor cada registro.</p></div>
      </article>
      <article class="panel insight-card">
        <span class="stat-icon mint"><app-icon name="flower" [size]="18" /></span>
        <div><span class="soft-tag">Próximo paso</span><h3>Compartir observaciones</h3>
          <p>Cuando sea pertinente, comparte la información relevante con la familia y los profesionales autorizados.</p>
          <button class="text-btn" type="button" (click)="store.go('messages')">Ir a comunicación</button></div>
      </article>
    </div>
    <p class="chart-note center">Textos orientativos de demostración: no hay un modelo de IA conectado.</p>
  `,
})
export class InsightsPage {
  readonly store = inject(NidiaStore);
}
