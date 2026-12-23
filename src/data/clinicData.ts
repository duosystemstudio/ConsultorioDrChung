export const DOCTOR_PORTRAIT = '/assets/aistudio/IMG-20260121-WA0093_e31f7a62.jpg';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  modality: 'Presencial' | 'Presencial / Teleconsulta';
  fee: string;
  preparation: string[];
  iconName: 'stethoscope' | 'activity' | 'microscope' | 'scan' | 'shield' | 'heart';
}

export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  cmp: string;
  experience: string;
  languages: string;
  schedule: string;
  bio: string;
  specialties: string[];
  isLead?: boolean;
  initials: string;
  photo?: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  category: 'Consultas' | 'Prevención' | 'Fertilidad';
  service: string;
  date: string;
  rating: number;
  outcome: string;
  quote: string;
}

export interface ArticleItem {
  id: string;
  issue: string;
  title: string;
  author: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  relatedServiceId: string;
  tone: 'navy' | 'crimson' | 'slate';
}

export interface AppointmentRecord {
  id: string;
  reference: string;
  serviceId: string;
  serviceTitle: string;
  doctorName: string;
  modality: 'Presencial' | 'Teleconsulta';
  date: string;
  time: string;
  patientName: string;
  email: string;
  phone: string;
  reason: string;
  createdAt: string;
}

export const CLINIC_INFO = {
  brand: 'CONSULTORIODRCHUNG',
  phoneDisplay: '+507 278-6604',
  whatsappDisplay: '+507 6675-4896',
  whatsappLink: 'https://wa.me/50766754896',
  email: 'citas@consultoriodrchung.com',
  hoursShort: 'De lunes a viernes de 12:00 PM a 6:00 PM',
  addressMain:
    'Ciudad de Panamá, Vía España, Edif. Especializado San Fernando, 4to piso, Consultorio 402.',
  addressAlt: 'Atención virtual por Teleconsulta cifrada para todo el país',
  scheduleDetailed: [
    { day: 'Lunes a Viernes', hours: '12:00 PM – 6:00 PM' },
    { day: 'Teleconsulta digital', hours: 'Lunes a Viernes · 12:00 PM – 6:00 PM' },
    { day: 'Sábados, domingos y feriados', hours: 'Cerrado (agenda en línea 24/7)' },
  ],
};

export const HIGHLIGHTS = [
  {
    id: 'trust',
    title: 'Médicos de confianza',
    desc: 'Atención ética, cercana y respaldada por la trayectoria clínica del Dr. Chung junto a un equipo comprometido con tu privacidad.',
    iconName: 'userCheck' as const,
  },
  {
    id: 'lab',
    title: 'Laboratorio especializado',
    desc: 'Coordinación directa con laboratorios certificados para pruebas clínicas, citologías y estudios preventivos con resultados rápidos.',
    iconName: 'flask' as const,
  },
  {
    id: 'diagnosis',
    title: 'Excelente diagnóstico',
    desc: 'Evaluación integral basada en evidencia médica y seguimiento digital ordenado de tu historia clínica en cada control.',
    iconName: 'clipboard' as const,
  },
  {
    id: 'prevention',
    title: 'Prevención de enfermedades',
    desc: 'Programas de chequeo periódico orientados a detectar oportunamente cualquier cambio y acompañarte en cada etapa.',
    iconName: 'shieldAlert' as const,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'consultas',
    title: 'Consultas',
    shortDesc:
      'Evaluación médica integral en modalidad presencial o teleconsulta con seguimiento personalizado e historia clínica digital.',
    fullDesc:
      'La consulta médica con el Dr. Chung brinda un espacio confidencial para revisar síntomas, antecedentes familiares, planificación y dudas de salud con tiempo suficiente y recomendaciones claras por escrito.',
    duration: '40 min',
    modality: 'Presencial / Teleconsulta',
    fee: 'USD.60.00',
    preparation: [
      'Traer estudios o análisis previos de los últimos 12 meses si cuenta con ellos.',
      'Anotar medicamentos o suplementos que tome actualmente.',
      'En teleconsulta, conectarse desde un lugar tranquilo 5 minutos antes.',
    ],
    iconName: 'stethoscope',
  },
  {
    id: 'prueba-embarazo',
    title: 'Prueba de embarazo',
    shortDesc:
      'Confirmación clínica confiable mediante evaluación y análisis cuantitativo con orientación médica inmediata.',
    fullDesc:
      'Ofrecemos diagnóstico temprano y acompañamiento médico desde el primer resultado, explicando con serenidad los siguientes pasos de control y cuidado prenatal.',
    duration: '30 min',
    modality: 'Presencial',
    fee: 'S/ 120',
    preparation: [
      'No se requiere ayuno estricto para la prueba cuantitativa en sangre.',
      'Indicar la fecha aproximada del último ciclo al momento de la cita.',
      'Entrega de informe confidencial el mismo día.',
    ],
    iconName: 'activity',
  },
  {
    id: 'papanicolau',
    title: 'Papanicolau',
    shortDesc:
      'Toma cuidadosa de muestra citológica preventiva para la detección temprana y protección de tu salud a largo plazo.',
    fullDesc:
      'Realizado bajo estrictos estándares de higiene, comodidad y discreción. Incluye revisión de resultados en consulta de control para aclarar cualquier hallazgo sin alarmismos.',
    duration: '30 min',
    modality: 'Presencial',
    fee: 'S/ 140',
    preparation: [
      'Agendar preferentemente fuera de los días de menstruación.',
      'Evitar óvulos, duchas vaginales o cremas 48 horas antes del examen.',
      'Resultados digitales confidenciales en 3 a 5 días hábiles.',
    ],
    iconName: 'microscope',
  },
  {
    id: 'mamografia',
    title: 'Mamografía',
    shortDesc:
      'Indicación, coordinación prioritaria e interpretación especializada de estudios de tamizaje y prevención mamaria.',
    fullDesc:
      'Coordinamos tu estudio con centros de imágenes de alta resolución y realizamos una lectura clínica detallada comparando con exámenes anteriores para un control preventivo riguroso.',
    duration: '35 min',
    modality: 'Presencial',
    fee: 'S/ 210',
    preparation: [
      'Acudir sin desodorante, talco ni lociones en la zona axilar el día del examen.',
      'Traer informes o placas de mamografías o ecografías previas.',
      'Coordinamos turno preferente en nuestra red diagnóstica aliada.',
    ],
    iconName: 'scan',
  },
  {
    id: 'cirugia',
    title: 'Cirugía',
    shortDesc:
      'Evaluación preoperatoria, segunda opinión experta y seguimiento postoperatorio cercano con altos estándares de seguridad.',
    fullDesc:
      'Antes de cualquier procedimiento quirúrgico, el Dr. Chung revisa las alternativas conservadoras, resuelve cada inquietud familiar y planifica un acompañamiento postoperatorio claro.',
    duration: '45 min',
    modality: 'Presencial / Teleconsulta',
    fee: 'S/ 240',
    preparation: [
      'Compartir informes de imágenes, biopsias o evaluaciones previas.',
      'Ideal para primera evaluación o segunda opinión médica independiente.',
      'Se entrega hoja de ruta con tiempos de recuperación y cuidados.',
    ],
    iconName: 'shield',
  },
  {
    id: 'fertilidad',
    title: 'Fertilidad',
    shortDesc:
      'Orientación médica diagnóstica y plan escalonado de evaluación reproductiva adaptado a cada caso y momento de vida.',
    fullDesc:
      'Realizamos un estudio ordenado de factores hormonales, metabólicos y clínicos para ofrecer expectativas realistas, acompañamiento empático y decisiones informadas.',
    duration: '45 min',
    modality: 'Presencial / Teleconsulta',
    fee: 'S/ 220',
    preparation: [
      'Puede asistir de manera individual o en pareja si lo prefiere.',
      'Recopilar controles hormonales previos o calendarios de seguimiento.',
      'Plan de evaluación paso a paso sin exámenes innecesarios.',
    ],
    iconName: 'heart',
  },
];

export const DOCTORS: DoctorItem[] = [
  {
    id: 'dr-chung',
    name: 'Dr. Chung',
    role: 'Director Médico y Especialista Principal',
    cmp: 'CMP 018492 · Registro de Especialista Certificado',
    experience: 'Más de 30 años de práctica clínica',
    languages: 'Español · Inglés',
    schedule: 'Lun – Vie · 12:00 PM – 6:00 PM (previa cita)',
    bio: 'Referente por su criterio clínico sereno, trato humano respetuoso y rigor diagnóstico. A través de CONSULTORIODRCHUNG integra su trayectoria médica de décadas con una plataforma digital moderna que facilita el acceso oportuno, privado y sin esperas.',
    specialties: ['Consultas integrales', 'Prevención clínica', 'Segunda opinión quirúrgica', 'Orientación en fertilidad'],
    isLead: true,
    initials: 'DC',
    photo: DOCTOR_PORTRAIT,
  },
  {
    id: 'dra-mendoza',
    name: 'Dra. Valeria Mendoza',
    role: 'Especialista Asociada en Diagnóstico Preventivo',
    cmp: 'CMP 064318',
    experience: '12 años de experiencia clínica',
    languages: 'Español',
    schedule: 'Mar y Jue · 12:00 PM – 6:00 PM',
    bio: 'Enfocada en chequeos anuales, tamizaje oportuno y educación en salud preventiva con una comunicación clara y cercana para pacientes de primera visita.',
    specialties: ['Papanicolau', 'Chequeo preventivo', 'Mamografía'],
    initials: 'VM',
  },
  {
    id: 'dr-salazar',
    name: 'Dr. Alejandro Salazar',
    role: 'Médico Consultor en Seguimiento y Teleconsulta',
    cmp: 'CMP 071045',
    experience: '9 años de experiencia clínica',
    languages: 'Español · Inglés',
    schedule: 'Lun, Mié y Vie · 12:00 PM – 6:00 PM',
    bio: 'Responsable de la continuidad de resultados de laboratorio, orientación por videoconsulta y coordinación de exámenes complementarios para pacientes fuera de la Ciudad de Panamá.',
    specialties: ['Teleconsulta digital', 'Revisión de resultados', 'Control clínico'],
    initials: 'AS',
  },
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    patientName: 'María Fernanda Quispe',
    category: 'Consultas',
    service: 'Consulta integral y teleconsulta',
    date: 'Noviembre de 2026',
    rating: 5,
    outcome: 'Diagnóstico claro en primera visita',
    quote:
      'Agendé en línea desde el celular en menos de dos minutos y no tuve que esperar en sala. El Dr. Chung se tomó el tiempo de explicarme cada resultado con paciencia y una claridad que pocas veces se encuentra.',
  },
  {
    id: 't2',
    patientName: 'Claudia Benavides Ramos',
    category: 'Prevención',
    service: 'Papanicolau y chequeo anual',
    date: 'Octubre de 2026',
    rating: 5,
    outcome: 'Resultados confidenciales en 4 días',
    quote:
      'Llevaba años postergando mi control por incomodidad. En Consultorio Dr. Chung todo fue sumamente respetuoso, puntual y discreto. Recibí mi informe y la revisión de seguimiento sin complicaciones.',
  },
  {
    id: 't3',
    patientName: 'Patricia Lozano Herrera',
    category: 'Fertilidad',
    service: 'Orientación en fertilidad',
    date: 'Septiembre de 2026',
    rating: 5,
    outcome: 'Plan escalonado y acompañamiento real',
    quote:
      'Llegamos con mucha incertidumbre después de leer demasiada información en internet. El doctor ordenó un plan realista paso a paso y nos transmitió una tranquilidad inmensa desde la primera conversación.',
  },
  {
    id: 't4',
    patientName: 'Andrea Paredes Silva',
    category: 'Prevención',
    service: 'Revisión de mamografía',
    date: 'Agosto de 2026',
    rating: 5,
    outcome: 'Seguimiento comparativo riguroso',
    quote:
      'Comparó mis estudios de años anteriores al detalle y me dejó recomendaciones concretas por escrito. Es un alivio contar con un consultorio que combina experiencia clásica con facilidad digital.',
  },
  {
    id: 't5',
    patientName: 'Lucía Navarro Gutiérrez',
    category: 'Consultas',
    service: 'Segunda opinión quirúrgica',
    date: 'Julio de 2026',
    rating: 5,
    outcome: 'Decisión médica informada y segura',
    quote:
      'Busqué una segunda opinión antes de un procedimiento. La honestidad clínica del Dr. Chung y el respeto con el que respondió cada pregunta mía y de mi familia nos dio total confianza.',
  },
  {
    id: 't6',
    patientName: 'Sofía Castro Delgado',
    category: 'Fertilidad',
    service: 'Prueba de embarazo y control inicial',
    date: 'Junio de 2026',
    rating: 5,
    outcome: 'Acompañamiento desde el primer día',
    quote:
      'Desde la confirmación del resultado hasta las primeras indicaciones de cuidado, el trato fue cercano y oportuno. El sistema de citas con recordatorio funciona de maravilla.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'confidencial-y-privado',
    issue: '01',
    title: 'Confidencial y privado',
    author: 'Dr. Chung',
    category: 'Atención Digital',
    date: '12 de diciembre de 2026',
    readTime: '4 min de lectura',
    excerpt:
      'Cómo protegemos tu información médica y qué esperar durante tu primera consulta presencial o por videollamada cifrada.',
    content: [
      'La confianza entre médico y paciente comienza por la privacidad. Cada consulta agendada a través de CONSULTORIODRCHUNG se registra con protocolos estrictos de confidencialidad y acceso exclusivo del equipo clínico autorizado.',
      'Durante la cita, ya sea presencial en el Edif. Especializado San Fernando (Ciudad de Panamá) o mediante teleconsulta digital, dedicamos el tiempo necesario para escuchar tus antecedentes sin apuros, evitando trámites innecesarios en sala de espera.',
      'Al finalizar, recibes indicaciones claras por escrito y la programación sugerida de tu próximo control para que tu historial permanezca siempre ordenado y accesible cuando lo necesites.',
    ],
    relatedServiceId: 'consultas',
    tone: 'navy',
  },
  {
    id: 'recibiendo-buenas-noticias',
    issue: '02',
    title: 'Recibiendo buenas noticias',
    author: 'Dr. Chung',
    category: 'Diagnóstico',
    date: '28 de noviembre de 2026',
    readTime: '5 min de lectura',
    excerpt:
      'La importancia de confirmar los primeros resultados con acompañamiento profesional y sin estrés innecesario desde el inicio.',
    content: [
      'Ante una sospecha de embarazo o un cambio en tu ciclo, las pruebas caseras suelen dejar dudas sobre el momento exacto o los siguientes pasos adecuados.',
      'Una prueba clínica cuantitativa acompañada de una conversación médica tranquila permite confirmar el estado con precisión, resolver inquietudes frecuentes y establecer controles oportunos.',
      'Nuestro enfoque prioriza explicaciones simples, libres de alarmismos y adaptadas a la historia particular de cada paciente y su familia.',
    ],
    relatedServiceId: 'prueba-embarazo',
    tone: 'crimson',
  },
  {
    id: 'consultas-periodicas',
    issue: '03',
    title: 'Consultas periódicas',
    author: 'Dr. Alejandro Salazar',
    category: 'Prevención',
    date: '15 de noviembre de 2026',
    readTime: '4 min de lectura',
    excerpt:
      'Por qué un chequeo preventivo anual ahorra incertidumbre y cómo prepararte fácilmente antes de asistir al consultorio.',
    content: [
      'Acudir únicamente cuando aparece un malestar hace más difícil mantener un control preventivo ordenado. Una revisión anual breve permite actualizar estudios clave como Papanicolau, ecografías o mamografía según la edad.',
      'Antes de tu visita, basta con reunir informes previos si los tienes y anotar cualquier duda o síntoma leve que hayas notado en los últimos meses.',
      'En CONSULTORIODRCHUNG puedes reservar tu control preventivo en menos de un minuto eligiendo el día y la hora que mejor se ajusten a tu rutina.',
    ],
    relatedServiceId: 'papanicolau',
    tone: 'slate',
  },
];

export const INSURANCE_PLANS = [
  { name: 'ASSA', mode: 'Reembolso directo y factura electrónica' },
  { name: 'Blue Cross', mode: 'Liquidación rápida para reembolso' },
  { name: 'Kam Seguros', mode: 'Cobertura ambulatoria según póliza' },
  { name: 'Internacional de Seguros', mode: 'Documentación clínica completa' },
];

export const TIME_SLOTS = [
  '12:00 PM',
  '12:45 PM',
  '1:30 PM',
  '2:15 PM',
  '3:00 PM',
  '3:45 PM',
  '4:30 PM',
  '5:15 PM',
];

export function getUpcomingDates(count = 6): { iso: string; dayName: string; dayNum: string; month: string }[] {
  const result: { iso: string; dayName: string; dayNum: string; month: string }[] = [];
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (result.length < count) {
    if (cursor.getDay() !== 0 && cursor.getDay() !== 6) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      result.push({
        iso: `${y}-${m}-${d}`,
        dayName: days[cursor.getDay()],
        dayNum: d,
        month: months[cursor.getMonth()],
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return result;
}
