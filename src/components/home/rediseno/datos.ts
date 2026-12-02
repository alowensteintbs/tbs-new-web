import { productLandingPath } from "@/lib/product-landings";

/* Contenido compartido por las propuestas de rediseño de la home (opciones 2 y 3).
   Descripciones tomadas del catálogo de la home; las fotos son de los profesores
   y están asignadas a cada curso de forma provisional. */

export type Formacion = {
  slug: string;
  area: string;
  nombre: string;
  descripcion: string;
  foto: string;
  href: string;
};

const f = (slug: string, area: string, nombre: string, descripcion: string, foto: string): Formacion => ({
  slug,
  area,
  nombre,
  descripcion,
  foto: foto.startsWith("/") ? foto : `/home/mentors/${foto}`,
  href: productLandingPath(slug),
});

export const cursos: Formacion[] = [
  f("trading", "Trading", "Trading avanzado", "Un método práctico, con tutorías, operativa en directo y acompañamiento de profesionales en activo.", "/home/learning/aprender-haciendo.jpg"),
  f("acciones", "Acciones", "Acciones avanzado", "Aprende a analizar empresas, valorar acciones y construir una cartera con método.", "miguel.png"),
  f("cripto", "Criptomonedas", "Criptomonedas avanzado", "Blockchain, exchanges, wallets, estrategias, análisis y gestión del riesgo.", "fran.png"),
  f("trading-algoritmico", "Trading e IA", "Trading algorítmico con IA", "Trading, inteligencia artificial y automatización para diseñar, probar y supervisar tus propios sistemas.", "javier.png"),
  f("inversor-inteligente", "Inversión", "Inversor Inteligente", "Analiza alternativas, construye una cartera y crea un plan de inversión adaptado a tus objetivos.", "sveta.png"),
  f("finanzas-personales", "Finanzas", "Finanzas personales", "Ordena tus finanzas, crea un presupuesto sostenible y aprende a ahorrar e invertir con un plan.", "marta.png"),
];

export const pack = f(
  "pack-premium",
  "Pack",
  "Pack de Inversión Premium",
  "Cuatro formas de invertir en una formación completa, con acompañamiento, tutorías y certificación universitaria.",
  "paco-estrada.png",
);

export const certificaciones = [
  { sigla: "EFA", nombre: "European Financial Advisor", href: productLandingPath("efa") },
  { sigla: "EIP", nombre: "European Investment Practitioner", href: productLandingPath("eip") },
  { sigla: "EIA", nombre: "European Investment Assistant", href: productLandingPath("eia") },
];

const efa = f(
  "efa",
  "Certificación EFPA",
  "Certificación EFA",
  "Prepárate para la certificación European Financial Advisor de EFPA con un mentor especializado.",
  "juan.png",
);

const porSlug = (slug: string) => cursos.find((curso) => curso.slug === slug)!;

/* Buscador "¿Qué quieres conseguir?": cada objetivo recomienda una formación. */
export const objetivos = [
  { objetivo: "Empezar a invertir desde cero", formacion: porSlug("inversor-inteligente") },
  { objetivo: "Ordenar mis finanzas y ahorrar", formacion: porSlug("finanzas-personales") },
  { objetivo: "Hacer trading con método", formacion: porSlug("trading") },
  { objetivo: "Invertir en empresas a largo plazo", formacion: porSlug("acciones") },
  { objetivo: "Entender las criptomonedas", formacion: porSlug("cripto") },
  { objetivo: "Automatizar mi operativa con IA", formacion: porSlug("trading-algoritmico") },
  { objetivo: "Trabajar en el sector financiero", formacion: efa },
  { objetivo: "Un poco de todo", formacion: pack },
];

export const cifras = [
  { valor: "+7.000", texto: "alumnos formados" },
  { valor: "4,4/5", texto: "en Trustpilot" },
  { valor: "+115.000", texto: "seguidores en redes" },
];

export const opiniones = [
  { titulo: "Era un mundo totalmente desconocido…", texto: "…cada día aprendo algo nuevo que me aporta mucho valor.", autor: "Cheryl Morgado", fecha: "Octubre 2026" },
  { titulo: "Excelente tutor", texto: "…con tutores como Sergio Gaitán, estás en el camino correcto, seguro.", autor: "Tamara", fecha: "Julio 2026" },
  { titulo: "Todo muy bien explicado y a tu ritmo.", texto: "", autor: "German Lobato", fecha: "Julio 2026" },
];

export const metodo = [
  { icono: "/home/learning/icon-live.svg", titulo: "Clases en directo", texto: "Resuelve tus dudas con los profesores en sesiones en vivo." },
  { icono: "/home/learning/icon-operativa.svg", titulo: "Operativa en directo", texto: "Ves cómo operan los profesores en tiempo real y por qué." },
  { icono: "/home/learning/icon-tutoring.svg", titulo: "Tutorías individuales", texto: "Reserva sesiones uno a uno durante tus meses de tutorías." },
  { icono: "/home/learning/icon-ai.svg", titulo: "Asistente de IA", texto: "Pregunta lo que necesites en el aula virtual, a cualquier hora." },
];

export const preguntas = [
  { pregunta: "¿Necesito experiencia previa para empezar?", respuesta: "No. Hay formaciones para quien empieza desde cero y otras para quien quiere profundizar. Si dudas, empieza con una clase gratis." },
  { pregunta: "¿Cómo son las clases?", respuesta: "Accedes a la formación cuando quieras y desde donde quieras. Además hay clases en directo para resolver dudas y sesiones de operativa donde los profesores operan en tiempo real." },
  { pregunta: "¿Tendré acompañamiento?", respuesta: "Durante los meses de tutorías incluidos en tu curso puedes reservar sesiones individuales. En el aula virtual tienes también un asistente de IA." },
  { pregunta: "¿Las formaciones tienen certificación?", respuesta: "Algunas formaciones cuentan con respaldo universitario de UTAMED. También preparamos las certificaciones EFPA: EFA, EIP y EIA." },
  { pregunta: "¿Puedo ver la formación antes de matricularme?", respuesta: "Sí. Te enseñamos la formación desde dentro antes de que decidas, y puedes asistir a una de nuestras clases gratuitas." },
];
