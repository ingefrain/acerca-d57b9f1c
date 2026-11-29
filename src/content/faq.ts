import type { Availability } from "./status";

export type Faq = { q: string; a: string; status?: Availability };

export const faqs: Faq[] = [
  { q: "¿Necesito comprar un reloj checador?", a: "No está previsto que lo necesites. Checador Acerca se diseña para funcionar con teléfonos, placas QR o NFC y, cuando haga falta, una terminal portátil a cargo del residente o encargado.", status: "proximamente" },
  { q: "¿Puedo utilizar mi teléfono?", a: "Sí. El trabajador se identifica y vincula su navegador; no se planea requerir una aplicación nativa. Las aplicaciones nativas no forman parte de la oferta actual.", status: "proximamente" },
  { q: "¿Qué pasa si no hay Internet?", a: "Estamos preparando un modo offline: el marcaje se guarda en el dispositivo con un comprobante local y se envía al servidor cuando vuelve la conexión. Requiere preparar el dispositivo con anticipación y autorización de la empresa. Mientras no se sincronice, el registro no está confirmado por el servidor.", status: "proximamente" },
  { q: "¿Puedo administrar varias obras?", a: "Sí, es un caso central del diseño: centros de trabajo permanentes y temporales, varias obras simultáneas y trabajadores que cambian de obra durante el día sin cerrar automáticamente su jornada.", status: "proximamente" },
  { q: "¿Qué ocurre si un trabajador no tiene correo?", a: "La incorporación sin correo electrónico está contemplada, con captura asistida por un administrador o residente. La autenticación de empleados ya se encuentra implementada en entorno de validación.", status: "en-desarrollo" },
  { q: "¿Cómo se registran los descansos?", a: "Como eventos independientes de inicio y fin de descanso. Los descansos abiertos se muestran como pendientes para que nadie los pase por alto.", status: "proximamente" },
  { q: "¿Qué sucede si alguien olvida registrar su salida?", a: "La jornada queda marcada como incompleta. Un responsable puede proponer un ajuste con motivo; el marcaje original se conserva y el ajuste genera una nueva versión visible para el trabajador.", status: "proximamente" },
  { q: "¿Los trabajadores podrán consultar sus reportes?", a: "Sí. Está previsto que cada trabajador consulte sus jornadas y manifieste su conformidad o desacuerdo con los reportes, de forma independiente al empleador.", status: "proximamente" },
  { q: "¿Checador Acerca garantiza el cumplimiento legal?", a: "No. Ofrecemos herramientas diseñadas para facilitar el registro electrónico de jornadas. El cumplimiento depende de cómo cada empresa aplique la normativa vigente. Checador Acerca no está certificado, autorizado ni avalado por la STPS." },
  { q: "¿Cuándo estará disponible?", a: "Checador Acerca está en desarrollo. Identidad, autenticación de empleados, entidades patronales, relaciones laborales, numeración e historial ya se validan localmente; marcaje, geocercas, QR dinámico, jornadas, notificaciones, modo offline y reportes están en el roadmap. Solicita una demostración para recibir novedades." },
];
