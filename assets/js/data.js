/* ==========================================================================
   Clínica Sol Oriente · Datos del sitio
   --------------------------------------------------------------------------
   Todo el contenido que cambia seguido vive aquí: enlaces de agenda y
   resultados, contacto, especialidades, equipo y noticias.
   Para sumar un profesional: copia un bloque de "equipo", cambia los datos y
   guarda su foto (560 x 700 px, formato .webp) en img/equipo/<id>.webp
   ========================================================================== */

window.CSO = {
  contacto: {
    direccion: "Av. Santa María Oriente 185, Melipilla",
    referencia: "Al final del centro comercial Santa María Oriente (Sodimac y Santa Isabel)",
    mesaCentral: "600 612 2525",
    mesaCentralTel: "6006122525",
    celular: "+56 9 8208 6470",
    whatsapp: "56982086470",
    whatsappResonancia: "56990663631",
    whatsappResonanciaTexto: "+56 9 9066 3631",
    correo: "contacto@clinicasoloriente.cl",
    instagram: "https://www.instagram.com/clinicasoloriente/",
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.1083929745005!2d-71.18441829999999!3d-33.680257399999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662ff005aba0689%3A0x875e804ad7a990b!2sCl%C3%ADnica%20Sol%20Oriente!5e0!3m2!1ses-419!2scl!4v1768788214749!5m2!1ses-419!2scl",
    comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=Cl%C3%ADnica+Sol+Oriente+Melipilla",
    horario: "Todos los días desde las 07:00"
  },

  /* Enlaces oficiales (Salutem, portales de resultados y formularios) */
  links: {
    agendaConsulta: "https://agendaweb.salutem.cl/app/agenda-web/02B5/soloriente/inicio",
    agendaImagenologia: "https://agendaweb.salutem.cl/app/agenda-web/procedimiento/0219/soloriente/inicio",
    agendaRayos: "https://agendaweb.salutem.cl/app/agenda-web/procedimiento/BF24/soloriente/inicio",
    resultadosLaboratorio: "https://imalab1.actualpacs.com/patientportal/",
    resultadosImagenesPublico: "https://mtkportal.com/7263a14c-1d44-41ba-8dc6-a90534e5e342/public-results",
    resultadosImagenesCuenta: "https://mtkportal.com/7263a14c-1d44-41ba-8dc6-a90534e5e342",
    reclamos: "https://clinicasoloriente.cl/reclamos/",
    sugerencias: "https://clinicasoloriente.cl/felicitaciones-sugerencias/",
    privacidad: "https://clinicasoloriente.cl/privacidad/",
    educacion: "https://benjaminrqm.github.io/cso-educacion-salud/"
  },

  /* Especialidades. "id" se usa en "equipo" para agrupar a cada profesional. */
  especialidades: [
    { id: "medicina-general", nombre: "Medicina general", icono: "stetho", grupo: "Adultos y familia",
      texto: "Tu primera consulta ante cualquier molestia, controles de salud y derivación oportuna." },
    { id: "medicina-interna", nombre: "Medicina interna", icono: "pulse", grupo: "Adultos y familia",
      texto: "Evaluación y seguimiento de enfermedades crónicas del adulto, como hipertensión o diabetes." },
    { id: "geriatria", nombre: "Geriatría", icono: "hands", grupo: "Adultos y familia",
      texto: "Atención integral de personas mayores, junto a su familia." },
    { id: "pediatria", nombre: "Pediatría", icono: "baby", grupo: "Niños y adolescentes",
      texto: "Consultas y controles de niños y niñas, desde el nacimiento hasta la adolescencia." },
    { id: "neurologia-infantil", nombre: "Neurología infantil", icono: "brain", grupo: "Niños y adolescentes",
      texto: "Evaluación del desarrollo y de condiciones neurológicas en la infancia." },
    { id: "ginecologia", nombre: "Ginecología", icono: "female", grupo: "Mujer",
      texto: "Controles y cuidado de la salud de la mujer en cada etapa de su vida." },
    { id: "obstetricia", nombre: "Matronería", icono: "drop", grupo: "Mujer",
      texto: "Controles de embarazo, lactancia, regulación de la fertilidad y salud sexual." },
    { id: "cardiologia", nombre: "Cardiología", icono: "heart", grupo: "Especialidades médicas",
      texto: "Cuidado de tu corazón, con electrocardiograma y Holter de ritmo y de presión." },
    { id: "endocrinologia", nombre: "Endocrinología", icono: "flask", grupo: "Especialidades médicas",
      texto: "Diabetes, tiroides, obesidad y otras alteraciones hormonales." },
    { id: "gastroenterologia", nombre: "Gastroenterología", icono: "stomach", grupo: "Especialidades médicas",
      texto: "Molestias digestivas y enfermedades del estómago, intestino e hígado." },
    { id: "neurologia", nombre: "Neurología", icono: "brain", grupo: "Especialidades médicas",
      texto: "Dolor de cabeza, mareos y otras condiciones del sistema nervioso del adulto." },
    { id: "traumatologia", nombre: "Traumatología", icono: "bone", grupo: "Especialidades médicas",
      texto: "Lesiones y dolor de huesos, articulaciones y columna." },
    { id: "cirugia", nombre: "Cirugía", icono: "scalpel", grupo: "Especialidades médicas",
      texto: "Evaluación quirúrgica general y bariátrica." },
    { id: "urologia", nombre: "Urología", icono: "kidney", grupo: "Especialidades médicas",
      texto: "Salud urinaria y prostática." },
    { id: "radiologia", nombre: "Radiología", icono: "scan", grupo: "Especialidades médicas",
      texto: "Ecografías realizadas e informadas por médicos radiólogos." },
    { id: "nutricion", nombre: "Nutrición", icono: "apple", grupo: "Terapias y apoyo",
      texto: "Alimentación para cada etapa: embarazo, infancia, deporte y control de peso." },
    { id: "psicologia", nombre: "Psicología", icono: "chat", grupo: "Terapias y apoyo",
      texto: "Acompañamiento emocional para niños, adolescentes y adultos." },
    { id: "kinesiologia", nombre: "Kinesiología", icono: "move", grupo: "Terapias y apoyo",
      texto: "Rehabilitación musculoesquelética, postoperatoria y deportiva." },
    { id: "fonoaudiologia", nombre: "Fonoaudiología", icono: "ear", grupo: "Terapias y apoyo",
      texto: "Lenguaje, habla, voz, deglución y audición, en niños y adultos." },
    { id: "terapia-ocupacional", nombre: "Terapia ocupacional", icono: "puzzle", grupo: "Terapias y apoyo",
      texto: "Apoyo al desarrollo y a la autonomía en las actividades del día a día." }
  ],

  /* Equipo. "agenda": número de la agenda Salutem del profesional
     (https://app.salutem.cl/app/agenda-web/init/soloriente/342/NUMERO)
     o un enlace completo. "perfil" es opcional (formacion, experiencia,
     enfoque, atiende): solo se muestra lo que esté escrito.
     "destacado: true" lo muestra en el carrusel del inicio. */
  equipo: [
    { id: "fernando-atabales", nombre: "Fernando Atabales", esp: "medicina-general", cargo: "Medicina general y familiar", agenda: 7618, destacado: true,
      perfil: { enfoque: "Medicina familiar: te acompaña a ti y a tu familia a lo largo del tiempo. Forma parte de la Unidad de Medicina Familiar Integral.", atiende: "Niños, adultos y personas mayores." } },
    { id: "patricio-parraguez", nombre: "Patricio Parraguez", esp: "pediatria", cargo: "Pediatría", agenda: 7361, destacado: true,
      perfil: { enfoque: "Atención de niños y niñas con mirada familiar. Forma parte de la Unidad de Medicina Familiar Integral.", atiende: "Recién nacidos, niños y adolescentes." } },
    { id: "rodrigo-marin", nombre: "Rodrigo Marín", esp: "radiologia", cargo: "Radiología musculoesquelética", agenda: 7457, destacado: true,
      perfil: { enfoque: "Radiólogo especialista en músculos, tendones y articulaciones. Lidera el equipo de imágenes de la clínica." } },
    { id: "tahia-alvarez", nombre: "Tahía Álvarez", esp: "geriatria", cargo: "Geriatría", agenda: 7368, destacado: true,
      perfil: { atiende: "Personas mayores y sus familias." } },
    { id: "felipe-negrete", nombre: "Felipe Negrete", esp: "medicina-general", cargo: "Medicina general", agenda: 7371, destacado: true,
      perfil: { formacion: "Médico cirujano, Universidad de Concepción, con Distinción Máxima. EUNACOM aprobado e inscrito en la Superintendencia de Salud.", experiencia: "Médico general de zona desde mayo de 2023.", enfoque: "Integral y biopsicosocial, en las distintas etapas del ciclo vital.", atiende: "Niños y adultos." } },
    { id: "gabriela-catalan", nombre: "Gabriela Catalán", esp: "nutricion", cargo: "Nutrición materno-infantil", agenda: 7409, destacado: true,
      perfil: { enfoque: "Alimentación en el embarazo y la lactancia, nutrición infantojuvenil, alimentación complementaria y BLW.", atiende: "Embarazadas, madres en lactancia, niños y adolescentes." } },
    { id: "guillermo-fuentealba", nombre: "Guillermo Fuentealba", esp: "kinesiologia", cargo: "Kinesiología musculoesquelética", agenda: 7529, destacado: true,
      perfil: { enfoque: "Manejo del dolor musculoesquelético y recuperación de lesiones. Rehabilitación antes y después de una cirugía.", atiende: "Desde los 3 años: niñez, adolescencia, adultez y personas mayores." } },
    { id: "jimmy-cichetti", nombre: "Jimmy Cichetti", esp: "cardiologia", cargo: "Cardiología", agenda: 7369, destacado: true },
    { id: "maria-fernanda-scrimini", nombre: "María Fernanda Scrimini", esp: "endocrinologia", cargo: "Endocrinología", agenda: 7714, destacado: true },
    { id: "marwin-palma", nombre: "Marwin Palma", esp: "traumatologia", cargo: "Traumatología", agenda: 7401, destacado: true },
    { id: "gilberto-nava", nombre: "Gilberto Nava", esp: "ginecologia", cargo: "Ginecología", agenda: 7568, destacado: true },
    { id: "jose-olvera", nombre: "José Olvera", esp: "gastroenterologia", cargo: "Gastroenterología", agenda: 7947, destacado: true },

    { id: "maverick-smith", nombre: "Maverick Smith", esp: "medicina-general", cargo: "Medicina general", agenda: 7359 },
    { id: "aniuska-rengel", nombre: "Aniuska Rengel", esp: "medicina-general", cargo: "Medicina general", agenda: 7966 },
    { id: "cristian-ull", nombre: "Cristian Ull", esp: "medicina-general", cargo: "Medicina general", agenda: 8327 },
    { id: "claudio-valdivia", nombre: "Claudio Valdivia", esp: "medicina-general", cargo: "Medicina general", agenda: 8075 },
    { id: "diego-luna", nombre: "Diego Luna", esp: "medicina-general", cargo: "Medicina general · Deporte", agenda: 7983,
      perfil: { enfoque: "Atención de personas que practican deporte y actividad física." } },
    { id: "jorge-saavedra", nombre: "Jorge Saavedra", esp: "medicina-interna", cargo: "Medicina interna", agenda: 7370 },
    { id: "carolina-llana", nombre: "Carolina Llana", esp: "medicina-interna", cargo: "Medicina interna", agenda: 7408 },
    { id: "gustavo-mallea", nombre: "Gustavo Mallea", esp: "neurologia-infantil", cargo: "Neurología infantil", agenda: 8416 },
    { id: "nivia-ruiz", nombre: "Nivia Ruiz", esp: "ginecologia", cargo: "Ginecología", agenda: 7659 },
    { id: "ricardo-lopez", nombre: "Ricardo López", esp: "ginecologia", cargo: "Ginecología", agenda: 7596 },
    { id: "hernan-perez", nombre: "Hernán Pérez", esp: "ginecologia", cargo: "Ginecología", agenda: 7577 },
    { id: "nicole-carneiro", nombre: "Nicole Carneiro", esp: "obstetricia", cargo: "Matrona", agenda: 8144 },
    { id: "javiera-moraga", nombre: "Javiera Moraga", esp: "obstetricia", cargo: "Matrona", agenda: 7644 },
    { id: "carlos-cisternas", nombre: "Carlos Cisternas", esp: "neurologia", cargo: "Neurología", agenda: 8222 },
    { id: "juan-antonio-pozo", nombre: "Juan Antonio Pozo", esp: "neurologia", cargo: "Neurología", agenda: 7930 },
    { id: "marco-cavero", nombre: "Marco Cavero", esp: "traumatologia", cargo: "Traumatología", agenda: "https://agendaweb.salutem.cl/app/agenda-web/3C67/soloriente/inicio" },
    { id: "eliomar-cabrera", nombre: "Eliomar Cabrera", esp: "cirugia", cargo: "Cirugía general y bariátrica", agenda: "https://agendaweb.salutem.cl/app/agenda-web/F009/soloriente/inicio" },
    { id: "gustavo-moret", nombre: "Gustavo Moret", esp: "urologia", cargo: "Urología", agenda: 7940 },
    { id: "luis-felipe-bolbaran", nombre: "Luis Felipe Bolbarán", esp: "radiologia", cargo: "Radiología", agenda: 7894 },
    { id: "francisca-carreno", nombre: "Francisca Carreño", esp: "nutricion", cargo: "Nutrición deportiva", agenda: 7381 },
    { id: "macarena-goitia", nombre: "Macarena Goitía", esp: "nutricion", cargo: "Nutrición", agenda: 7515 },
    { id: "cherie-jimenez", nombre: "Cherie Jiménez", esp: "psicologia", cargo: "Psicología", agenda: 7733 },
    { id: "maria-pilar-munoz", nombre: "María Pilar Muñoz", esp: "psicologia", cargo: "Psicología", agenda: 7768 },
    { id: "jaime-fraser", nombre: "Jaime Fraser", esp: "kinesiologia", cargo: "Kinesiología", agenda: 8287 },
    { id: "paulina-olivares", nombre: "Paulina Olivares", esp: "kinesiologia", cargo: "Kinesiología", agenda: 7611 },
    { id: "paula-moraga", nombre: "Paula Moraga", esp: "fonoaudiologia", cargo: "Fonoaudiología", agenda: 7609 },
    { id: "debora-arce", nombre: "Débora Arce", esp: "fonoaudiologia", cargo: "Fonoaudiología", agenda: 7373 },
    { id: "dennise-devia", nombre: "Dennise Devia", esp: "terapia-ocupacional", cargo: "Terapia ocupacional", agenda: 7405 }
  ],

  /* Noticias: la primera de la lista se muestra más grande en el inicio. */
  noticias: [
    {
      id: "resonador-magnetico",
      fecha: "2026-08-21",
      categoria: "Imagenología",
      titulo: "Inauguramos nuestro Centro de Resonancia Magnética junto a autoridades de Melipilla",
      bajada: "Un nuevo servicio para que tus exámenes se hagan aquí, sin tener que viajar a Santiago.",
      imagen: "img/fotos/noticia-resonador.webp",
      cuerpo: [
        { p: "El 21 de agosto inauguramos oficialmente nuestro servicio de Resonancia Magnética. Es un paso que refuerza nuestro compromiso con la salud y la calidad de vida de las familias de Melipilla." },
        { p: "La jornada contó con la presencia de la alcaldesa Paula Gárate; la directora del Hospital de Melipilla, Dra. Luz Quiroga; y el director médico de la Mutual de Seguridad, Dr. Bastián Alfaro, entre otras autoridades, quienes recorrieron las nuevas instalaciones." },
        { cita: "Me preocupa la salud; esta es una comuna en crecimiento. […] Que Melipilla crezca es un gran compromiso para mí.", autor: "Paula Gárate, alcaldesa de Melipilla" },
        { cita: "Se puede atender a alguien que viene buscando salud con una sonrisa y con pasión. No queríamos que a las personas que se realizan exámenes en Melipilla se los rechazaran en las grandes clínicas de Santiago y tuvieran que repetírselos, con el costo que eso implica.", autor: "Héctor Riquelme, gerente general de Clínica Sol Oriente" },
        { p: "Tus resonancias las informa un equipo de radiólogos especialistas, liderado por el Dr. Rodrigo Marín. Queremos que la salud de calidad esté a tu alcance, sin desplazamientos innecesarios." },
        { p: "Gracias a todos quienes hicieron posible este paso y a la comunidad por su confianza de cada día." }
      ],
      enlace: { texto: "Conoce el Centro de Resonancia", url: "resonancia.html" }
    },
    {
      id: "unidad-tratamiento-dolor",
      fecha: "2026-08-15",
      categoria: "Nueva unidad",
      titulo: "Te presentamos la Unidad de Tratamiento del Dolor",
      bajada: "Un equipo que escucha tu dolor, busca su causa y te acompaña en cada etapa.",
      imagen: "img/fotos/noticia-utd.webp",
      cuerpo: [
        { p: "Muchas personas aprenden a convivir con el dolor y lo viven en silencio. La Unidad de Tratamiento del Dolor de Clínica Sol Oriente nace para cambiar eso." },
        { p: "Entendemos que cada dolor tiene una historia. Por eso te escuchamos, buscamos su causa y te acompañamos desde el diagnóstico hasta el seguimiento." },
        { p: "La unidad trabaja de forma multidisciplinaria: anestesiología, radiología intervencionista, traumatología, psiquiatría, imagenología, enfermería y kinesiología, para que tu evaluación, diagnóstico y tratamiento sean a tu medida. Atiende a personas con dolor persistente, principalmente de músculos, articulaciones, tendones y ligamentos, desde la adolescencia en adelante." }
      ],
      enlace: { texto: "Conoce la Unidad de Tratamiento del Dolor", url: "dolor.html" }
    },
    {
      id: "rayos-x-digital",
      fecha: "2026-08-15",
      categoria: "Imagenología",
      titulo: "Nuevo servicio de Rayos X digital en Melipilla",
      bajada: "Tus radiografías, con resultados en línea y la cercanía de siempre.",
      imagen: "img/fotos/noticia-rayos.webp",
      cuerpo: [
        { p: "Sumamos un servicio de Rayos X digital para que tus radiografías se hagan aquí, cerca de ti." },
        { lista: ["Radiografías de tórax y columna.", "Radiografías óseas y articulares de brazos y piernas.", "Estudios para adultos y niños.", "Evaluaciones de traumatología y medicina deportiva."] },
        { p: "Te atiende un equipo de tecnólogos médicos y puedes revisar tus informes e imágenes en línea. Atendemos Fonasa, Isapre y particular. Si eres afiliado a Caja Los Andes, tienes un beneficio en imagenología." }
      ],
      enlace: { texto: "Agenda tu radiografía", url: "https://agendaweb.salutem.cl/app/agenda-web/procedimiento/BF24/soloriente/inicio" }
    }
  ],

  /* Educación en salud (sección publicada aparte; se enlaza desde aquí) */
  educacion: [
    { titulo: "¿Por qué tengo sueño después de comer y hambre al poco rato?", categoria: "Nutrición", autor: "Francisca Carreño", foto: "img/equipo/francisca-carreno.webp", url: "articulo.html?id=sueno-y-hambre-despues-de-comer" },
    { titulo: "Diabetes gestacional: qué es, cómo se detecta y cómo cuidarte", categoria: "Embarazo y nutrición", autor: "Macarena Goitía", foto: "img/equipo/macarena-goitia.webp", url: "articulo.html?id=diabetes-gestacional" },
    { titulo: "Alimentación complementaria: cuándo comenzar y qué ofrecer a tu bebé", categoria: "Nutrición infantil", autor: "Gabriela Catalán", foto: "img/equipo/gabriela-catalan.webp", url: "articulo.html?id=alimentacion-complementaria" }
  ]
};
