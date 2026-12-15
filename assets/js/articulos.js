/*
  ARTÍCULOS · Educación en Salud · Clínica Sol Oriente
  ---------------------------------------------------
  Cada artículo es un objeto. Para agregar uno nuevo, copia un bloque completo y cambia los datos.
  - id:          texto corto sin espacios ni tildes (se usa en la URL: articulo.html?id=...)
  - imagen:      ruta a la foto principal (img/articulos/...). Si queda vacía se muestra la foto del especialista sobre un fondo de marca.
  - especialista.id: el id del profesional en data.js (equipo). Con él se enlaza su agenda y su perfil.
  - especialista.foto: ruta a la foto del especialista (img/equipo/...). Si queda vacía se muestran sus iniciales.
  - cuerpo:      lista de bloques. Tipos:
                   {p:"párrafo"}  {h:"subtítulo"}  {cita:"frase destacada"}
                   {lista:["a","b"]}  {numerada:["a","b"]}
                   En listas, un ítem puede ser {b:"Texto en negrita:", t:"resto del texto"}
                   {destacado:"párrafo resaltado"}
*/
window.ARTICULOS = [
  {
    id: "sueno-y-hambre-despues-de-comer",
    categoria: "Nutrición",
    titulo: "¿Por qué tengo sueño después de comer y hambre al poco rato?",
    bajada: "Lo que tu alimentación podría estar diciéndote y cinco cambios sencillos que pueden ayudarte.",
    fecha: "2026-12-07",
    lectura: 4,
    imagen: "",
    especialista: {
      nombre: "Francisca Carreño",
      cargo: "Nutricionista deportiva",
      especialidad: "Nutrición deportiva",
      foto: "img/equipo/francisca-carreno.webp",
      id: "francisca-carreno"
    },
    cuerpo: [
      { h: "¿Te ha pasado?" },
      { p: "Terminas de almorzar y lo único que quieres es dormir. O, aunque acabas de comer, al poco rato vuelves a sentir hambre. Si te identificas con alguna de estas situaciones, no eres la única persona: son experiencias frecuentes y pueden tener distintas explicaciones." },
      { p: "La cantidad y composición de las comidas, los horarios, el descanso y las necesidades de cada persona pueden influir en cómo nos sentimos después de comer. Te contamos qué podría estar pasando y qué cambios sencillos pueden ayudarte." },
      { h: "¿Por qué aparece el sueño después de comer?" },
      { p: "Sentir algo de somnolencia después de una comida (conocida como somnolencia postprandial) puede formar parte de la respuesta normal del organismo. Además, suele coincidir con una baja natural del estado de alerta durante las primeras horas de la tarde." },
      { p: "En algunas personas, ciertos factores pueden hacer que esa sensación sea más intensa:" },
      { lista: [
        { b: "Comidas muy abundantes:", t: "una porción mayor a la que necesitas puede generar pesadez y hacer más evidente el cansancio, ya que al digerir aumenta el ritmo cardíaco." },
        { b: "Composición de la comida:", t: "el equilibrio entre proteínas, carbohidratos, grasas y fibra influye en la digestión y en la respuesta del organismo. No se trata de eliminar un grupo de alimentos, sino de considerar el conjunto de la comida." },
        { b: "Falta de descanso:", t: "dormir poco o tener un sueño de mala calidad puede aumentar la somnolencia durante el día, incluso después de comer." },
        { b: "Horarios y ritmo biológico:", t: "después del mediodía (entre las 13:00 y las 16:00 horas) muchas personas experimentan una disminución natural de la alerta, independiente de lo que hayan comido, conocida como descenso circadiano." }
      ]},
      { p: "Por eso, no siempre es la digestión la única responsable de esas ganas de dormir." },
      { h: "¿Y por qué vuelvo a tener hambre si ya comí?" },
      { p: "Aquí entra en juego la saciedad: la sensación de estar satisfecho después de comer. No todas las comidas nos mantienen satisfechos durante el mismo tiempo. Esto depende de la cantidad, la composición de los alimentos, nuestras necesidades y otros factores que regulan el apetito." },
      { p: "Por ejemplo, una comida formada principalmente por arroz, pan o fideos, con poca presencia de proteínas y fibra, puede resultar menos saciante que otra que combine estos alimentos con verduras y una fuente de proteínas." },
      { p: "Las proteínas y la fibra contribuyen a la saciedad. También influyen el descanso, el estrés, las emociones, los horarios y los hábitos alimentarios." },
      { cita: "Sentir hambre no significa necesariamente que estés haciendo algo mal: puede ser una señal de que necesitas ajustar la cantidad, la distribución o la composición de tus comidas." },
      { h: "5 cambios sencillos que pueden ayudarte" },
      { p: "No necesitas eliminar los carbohidratos ni dejar de comer tus alimentos favoritos. A menudo, pequeños ajustes y una alimentación equilibrada pueden ayudar a mejorar la saciedad y tu bienestar durante el día." },
      { numerada: [
        { b: "Incluye una fuente de proteínas en tus comidas.", t: "Puedes elegir huevos, pollo, pescado, carnes, lácteos o legumbres, según tus preferencias y necesidades." },
        { b: "Suma alimentos ricos en fibra.", t: "Incorpora verduras, frutas, legumbres y cereales integrales de manera variada." },
        { b: "Busca un plato equilibrado.", t: "Combina verduras, una fuente de proteínas y alimentos que aporten carbohidratos, ajustando las cantidades a tus necesidades." },
        { b: "Presta atención a las porciones.", t: "Comer suficiente es importante. Observa cómo te sientes después de comer y evita quedarte con hambre o con una sensación incómoda de pesadez." },
        { b: "Cuida tu descanso e hidratación.", t: "Dormir bien y mantener una hidratación adecuada también forman parte de los hábitos que favorecen tu bienestar." }
      ]},
      { h: "¿Cuándo conviene consultar?" },
      { p: "Si el sueño después de comer es muy intenso, se repite con frecuencia o interfiere con tus actividades, es recomendable comentarlo con un profesional de salud." },
      { p: "También es importante consultar si aparece junto con síntomas como mareos, temblores, sudoración, palpitaciones o hambre intensa. No debemos atribuirlos automáticamente a una alteración de la glucosa ni asumir que se deben solo a la comida: un profesional podrá evaluar el contexto y determinar si necesitas una revisión médica o exámenes." },
      { h: "Tu alimentación también influye en cómo te sientes durante el día" },
      { p: "La nutrición no se trata solamente de bajar de peso o contar calorías. También busca ayudarte a comprender las señales de tu cuerpo, mejorar tu relación con la comida y encontrar una forma de alimentarte que se adapte a tus necesidades y a tu rutina." },
      { p: "Si te identificas con estas situaciones, una evaluación nutricional puede ayudarte a revisar tus horarios, hábitos, preferencias y requerimientos para definir cambios realistas y personalizados." },
      { destacado: "Agenda tu consulta nutricional en Clínica Sol Oriente y recibe orientación profesional para cuidar tu alimentación y bienestar. Porque alimentarte bien también significa sentirte bien." }
    ]
  },
  {
    id: "diabetes-gestacional",
    categoria: "Embarazo y nutrición",
    titulo: "Diabetes gestacional: qué es, cómo se detecta y cómo cuidarte",
    bajada: "Sus riesgos, los hábitos que ayudan a prevenirla y el rol de la alimentación si ya tienes el diagnóstico.",
    fecha: "2026-12-05",
    lectura: 3,
    imagen: "",
    especialista: {
      nombre: "Macarena Goitía",
      cargo: "Nutricionista",
      especialidad: "Nutrición",
      foto: "img/equipo/macarena-goitia.webp",
      id: "macarena-goitia"
    },
    cuerpo: [
      { h: "¿Qué es?" },
      { p: "La diabetes gestacional es una alteración en la tolerancia a los carbohidratos que se diagnostica por primera vez durante el embarazo en curso y se manifiesta por un aumento de los niveles de azúcar (glucosa) en la sangre." },
      { h: "¿Cómo saber si la tienes?" },
      { p: "Tu médico o médica tratante te pedirá un examen de sangre, la prueba de tolerancia a la glucosa oral (PTGO), que indicará si la tienes. Se realiza entre las semanas 24 y 28 del embarazo, aunque se podría pedir antes, según las condiciones de cada mujer." },
      { h: "¿Por qué es más frecuente que antes?" },
      { p: "Es cada vez más frecuente debido al aumento de la edad materna y a una mayor tendencia al sobrepeso y la obesidad. El aumento del sedentarismo también es un factor que influye." },
      { h: "¿Cuáles son sus riesgos?" },
      { p: "Pueden existir complicaciones tanto para la madre como para el bebé, en el corto y en el largo plazo, ya que puede aumentar el riesgo de:" },
      { lista: [
        "Macrosomía (peso del bebé mayor al esperado).",
        "Dificultades o lesiones durante el parto.",
        "Desarrollo de preeclampsia (hipertensión del embarazo).",
        "Parto prematuro.",
        "Mayor probabilidad de cesárea.",
        "Desarrollo de diabetes mellitus tipo 2 en el futuro."
      ]},
      { h: "¿Cómo se puede prevenir?" },
      { p: "No siempre se puede prevenir, ya que el embarazo produce cambios hormonales en el organismo y algunas mujeres tienen mayor riesgo de desarrollarla." },
      { cita: "Esto no significa que la madre haya hecho algo mal. Mantener hábitos saludables antes y durante el embarazo puede ayudar a disminuir el riesgo y las posibles complicaciones asociadas." },
      { h: "¿Cuáles son estos hábitos saludables?" },
      { lista: [
        "Mantener una alimentación variada y equilibrada.",
        "Realizar actividad física, siempre con indicación médica.",
        "Mantener un peso saludable.",
        "Cuidar el sueño."
      ]},
      { h: "¿Cómo puedes cuidarte si ya tienes este diagnóstico?" },
      { lista: [
        "Mantener al día tus controles de salud y seguir las indicaciones entregadas.",
        "Optar por una alimentación adecuada, según indicación profesional.",
        "Realizar actividad física, según indicación médica."
      ]},
      { h: "¿Por qué influye la alimentación?" },
      { p: "Una alimentación adecuada es parte del tratamiento, ya que:" },
      { lista: [
        "Ayuda a mantener los niveles de azúcar en la sangre dentro de los valores recomendados.",
        "Evita aumentos bruscos de azúcar en la sangre después de comer.",
        "Asegura los nutrientes necesarios para la madre y el bebé.",
        "Favorece un buen desarrollo del bebé.",
        "Disminuye el riesgo de complicaciones asociadas a la diabetes gestacional."
      ]},
      { h: "¿Qué tipo de alimentación conviene tener?" },
      { p: "No hay que hacer una dieta restrictiva ni eliminar grupos de alimentos, pero sí elegir los alimentos adecuados y en la cantidad correcta. Hay alimentos que conviene evitar y otros que se recomienda incorporar." },
      { p: "Por ejemplo, es preferible consumir alimentos altos en fibra, ya que esta ayuda a que la absorción del azúcar sea más lenta. Algunos alimentos altos en fibra son las verduras, las frutas enteras, las legumbres, los cereales integrales (avena, arroz integral, quinoa, trigo integral, centeno), los frutos secos y las semillas." },
      { p: "No se recomienda el consumo de alimentos con azúcar agregada, como pasteles, galletas o bebidas azucaradas. Las harinas refinadas son otro ejemplo de alimentos que es mejor evitar." },
      { destacado: "Si tienes dudas sobre este tema o necesitas información personalizada, te invitamos a reservar tu hora en Clínica Sol Oriente." }
    ]
  },
  {
    id: "alimentacion-complementaria",
    categoria: "Nutrición infantil",
    titulo: "Alimentación complementaria: cuándo comenzar y qué ofrecer a tu bebé",
    bajada: "Cómo presentar los alimentos, cuáles priorizar y cuáles evitar durante el primer año.",
    fecha: "2026-12-03",
    lectura: 3,
    imagen: "",
    especialista: {
      nombre: "Gabriela Catalán",
      cargo: "Nutricionista",
      especialidad: "Nutrición infantil",
      foto: "img/equipo/gabriela-catalan.webp",
      id: "gabriela-catalan"
    },
    cuerpo: [
      { h: "¿Qué es?" },
      { p: "La alimentación complementaria es el proceso mediante el cual se incorporan gradualmente alimentos sólidos, semisólidos y líquidos a la alimentación del lactante, para complementar la leche materna o la fórmula infantil, sin reemplazarla." },
      { h: "¿Cuándo comenzar?" },
      { p: "Se recomienda iniciarla alrededor de los 6 meses de edad, ya que en esta etapa la leche materna o la fórmula comienza a ser insuficiente para cubrir todos los requerimientos nutricionales del lactante, especialmente de hierro y zinc. Además, el bebé suele alcanzar la madurez necesaria para recibir otros alimentos." },
      { cita: "La incorporación debe ser gradual. No se recomienda iniciarla antes de los 4 meses ni retrasarla más allá de los 7 meses de edad." },
      { h: "¿Cómo presentar los alimentos?" },
      { p: "Existen tres métodos:" },
      { lista: [
        { b: "Método tradicional:", t: "consiste en ofrecer papillas y purés, aumentando progresivamente la consistencia y la textura. Se pasa de alimentos molidos y triturados a texturas con grumos, picados y trozos blandos entre los 9 y 10 meses de edad, según el desarrollo del lactante, lo que favorece las habilidades de masticación y la aceptación de distintas consistencias." },
        { b: "Baby Led Weaning (BLW):", t: "consiste en ofrecer alimentos enteros o en trozos blandos, de forma y tamaño adecuados, para que el bebé pueda tomarlos con sus manos y alimentarse por sí mismo." },
        { b: "Método mixto:", t: "combina ambos métodos, ofreciendo tanto papillas y purés como alimentos blandos en trozos." }
      ]},
      { h: "¿Qué alimentos ofrecer?" },
      { p: "No existe un orden específico para introducir los alimentos, pero se recomienda priorizar aquellos ricos en hierro y zinc, como carnes rojas, pollo, pescado, mariscos, huevo y legumbres, acompañados de cereales y verduras. Progresivamente se deben incorporar alimentos de todos los grupos para lograr una alimentación variada y equilibrada." },
      { p: "Se recomienda incluir desde el inicio:" },
      { lista: [
        { b: "Proteínas:", t: "carnes bajas en grasa, pollo, pescado, huevo y legumbres." },
        { b: "Cereales y carbohidratos:", t: "arroz, avena, fideos, papa y otros cereales." },
        { b: "Verduras:", t: "variadas y según disponibilidad." },
        { b: "Frutas:", t: "de diferentes tipos, idealmente crudas, sin agregar azúcar ni miel." },
        { b: "Grasas saludables:", t: "pequeñas cantidades de aceite vegetal crudo, como oliva, canola o soya, en las preparaciones. Los frutos secos deben ofrecerse molidos o en forma de pasta para evitar atragantamientos." },
        { b: "Agua potable:", t: "ofrecerla desde el inicio de la alimentación complementaria." }
      ]},
      { h: "¿Qué alimentos no debemos ofrecer?" },
      { p: "Durante la alimentación complementaria se deben evitar ciertos alimentos que pueden afectar la nutrición y la salud del lactante:" },
      { lista: [
        "Sal, azúcar y endulzantes artificiales.",
        "Miel.",
        "Jugos de fruta.",
        "Leche de vaca y sus derivados antes del año de vida.",
        "Infusiones y té.",
        "Alimentos con riesgo de atragantamiento: duros, pequeños y redondos, enteros.",
        "Carnes, pescados y huevos crudos o poco cocidos."
      ]},
      { destacado: "Si pronto comenzarás con la alimentación de tu bebé y quieres más información, agenda tu consulta nutricional en Clínica Sol Oriente." }
    ]
  }
];
