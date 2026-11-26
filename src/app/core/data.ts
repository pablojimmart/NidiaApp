import { Activity, Area, Child, Message, RecordItem, Result } from './models';

/** Datos ficticios de demostración (mismos que la versión web de NIDIA). */

export const AREAS: Area[] = ['Motora', 'Cognitiva', 'Comunicación', 'Social', 'Sensorial'];

export const AREA_COLORS: Record<Area, string> = {
  Motora: '#9b86c8',
  Cognitiva: '#78b9aa',
  Comunicación: '#e6b58f',
  Social: '#d5b96f',
  Sensorial: '#91a9c9',
};

export const AGES = ['0–12 meses', '12–24 meses', '24–36 meses'];

export const RESULTS: Result[] = ['Lo consigue', 'En proceso', 'Necesita apoyo', 'No observado'];

export const CHILD_COLORS = ['#e8dcf6', '#d8eee8', '#f7e5d8', '#f4eacb', '#e2eaf6'];

export const CHILDREN: Child[] = [
  { id: 1, name: 'Lucía Romero', age: '2 años y 4 meses', group: 'Aula mariposas', initials: 'LR', color: '#e8dcf6' },
  { id: 2, name: 'Mateo Sánchez', age: '1 año y 8 meses', group: 'Aula caracoles', initials: 'MS', color: '#d8eee8' },
  { id: 3, name: 'Noa García', age: '3 años', group: 'Aula mariposas', initials: 'NG', color: '#f7e5d8' },
  { id: 4, name: 'Leo Martín', age: '10 meses', group: 'Aula estrellas', initials: 'LM', color: '#f4eacb' },
];

export const ACTIVITIES: Activity[] = [
  { id: 1, title: 'Pequeñas torres', age: '12–24 meses', area: 'Motora', duration: '10 min', goal: 'Explorar la coordinación óculo-manual y la manipulación de objetos.', steps: ['Ofrece bloques grandes y seguros sobre una superficie estable.', 'Invita al niño o niña a apilar dos o tres bloques.', 'Observa cómo agarra, coloca y ajusta las piezas.'] },
  { id: 2, title: '¿Dónde está?', age: '0–12 meses', area: 'Cognitiva', duration: '5 min', goal: 'Observar la atención y la permanencia de los objetos.', steps: ['Muestra un juguete atractivo.', 'Cúbrelo parcialmente con un pañuelo.', 'Anima a buscarlo y observa su respuesta.'] },
  { id: 3, title: 'Cuento de sonidos', age: '12–24 meses', area: 'Comunicación', duration: '10 min', goal: 'Favorecer la atención conjunta, los sonidos y los primeros intercambios.', steps: ['Elige un cuento con imágenes claras.', 'Nombra cada imagen y deja tiempo para responder.', 'Imita sonidos y acompaña los intentos de comunicación.'] },
  { id: 4, title: 'Mi turno, tu turno', age: '24–36 meses', area: 'Social', duration: '10 min', goal: 'Observar la espera, la imitación y los turnos compartidos.', steps: ['Sentaos frente a frente con una pelota blanda.', 'Pasa la pelota diciendo “mi turno”.', 'Invita a devolverla y acompaña el intercambio.'] },
  { id: 5, title: 'Caja de texturas', age: '12–24 meses', area: 'Sensorial', duration: '8 min', goal: 'Explorar distintas sensaciones táctiles de forma segura.', steps: ['Prepara telas grandes de texturas diferentes y seguras.', 'Permite tocar y explorar sin forzar el contacto.', 'Pon palabras sencillas a las sensaciones observadas.'] },
  { id: 6, title: 'Camino de cojines', age: '24–36 meses', area: 'Motora', duration: '10 min', goal: 'Observar equilibrio y coordinación en desplazamientos.', steps: ['Coloca cojines firmes y bajos en el suelo.', 'Asegura un recorrido despejado y supervisado.', 'Invita a caminar sobre ellos con apoyo si lo necesita.'] },
  { id: 7, title: 'Voces familiares', age: '0–12 meses', area: 'Comunicación', duration: '5 min', goal: 'Observar la orientación hacia voces y sonidos conocidos.', steps: ['Sitúate cerca, dentro de su campo de atención.', 'Háblale con voz suave y pausada.', 'Observa si orienta la mirada o cambia su expresión.'] },
  { id: 8, title: 'Clasificamos juntos', age: '24–36 meses', area: 'Cognitiva', duration: '12 min', goal: 'Explorar agrupaciones sencillas por color o forma.', steps: ['Prepara piezas grandes de dos colores.', 'Modela cómo agrupar las piezas.', 'Invita a continuar y observa sus estrategias.'] },
  { id: 9, title: 'Canción con gestos', age: '0–12 meses', area: 'Social', duration: '5 min', goal: 'Disfrutar de la interacción y observar respuestas sociales.', steps: ['Elige una canción breve y repetitiva.', 'Acompaña la canción con gestos suaves.', 'Haz pausas para observar sus respuestas.'] },
];

export const RECORDS: RecordItem[] = [
  { id: 1, childId: 1, activityId: 1, date: '2026-11-23', result: 'Lo consigue', note: 'Apila tres bloques de forma autónoma.' },
  { id: 2, childId: 2, activityId: 2, date: '2026-11-22', result: 'En proceso', note: 'Busca el objeto cuando queda parcialmente visible.' },
  { id: 3, childId: 3, activityId: 4, date: '2026-11-21', result: 'Lo consigue', note: 'Participa en varios turnos.' },
];

export const MESSAGES: Message[] = [
  { id: 1, from: 'Laura Martín', to: 'Familia de Lucía', initials: 'LM', date: 'Hoy · 10:20', text: 'Hoy hemos disfrutado mucho con las actividades de construcción. Lucía ha explorado diferentes formas de apilar los bloques.' },
  { id: 2, from: 'Ana López', to: 'Equipo educativo', initials: 'AL', date: 'Ayer · 16:45', text: 'He actualizado las observaciones de esta semana. Cuando tengáis un momento, podemos revisarlas juntas.' },
];

/** Distribución ilustrativa del grupo (no calculada). */
export const GROUP_AREA_STATS = [
  { name: 'Motora', value: 72, color: AREA_COLORS.Motora },
  { name: 'Cognitiva', value: 58, color: AREA_COLORS.Cognitiva },
  { name: 'Comunicación', value: 66, color: AREA_COLORS['Comunicación'] },
  { name: 'Social', value: 81, color: AREA_COLORS.Social },
  { name: 'Sensorial', value: 45, color: AREA_COLORS.Sensorial },
];
