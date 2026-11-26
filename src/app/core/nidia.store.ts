import { Injectable, computed, signal } from '@angular/core';
import { ACTIVITIES, AREAS, AREA_COLORS, CHILDREN, CHILD_COLORS, MESSAGES, RECORDS } from './data';
import { Activity, Child, Message, Page, RecordItem, Result } from './models';

const KEYS = { children: 'nidia-m-children', records: 'nidia-m-records', messages: 'nidia-m-messages' };

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function save(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* almacenamiento no disponible */ }
}

/** Estado global de la app con signals. Persiste en localStorage del navegador. */
@Injectable({ providedIn: 'root' })
export class NidiaStore {
  readonly activities = ACTIVITIES;
  readonly areas = AREAS;

  readonly page = signal<Page>('home');
  readonly children = signal<Child[]>(load(KEYS.children, CHILDREN));
  readonly records = signal<RecordItem[]>(load(KEYS.records, RECORDS));
  readonly messages = signal<Message[]>(load(KEYS.messages, MESSAGES));
  readonly selectedChildId = signal<number>(this.children()[0]?.id ?? 1);

  /** Actividad abierta en la hoja inferior (null = cerrada). */
  readonly activeActivity = signal<Activity | null>(null);
  readonly toast = signal<string | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;

  readonly recentRecords = computed(() =>
    [...this.records()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4));

  readonly reviewCount = computed(() =>
    this.records().filter(r => r.result === 'En proceso' || r.result === 'Necesita apoyo').length);

  readonly currentChild = computed(() =>
    this.children().find(c => c.id === this.selectedChildId()) ?? this.children()[0]);

  readonly childAreaStats = computed(() => {
    const recs = this.recordsFor(this.selectedChildId());
    return this.areas.map(name => ({
      name,
      value: recs.filter(r => this.activity(r.activityId)?.area === name).length,
      color: AREA_COLORS[name],
    }));
  });

  readonly pageTitle = computed(() => ({
    home: 'Resumen', children: 'Niños y niñas', activities: 'Actividades',
    progress: 'Evolución', insights: 'Indicadores IA', messages: 'Comunicación',
  } as Record<Page, string>)[this.page()]);

  go(page: Page): void {
    this.page.set(page);
    try { window.scrollTo({ top: 0 }); } catch { /* noop */ }
  }

  openChild(id: number): void {
    this.selectedChildId.set(id);
    this.go('progress');
  }

  recordsFor(id: number): RecordItem[] {
    return this.records().filter(r => r.childId === id);
  }

  childName(id: number): string { return this.children().find(c => c.id === id)?.name ?? 'Ficha'; }
  activity(id: number): Activity | undefined { return this.activities.find(a => a.id === id); }
  activityName(id: number): string { return this.activity(id)?.title ?? 'Actividad'; }

  addChild(data: { name: string; age: string; group: string }): void {
    const name = data.name.trim();
    const initials = name.split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();
    const color = CHILD_COLORS[this.children().length % CHILD_COLORS.length];
    const child: Child = { id: Date.now(), name, age: data.age.trim(), group: data.group.trim() || 'Sin grupo', initials, color };
    this.children.update(list => [...list, child]);
    save(KEYS.children, this.children());
    this.notify('Ficha guardada');
  }

  saveRecord(childId: number, result: Result, note: string): void {
    const act = this.activeActivity();
    if (!act) return;
    const rec: RecordItem = { id: Date.now(), childId, activityId: act.id, date: new Date().toISOString().slice(0, 10), result, note: note.trim() };
    this.records.update(list => [rec, ...list]);
    save(KEYS.records, this.records());
    this.activeActivity.set(null);
    this.selectedChildId.set(childId);
    this.go('progress');
    this.notify('Observación guardada');
  }

  sendMessage(to: string, text: string): void {
    const msg: Message = { id: Date.now(), from: 'Laura Martín', to: to.trim() || 'Equipo educativo', initials: 'LM', date: 'Ahora', text: text.trim() };
    this.messages.update(list => [msg, ...list]);
    save(KEYS.messages, this.messages());
    this.notify('Mensaje guardado');
  }

  resetDemo(): void {
    this.children.set(structuredClone(CHILDREN));
    this.records.set(structuredClone(RECORDS));
    this.messages.set(structuredClone(MESSAGES));
    this.selectedChildId.set(CHILDREN[0].id);
    Object.values(KEYS).forEach(k => { try { localStorage.removeItem(k); } catch { /* noop */ } });
    this.notify('Datos de ejemplo restablecidos');
  }

  notify(text: string): void {
    clearTimeout(this.toastTimer);
    this.toast.set(text);
    this.toastTimer = setTimeout(() => this.toast.set(null), 2400);
  }
}
