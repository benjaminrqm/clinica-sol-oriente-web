/*
  Saludo de Navidad 2026 · Clínica Sol Oriente
  ------------------------------------------------
  Cada persona tiene su propio link:  .../navidad/?para=<clave>
  Para agregar a alguien, copia un bloque y cambia la clave, el nombre y el tipo.

  tipo:
    "comunidad"  autoridades, vecinos y amigos de Melipilla (trato de usted)
    "socio"      socios de la clínica (trato de usted)
    "gerencia"   gerente general
    "equipo"     trabajadores de la clínica (para la segunda etapa)
  intro: opcional, lo que va después de "Tiene una carta de Navidad para..." (si no, el nombre).
  sobre: opcional, el nombre corto que va escrito en el sobre (si no, el nombre).
  saludo: cómo empieza la carta. Si no se pone, se usa "Estimado/a + nombre".
  mensaje: opcional. Si se pone, reemplaza el texto del tipo.
  sup / despedida / firma: opcionales, para cartas personales firmadas por una persona
    (sup reemplaza "le desea una"; firma reemplaza la firma de la clínica).
*/

window.PERSONAS = {
  // Comunidad de Melipilla
  "nubia-gonzalez":   { nombre: "Nubia González",   saludo: "Estimada Nubia",        tipo: "comunidad" },
  "alcaldesa":        { nombre: "Alcaldesa Paula Gárate", saludo: "Estimada alcaldesa", tipo: "comunidad",
    intro: "la alcaldesa Paula Gárate",
    mensaje: [
      "En esta Navidad queremos agradecerle por el trabajo que realiza día a día por Melipilla y por su gente.",
      "Melipilla es nuestra casa, y nos alegra sumar desde la salud para que las familias de la comuna encuentren una atención cercana, donde se les conoce por su nombre.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y muchos proyectos compartidos por nuestra comuna."
    ] },
  "juan-pablo-barros": { nombre: "Juan Pablo Barros", saludo: "Estimado Juan Pablo",  tipo: "comunidad" },
  "directora-hospital": { nombre: "Luz Quiroga", saludo: "Estimada directora Luz Quiroga", tipo: "comunidad",
    intro: "la directora Luz Quiroga", sobre: "Luz Quiroga",
    mensaje: [
      "En esta Navidad queremos agradecerle por el trabajo que usted y su equipo realizan por la salud de Melipilla.",
      "Cuidar a las familias de la provincia es una tarea que compartimos, y nos alegra hacerla en una misma red, con cercanía y respeto por cada paciente.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y mucho trabajo conjunto."
    ] },
  "luis-vera":        { nombre: "Luis Vera", saludo: "Estimado Luis", tipo: "comunidad",
    intro: "Luis Vera", sobre: "Luis Vera",
    mensaje: [
      "En esta Navidad queremos agradecerle por la confianza y el trabajo compartido entre Centro Médico San Pedro y Clínica Sol Oriente durante este año.",
      "Juntos llevamos una atención de calidad a más familias, y nos alegra seguir haciéndolo de la mano.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y muchos proyectos en conjunto."
    ] },
  "patricio-parraguez": { nombre: "Dr. Patricio Parraguez", saludo: "Estimado Dr. Parraguez", tipo: "comunidad",
    intro: "el Dr. Patricio Parraguez", sobre: "Dr. Patricio Parraguez",
    mensaje: [
      "En esta Navidad queremos agradecerle por la dedicación y el cariño con que acompaña a nuestros pacientes y a sus familias.",
      "Su compromiso es parte de lo que hace de Clínica Sol Oriente un lugar donde a cada persona se le conoce por su nombre.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y mucho éxito en esta nueva etapa que se viene."
    ] },
  "fernando-atabales": { nombre: "Dr. Fernando Atabales", saludo: "Estimado Dr. Atabales", tipo: "comunidad",
    intro: "el Dr. Fernando Atabales", sobre: "Dr. Fernando Atabales",
    mensaje: [
      "En esta Navidad queremos agradecerle por su experiencia, su cercanía y la confianza que inspira en cada paciente que llega a Clínica Sol Oriente.",
      "Su trabajo nos recuerda cada día que cuidar la salud es, ante todo, cuidar a las personas.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y mucho éxito en esta nueva etapa que se viene."
    ] },
  "hernan-perez":     { nombre: "Dr. Hernán Pérez", saludo: "Estimado Dr. Pérez", tipo: "comunidad",
    intro: "el Dr. Hernán Pérez", sobre: "Dr. Hernán Pérez",
    mensaje: [
      "En esta Navidad queremos agradecerle por la vocación y el compromiso con que atiende a cada paciente en Clínica Sol Oriente.",
      "Gracias por ser parte de este equipo y por ayudarnos a que en Melipilla cada persona se sienta bien cuidada.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y muchos logros."
    ] },
  "luis-felipe-bolbaran": { nombre: "Dr. Luis Felipe Bolbarán", saludo: "Estimado Dr. Bolbarán", tipo: "comunidad",
    intro: "el Dr. Luis Felipe Bolbarán", sobre: "Dr. Luis Felipe Bolbarán",
    mensaje: [
      "En esta Navidad queremos agradecerle por la precisión, la entrega y el profesionalismo que pone en su trabajo cada día.",
      "Detrás de cada diagnóstico oportuno hay un paciente más tranquilo, y eso también es parte de su aporte a Clínica Sol Oriente.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y muchos proyectos."
    ] },
  "bastian-alfaro":   { nombre: "Dr. Bastián Alfaro", saludo: "Estimado Dr. Alfaro", tipo: "comunidad",
    intro: "el Dr. Bastián Alfaro", sobre: "Dr. Bastián Alfaro",
    mensaje: [
      "En esta Navidad queremos agradecerle por la confianza y la cercanía que ha tenido con Clínica Sol Oriente durante este año.",
      "Su compromiso con el bienestar de las personas es un ejemplo de lo que queremos seguir construyendo en Melipilla.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y mucho trabajo en conjunto."
    ] },
  "cristian-ull":     { nombre: "Dr. Cristian Ull", saludo: "Estimado Dr. Ull", tipo: "comunidad",
    intro: "el Dr. Cristian Ull", sobre: "Dr. Cristian Ull",
    mensaje: [
      "En esta Navidad queremos agradecerle por la dedicación y la calidez con que recibe a cada paciente en su consulta.",
      "Muchas veces usted es la primera puerta de entrada a la clínica, y su trato hace que las personas vuelvan con confianza.",
      "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y muchos logros."
    ] },
  // Equipo
  "rodrigo-tobar":    { nombre: "Rodrigo Tobar", saludo: "Querido Rodrigo", tipo: "equipo",
    mensaje: [
      "En esta Navidad queremos darte las gracias por todo lo que aportaste a Clínica Sol Oriente este año.",
      "Tus buenas ideas y tus ganas de siempre crecer hacen que el equipo avance contigo, y nos llenan de energía para lo que viene.",
      "Te deseamos una Navidad llena de paz junto a los tuyos, y un 2027 con salud, alegría, muchas metas y más locuras."
    ] },
  "javiera":          { nombre: "Javiera", saludo: "Querida Javiera", tipo: "equipo",
    sup: "te deseo una", despedida: "Te quiero,", firma: "Benjamín",
    mensaje: [
      "En esta Navidad quiero darte las gracias de corazón por tu trabajo tan apasionado. Se nota en cada paciente que atiendes y en todo lo que haces por la clínica.",
      "Gracias también por aguantarme, por tu paciencia y por estar siempre ahí, incluso cuando me pongo Grinch.",
      "Espero que el próximo año podamos seguir trabajando de la mano y compartiendo mucho más."
    ] },
  // Socios y gerencia
  "alexis-gonzalez":  { nombre: "Alexis González",  saludo: "Estimado Alexis",  tipo: "socio" },
  "alfonso-gonzalez": { nombre: "Alfonso González", saludo: "Estimado Alfonso", tipo: "socio" },
  "jose-moraga":      { nombre: "José Moraga",      saludo: "Estimado José",    tipo: "socio" },
  "hector-riquelme":  { nombre: "Héctor Riquelme",  saludo: "Estimado Héctor",  tipo: "gerencia" }
};

window.MENSAJES = {
  comunidad: [
    "En esta Navidad queremos darle las gracias por acompañar a Clínica Sol Oriente durante este año.",
    "Melipilla es nuestra casa, y cada día trabajamos para que las familias de la provincia encuentren aquí una atención cercana, donde se les conoce por su nombre.",
    "Le deseamos una Navidad llena de paz junto a los suyos, y un 2027 con salud, alegría y muchos proyectos compartidos."
  ],
  socio: [
    "En esta Navidad queremos agradecerle por la confianza y el compromiso que ha puesto en Clínica Sol Oriente durante este año.",
    "Cada paciente que atendemos con cariño en Melipilla también es fruto de su apuesta por este proyecto.",
    "Le deseamos una Navidad llena de paz junto a su familia, y un 2027 próspero, con salud y nuevos desafíos que sigamos construyendo juntos."
  ],
  gerencia: [
    "En esta Navidad queremos agradecerte por guiar a Clínica Sol Oriente durante este año, con cercanía y con la mirada siempre puesta en nuestros pacientes.",
    "Cada logro del 2026 tiene detrás el trabajo de un equipo que se siente acompañado.",
    "Te deseamos una Navidad llena de paz junto a tu familia, y un 2027 próspero, con salud y muchos sueños cumplidos."
  ],
  equipo: [
    "En esta Navidad queremos darte las gracias por todo lo que entregaste este año.",
    "Cada paciente que sale de la clínica sintiéndose bien cuidado lleva un pedacito de tu trabajo, tu paciencia y tu cariño.",
    "Te deseamos una Navidad llena de paz junto a los tuyos, y un 2027 con salud, alegría y muchos motivos para celebrar."
  ]
};
